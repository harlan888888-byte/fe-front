/**
 * 站内信息 SharedWorker
 * 同一浏览器（同源）所有标签共享唯一一条 WebSocket，避免多开时重复连接
 *
 * 注意：SharedWorker 编译产物是 classic 脚本（不是 ES module），
 * 严禁使用 import.meta / import / export 等 module 语法，
 * 否则浏览器加载时会抛 SyntaxError: Cannot use 'import.meta' outside a module
 */
const WS_URL = `${self.location.protocol === 'https:' ? 'wss' : 'ws'}://${self.location.host}/ws`

const ports = new Set()
let token = ''
let socket = null
let readyPayload = null
let connected = false
let retry = 0
let reconnectTimer = null
let heartbeatTimer = null
let manualClose = false

const broadcast = (data) => {
  for (const port of ports) {
    try {
      port.postMessage(data)
    } catch (e) {
      // ignore
    }
  }
}

const setStatus = (ok) => {
  connected = ok
  broadcast({ type: 'status', connected: ok })
}

const clearHeartbeat = () => {
  if (heartbeatTimer) {
    clearInterval(heartbeatTimer)
    heartbeatTimer = null
  }
}

const scheduleReconnect = () => {
  if (manualClose || reconnectTimer || !ports.size) return
  // 指数封顶后再乘 50%~100% 随机系数：避免一批客户端在同一秒集中重连
  const base = Math.min(30000, 2000 * Math.pow(2, retry))
  const delay = Math.round(base * (0.5 + Math.random() * 0.5))
  retry += 1
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null
    connect()
  }, delay)
}

const closeSocket = () => {
  clearHeartbeat()
  readyPayload = null
  const current = socket
  socket = null
  if (current) {
    try {
      current.close()
    } catch (e) {
      // ignore
    }
  }
  setStatus(false)
}

const connect = () => {
  if (manualClose || socket || !ports.size) return
  if (!token) {
    broadcast({ type: 'need_token' })
    return
  }

  let ws
  try {
    ws = new WebSocket(WS_URL)
  } catch (e) {
    scheduleReconnect()
    return
  }
  socket = ws

  ws.onopen = () => {
    if (socket !== ws) return
    retry = 0
    setStatus(true)
    ws.send(JSON.stringify({ type: 'auth', token }))
    clearHeartbeat()
    heartbeatTimer = setInterval(() => {
      if (socket === ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ type: 'ping' }))
      }
    }, 25000)
  }

  ws.onmessage = (event) => {
    if (socket !== ws) return
    let data
    try {
      data = JSON.parse(event.data)
    } catch (e) {
      return
    }
    if (!data || !data.type) return
    if (data.type === 'ready') {
      readyPayload = data
      broadcast(data)
    } else if (data.type === 'chat_message' || data.type === 'error') {
      broadcast(data)
    }
  }

  ws.onclose = () => {
    if (socket !== ws) return
    socket = null
    clearHeartbeat()
    readyPayload = null
    setStatus(false)
    if (!manualClose) broadcast({ type: 'need_token' })
    scheduleReconnect()
  }

  ws.onerror = () => {
    if (socket === ws) {
      try {
        ws.close()
      } catch (e) {
        // ignore
      }
    }
  }
}

const handleMessage = (msg, port) => {
  if (!msg || typeof msg !== 'object') return

  if (msg.type === 'auth') {
    const next = typeof msg.token === 'string' ? msg.token : ''
    if (!next) return
    const changed = next !== token
    token = next
    if (changed) {
      retry = 0
      if (reconnectTimer) {
        clearTimeout(reconnectTimer)
        reconnectTimer = null
      }
      closeSocket()
      connect()
    } else if (!socket) {
      connect()
    }
    return
  }

  if (msg.type === 'subscribe') {
    try {
      port.postMessage({ type: 'status', connected })
      if (readyPayload) port.postMessage(readyPayload)
    } catch (e) {
      // ignore
    }
    return
  }

  if (msg.type === 'close') {
    ports.delete(port)
    try {
      port.close()
    } catch (e) {
      // ignore
    }
    if (!ports.size) {
      manualClose = true
      if (reconnectTimer) {
        clearTimeout(reconnectTimer)
        reconnectTimer = null
      }
      closeSocket()
    }
  }
}

self.onconnect = (event) => {
  const port = event.ports[0]
  manualClose = false
  ports.add(port)
  port.onmessage = (e) => handleMessage(e.data, port)
  port.start()
  try {
    port.postMessage({ type: 'status', connected })
  } catch (e) {
    // ignore
  }
  if (readyPayload) {
    try {
      port.postMessage(readyPayload)
    } catch (e) {
      // ignore
    }
  }
  if (!socket) {
    if (token) connect()
    else broadcast({ type: 'need_token' })
  }
}
