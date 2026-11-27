import { reactive } from 'vue'

// 全局单例状态 — 任意组件都能 open/close
const state = reactive({
  visible: false,
  // 登录成功后可执行的回调（比如重试刚才需要登录的操作）
  onSuccess: null,
  // 关闭弹窗且未登录时的回调（比如跳转登录页）
  onClose: null,
  // 弹窗顶部提示语（可选，比如"请先登录再订阅"）
  tip: ''
})

export function useLoginModal() {
  const open = (opts = {}) => {
    state.tip = opts.tip || ''
    state.onSuccess = typeof opts.onSuccess === 'function' ? opts.onSuccess : null
    state.onClose = typeof opts.onClose === 'function' ? opts.onClose : null
    state.visible = true
  }

  const close = () => {
    state.visible = false
    state.onSuccess = null
    state.onClose = null
    state.tip = ''
  }

  return { state, open, close }
}
