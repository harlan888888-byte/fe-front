/**
 * 弹层返回键管理（浏览器 History API 封装）
 *
 * 作用：弹窗打开后，手机左滑返回 / 浏览器返回键只关闭弹窗，不会离开当前页面。
 * 支持多层嵌套（后进先出），刷新后会自动清理残留的历史记录。
 *
 * 用法（在组件 setup 中调用，每个需要绑定返回键的弹层调用一次）：
 *
 *   // 1. 最简写法：关闭时只把 visible 置为 false
 *   const visible = ref(false)
 *   useOverlayBack(visible)
 *
 *   // 2. 需要在关闭时做额外处理（清空表单、停止播放等）
 *   useOverlayBack(visible, () => {
 *     visible.value = false
 *     resetForm()
 *   })
 *
 *   // 3. v-model 代理的 computed 也可以直接传入（如 ImagePreview 的 show）
 *   useOverlayBack(show, () => { show.value = false })
 *
 * 注意：
 *   - 一个弹层只调用一次；弹窗内再开弹窗时，内层组件各自调用一次即可自动嵌套。
 *   - 只对“打开/关闭”状态生效，不改变地址栏 URL。
 */
import { watch, onUnmounted } from 'vue'

// 当前打开的弹层栈，只保存“如何关闭”
const stack = []
let listenerBound = false

const getDepth = () => {
  const depth = Number(window.history.state && window.history.state.__overlayDepth)
  return Number.isFinite(depth) && depth > 0 ? depth : 0
}

// 把栈同步到历史深度：多出来的层级说明用户按了返回，逐层关闭
const syncStackToDepth = () => {
  const depth = getDepth()
  while (stack.length > depth) {
    const layer = stack.pop()
    try {
      layer.close()
    } catch {
      // 关闭回调异常不影响后续层级处理
    }
  }
}

const onPopState = () => {
  syncStackToDepth()
}

const bind = () => {
  if (listenerBound) return
  listenerBound = true
  window.addEventListener('popstate', onPopState)
  // 刷新恢复：历史记录跨刷新保留，但弹层状态已丢失，主动退回干净页面
  const depth = getDepth()
  if (depth > 0) {
    window.history.go(-depth)
  }
}

/**
 * @param {import('vue').Ref<boolean>|import('vue').WritableComputedRef<boolean>} visible 弹层显隐
 * @param {Function} [close] 关闭回调，默认把 visible 置为 false
 */
export function useOverlayBack(visible, close) {
  bind()

  let layer = null
  const closeHandler =
    typeof close === 'function' ? close : () => { visible.value = false }

  const open = () => {
    if (layer) return
    layer = { close: closeHandler }
    stack.push(layer)
    // 压入同 URL 记录：不会刷新、不改变地址栏
    window.history.pushState({ __overlayDepth: stack.length }, '', window.location.href)
  }

  const handleClosed = () => {
    if (!layer) return
    const current = layer
    layer = null
    const index = stack.indexOf(current)
    if (index === -1) return // 返回手势已关闭并出栈，无需再操作历史
    const wasTop = index === stack.length - 1
    stack.splice(index, 1)
    // 主动关闭最上层：消费掉自己压入的那条历史，避免下次返回空退一次
    if (wasTop) window.history.back()
  }

  watch(visible, (isOpen) => {
    if (isOpen) open()
    else handleClosed()
  })

  onUnmounted(() => {
    if (!layer) return
    const index = stack.indexOf(layer)
    if (index !== -1) stack.splice(index, 1)
    layer = null
  })

  // 站内跳转专用：只丢弃当前弹层，不再执行 history.back()
  // 配合 router.replace 使用，可让新页面直接顶替弹层压入的那条历史记录
  const closeForNavigate = () => {
    if (!layer) return
    const index = stack.indexOf(layer)
    if (index !== -1) stack.splice(index, 1)
    layer = null
  }

  return { closeForNavigate }
}
