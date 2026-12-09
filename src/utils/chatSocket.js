/**
 * 站内信息 WebSocket 客户端
 * - 优先使用 SharedWorker：同一浏览器多标签共享一条连接
 * - 不支持 SharedWorker 时回退为直连
 * - 认证、自动重连、心跳由连接层负责；重连成功回调 onReady，由业务层补齐消息
 */

// 开发与线上都走同源 /ws：开发由 vite 代理、线上由 nginx 代理到本机 ws 服务
const buildUrl = () =>
  import.meta.env.VITE_WS_URL ||
  `${window.location.protocol === 'https:' ? 'wss' : 'ws'}://${window.location.host}/ws`

function createDirectSocket(url, { getToken, onMessage, onReady, onStatus }) {
  let ws = null
  let stopped = false
  let retry = 0
  let reconnectTimer = null
  let heartbeatTimer = null

  const clearHeartbeat = () => {
    if (heartbeatTimer) {
      clearInterval(heartbeatTimer)
      heartbeatTimer = null
    }
  }

  const scheduleReconnect = () => {
    if (stopped || reconnectTimer) return
    // 指数封顶后再乘 50%~100% 随机系数：避免一批客户端在同一秒集中重连
    const base = Math.min(30000, 2000 * Math.pow(2, retry))
    const delay = Math.round(base * (0.5 + Math.random() * 0.5))
    retry += 1
    reconnectTimer = setTimeout(() => {
      reconnectTimer = null
      connect()
    }, delay)
  }

  const connect = () => {
    if (stopped) return
    const token = getToken && getToken()
    if (!token) {
      scheduleReconnect()
      return
    }

    try {
      ws = new WebSocket(url)
    } catch (e) {
      scheduleReconnect()
      return
    }

    ws.onopen = () => {
      retry = 0
      if (onStatus) onStatus(true)
      ws.send(JSON.stringify({ type: 'auth', token }))
      clearHeartbeat()
      heartbeatTimer = setInterval(() => {
        if (ws && ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'ping' }))
        }
      }, 25000)
    }

    ws.onmessage = (event) => {
      let data
      try {
        data = JSON.parse(event.data)
      } catch (e) {
        return
      }
      if (!data || !data.type) return
      if (data.type === 'ready') {
        if (onReady) onReady(data)
      } else if (data.type === 'chat_message') {
        if (onMessage) onMessage(data)
      } else if (data.type === 'error') {
        if (onStatus) onStatus(false)
      }
    }

    ws.onclose = () => {
      clearHeartbeat()
      ws = null
      if (onStatus) onStatus(false)
      scheduleReconnect()
    }

    ws.onerror = () => {
      if (ws) ws.close()
    }
  }

  return {
    connect,
    close() {
      stopped = true
      clearHeartbeat()
      if (reconnectTimer) {
        clearTimeout(reconnectTimer)
        reconnectTimer = null
      }
      if (ws) {
        ws.close()
        ws = null
      }
    }
  }
}

export function createChatSocket({ getToken, onMessage, onReady, onStatus }) {
  const url = buildUrl()
  let closed = false
  let port = null
  let worker = null
  let fallback = null

  const sendAuth = () => {
    if (!port) return
    const token = getToken && getToken()
    if (token) port.postMessage({ type: 'auth', token })
  }

  const handle = (data) => {
    if (!data || !data.type) return
    if (data.type === 'ready') {
      if (onReady) onReady(data)
      return
    }
    if (data.type === 'chat_message') {
      if (onMessage) onMessage(data)
      return
    }
    if (data.type === 'status') {
      if (onStatus) onStatus(!!data.connected)
      return
    }
    if (data.type === 'need_token') {
      sendAuth()
      return
    }
    if (data.type === 'error') {
      if (onStatus) onStatus(false)
    }
  }

  const connectShared = () => {
    worker = new SharedWorker(new URL('./chatSharedWorker.js', import.meta.url))
    port = worker.port
    port.onmessage = (event) => handle(event.data)
    port.start()
    sendAuth()
  }

  return {
    connect() {
      if (closed || port || fallback) return
      if (typeof SharedWorker !== 'undefined') {
        try {
          connectShared()
          return
        } catch (e) {
          port = null
          worker = null
        }
      }
      fallback = createDirectSocket(url, { getToken, onMessage, onReady, onStatus })
      fallback.connect()
    },
    close() {
      closed = true
      if (port) {
        try {
          port.postMessage({ type: 'close' })
          port.close()
        } catch (e) {
          // ignore
        }
        port = null
      }
      worker = null
      if (fallback) {
        fallback.close()
        fallback = null
      }
    }
  }
}
