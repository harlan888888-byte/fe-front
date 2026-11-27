<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="state.visible" class="login_modal_mask" @click.self="closeModal">
        <Transition name="pop">
          <div v-if="state.visible" class="auth_card login_modal_card">
            <!-- 关闭按钮 -->
            <button class="login_modal_close" @click="closeModal">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>

            <LoginForm
              :embedded="true"
              :tip="state.tip"
              @success="handleSuccess"
            />
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import LoginForm from './LoginForm.vue'
import { useLoginModal } from '@/composables/useLoginModal'

const { state, close } = useLoginModal()

// 用户主动关闭弹窗（右上角 X / 点击蒙层）且未登录时，触发页面登记的 onClose
const closeModal = () => {
  const hook = state.onClose
  close()
  if (typeof hook === 'function') hook()
}

let pendingCallback = null

const handleSuccess = () => {
  if (typeof pendingCallback === 'function') {
    pendingCallback()
  }
}

const handleClosed = () => {
  pendingCallback = state.onSuccess || null
  state.onSuccess = null
  state.tip = ''
}

import { watch } from 'vue'
watch(() => state.visible, (val) => {
  if (val && typeof state.onSuccess === 'function') {
    pendingCallback = state.onSuccess
  }
})
</script>

<style lang="scss">
@import '@/styles/auth.scss';

/* 蒙版 */
.login_modal_mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 9999999;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 卡片容器 —— 1:1 复用 auth.scss .auth_card */
.login_modal_card {
  position: relative;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(6px);
  border-radius: 14px;
  box-shadow: 0 10px 40px rgba(244, 143, 177, 0.25);
  padding: 40px 44px 32px;
  width: 100%;
  max-width: 420px;
  box-sizing: border-box;
  margin: 20px;
}

/* 关闭按钮 */
.login_modal_close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  cursor: pointer;
  color: #bbb;
  transition: all 0.2s;
  border: none;
  background: none;
  padding: 0;
  z-index: 1;

  &:hover {
    background: #f7f7f7;
    color: #f48fb1;
  }
}

/* 动画 */
.fade-enter-active,
.fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }

.pop-enter-active,
.pop-leave-active { transition: all 0.25s ease; }
.pop-enter-from,
.pop-leave-to { opacity: 0; transform: scale(0.92); }
</style>
