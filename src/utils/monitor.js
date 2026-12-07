import { storage } from '@/utils/legacy'
import { getDevice } from '@/utils/pageVisit'

/**
 * 前台全局错误上报（轻量自建 SDK）
 * 覆盖：JS 运行时错误、未捕获 Promise、静态资源加载失败、Vue 组件错误
 * 规则：同一条错误只上报一次；批量上报，页面隐藏时用 sendBeacon 兜底。
 */

const MAX_ITEMS = 30
const SEND_URL = '/api/monitor/error'
const queue = []
const seen = new Set()
let timer = null
let sending = false

// 明显无意义或第三方环境噪音，不上报
const IGNORE_PATTERNS = [
  /ResizeObserver loop/i,
  /^Script error\.?$/,
  /favicon\.ico/i,
  /chrome-extension:\/\//i,
  /moz-extension:\/\//i
]

const pageName = () => {
  const title = (document.title || '').split(' - ')[0]
  return title.slice(0, 60)
}

const pageInfo = () => ({
  page_name: pageName(),
  page_path: (location.pathname || '').slice(0, 255),
  full_path: (location.pathname + location.search).slice(0, 500)
})

const enqueue = (type, message, stack) => {
  const msg = String(message || '').slice(0, 500)
  if (!msg) return
  if (IGNORE_PATTERNS.some((re) => re.test(msg))) return

  const stackText = String(stack || '').slice(0, 4000)
  const key = type + '|' + msg + '|' + stackText.slice(0, 120)
  if (seen.has(key)) return
  seen.add(key)
  if (queue.length >= MAX_ITEMS) return

  const device = getDevice()
  queue.push({
    type,
    message: msg,
    stack: stackText,
    ...pageInfo(),
    device_type: device.deviceType,
    device_info: device.deviceInfo
  })
  if (timer) return
  timer = setTimeout(() => {
    timer = null
    send(false)
  }, 1500)
}

const payload = (items) =>
  JSON.stringify({
    as_id: storage.ensureVisitId(),
    username: storage.getUsername() || '',
    errors: items
  })

/**
 * 发送队列：优先 keepalive fetch，页面隐藏时用 sendBeacon
 */
const send = (useBeacon) => {
  if (sending || !queue.length) return
  const items = queue.splice(0, 10)
  const body = payload(items)
  if (useBeacon && navigator.sendBeacon) {
    navigator.sendBeacon(SEND_URL, new Blob([body], { type: 'application/json' }))
    return
  }
  sending = true
  fetch(SEND_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true
  })
    .catch(() => {})
    .finally(() => {
      sending = false
      if (queue.length) send(false)
    })
}

/**
 * 主动上报一条错误（供 Vue errorHandler 调用）
 */
export const captureError = (err, info) => {
  const message = (err && (err.message || err)) || ''
  const stack = (err && err.stack) || (info ? String(info) : '')
  enqueue('vue', message, stack)
}

export const initMonitor = () => {
  // JS 运行时错误 + 资源加载失败（捕获阶段才能拿到资源错误）
  window.addEventListener(
    'error',
    (e) => {
      const target = e.target
      if (target && target !== window && target.tagName) {
        const tag = target.tagName
        if (tag === 'IMG' || tag === 'SCRIPT' || tag === 'LINK' || tag === 'VIDEO' || tag === 'AUDIO') {
          const src = target.currentSrc || target.src || target.href || ''
          enqueue('resource', '资源加载失败：' + tag + ' ' + src, '')
          return
        }
      }
      const stack = (e.error && e.error.stack) || (e.filename ? e.filename + ':' + (e.lineno || 0) + ':' + (e.colno || 0) : '')
      enqueue('js', e.message || '未知脚本错误', stack)
    },
    true
  )

  // 未捕获的 Promise 异常
  window.addEventListener('unhandledrejection', (e) => {
    const reason = e.reason
    const message = reason && (reason.message || reason.msg || reason)
    enqueue('promise', typeof message === 'string' ? message : 'Promise 异常', reason && reason.stack)
  })

  // 离开页面时把剩余错误发出去
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (timer) {
        clearTimeout(timer)
        timer = null
      }
      send(true)
    }
  })
  window.addEventListener('pagehide', () => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    send(true)
  })
}
