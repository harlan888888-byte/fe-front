import { reactive } from 'vue'

// 全局单例状态 — 任意组件都能 open/close
const state = reactive({
  visible: false,
  // 登录成功后可执行的回调（比如重试刚才需要登录的操作）
  onSuccess: null,
  // 弹窗顶部提示语（可选，比如"请先登录再订阅"）
  tip: ''
})

export function useLoginModal() {
  const open = (opts = {}) => {
    state.tip = opts.tip || ''
    state.onSuccess = typeof opts.onSuccess === 'function' ? opts.onSuccess : null
    state.visible = true
  }

  const close = () => {
    state.visible = false
    state.onSuccess = null
    state.tip = ''
  }

  return { state, open, close }
}
