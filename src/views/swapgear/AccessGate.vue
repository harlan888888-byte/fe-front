<template>
  <div class="sg_gate">
    <div class="sg_gate_grid"></div>
    <div class="sg_gate_glow sg_gate_glow_a"></div>
    <div class="sg_gate_glow sg_gate_glow_b"></div>

    <div class="sg_gate_card">
      <div class="sg_head">
        <img class="sg_logo" :src="LOGO" alt="魔方空间" />
        <div class="sg_brand">魔方空间 · 换装台</div>
      </div>

      <!-- 校验中 -->
      <div v-if="view === 'checking'" class="sg_body">
        <div class="sg_spinner"></div>
        <p class="sg_text">正在校验换装台访问权限…</p>
      </div>

      <!-- 未登录 -->
      <div v-else-if="view === 'login'" class="sg_body">
        <div class="sg_badge">需要登录</div>
        <h2 class="sg_title">先登录，再申请换装权限</h2>
        <p class="sg_text">
          换装台仅对已登录账号开放。<br />
          登录后即可提交使用申请，等待管理员审核。
        </p>
        <div class="sg_actions">
          <button class="sg_btn sg_btn_primary" @click="openLoginNow">
            立即登录
          </button>
        </div>
      </div>

      <!-- 未申请 -->
      <div v-else-if="view === 'apply'" class="sg_body">
        <div class="sg_badge">未开通</div>
        <h2 class="sg_title">申请换装权限</h2>
        <p class="sg_text">
          换装台需要单独授权。提交申请后由管理员手动审核，<br />
          审核通过后即可使用。
        </p>
        <div class="sg_info">
          <div class="sg_info_row">
            <span>当前账号</span><b>{{ userName }}</b>
          </div>
        </div>
        <div class="sg_actions">
          <button class="sg_btn sg_btn_primary" @click="applyDlg = true">
            申请换装权限
          </button>
        </div>
      </div>

      <!-- 申请中 -->
      <div v-else-if="view === 'pending'" class="sg_body">
        <div class="sg_ring"><span></span></div>
        <h2 class="sg_title">换装权限申请中</h2>
        <p class="sg_text">
          申请已提交，正在等待管理员审核。<br />
          审核通过后本页面会自动放行，无需重新申请。
        </p>
        <div class="sg_info">
          <div class="sg_info_row">
            <span>申请账号</span><b>{{ userName }}</b>
          </div>
          <div class="sg_info_row">
            <span>申请时间</span><b>{{ state.apply && state.apply.at ? state.apply.at : '-' }}</b>
          </div>
          <div class="sg_info_row">
            <span>审核状态</span><b class="sg_pending_text">待管理员审核</b>
          </div>
        </div>
        <div class="sg_actions">
          <button class="sg_btn" @click="refresh">刷新状态</button>
        </div>
        <p class="sg_tip">页面每 8 秒自动检测一次审核结果</p>
      </div>

      <!-- 已拒绝 -->
      <div v-else-if="view === 'rejected'" class="sg_body">
        <div class="sg_badge sg_badge_danger">未通过</div>
        <h2 class="sg_title">换装权限申请未通过</h2>
        <p class="sg_text">{{ state.reject_reason || state.message || '申请未通过，可重新提交申请。' }}</p>
        <div class="sg_info">
          <div class="sg_info_row">
            <span>申请账号</span><b>{{ userName }}</b>
          </div>
        </div>
        <div class="sg_actions">
          <button class="sg_btn sg_btn_primary" @click="applyDlg = true">
            重新申请
          </button>
        </div>
      </div>

      <!-- 权限被撤销 -->
      <div v-else-if="view === 'revoked'" class="sg_body">
        <div class="sg_badge sg_badge_danger">已撤权</div>
        <h2 class="sg_title">换装权限已被撤销</h2>
        <p class="sg_text">{{ state.revoke_reason || state.message || '换装台权限已被管理员撤销，可重新提交申请。' }}</p>
        <div class="sg_info">
          <div class="sg_info_row">
            <span>申请账号</span><b>{{ userName }}</b>
          </div>
        </div>
        <div class="sg_actions">
          <button class="sg_btn sg_btn_primary" @click="applyDlg = true">
            重新申请
          </button>
        </div>
      </div>

      <!-- 访问受限 -->
      <div v-else-if="view === 'blocked'" class="sg_body">
        <div class="sg_badge sg_badge_danger">访问受限</div>
        <h2 class="sg_title">暂时无法使用换装台</h2>
        <p class="sg_text">{{ state.message || '暂时无法校验使用权限，请稍后重试。' }}</p>
        <p class="sg_warn">如正在使用代理、加速器或 VPN，请先关闭后重新检测。</p>
        <div class="sg_actions">
          <button class="sg_btn sg_btn_primary" @click="refresh">重新检测</button>
          <button class="sg_btn" @click="applyDlg = true">重新申请</button>
        </div>
      </div>

      <div class="sg_foot">魔方空间 · 国服FEZ</div>
    </div>

    <!-- 申请弹窗 -->
    <Transition name="sg_fade">
      <div v-if="applyDlg" class="sg_mask" @click.self="applyDlg = false">
        <Transition name="sg_pop" appear>
          <div class="sg_dialog">
            <h3 class="sg_dialog_title">申请换装权限</h3>
            <p class="sg_dialog_text">
              提交后由管理员手动审核，审核通过即可使用换装台。
            </p>
            <div class="sg_info">
              <div class="sg_info_row">
                <span>当前账号</span><b>{{ userName }}</b>
              </div>
            </div>
            <p class="sg_warn">
              请勿使用代理、加速器或 VPN 提交申请，否则可能无法正常使用换装台。
            </p>
            <div class="sg_dialog_actions">
              <button class="sg_btn sg_btn_ghost" :disabled="applying" @click="applyDlg = false">
                取消
              </button>
              <button class="sg_btn sg_btn_primary" :disabled="applying" @click="submitApply">
                {{ applying ? '提交中…' : '提交申请' }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'
import { useLoginModal } from '@/composables/useLoginModal'
import { useUserStore } from '@/stores'
import LOGO from './logo'

defineOptions({ name: 'SwapGearAccessGate' })

const emit = defineEmits(['granted'])

const { open: openLogin } = useLoginModal()

const view = ref('checking')
const state = ref({})
const applyDlg = ref(false)
const applying = ref(false)
let autoApplyOpened = false
let grantedEmitted = false
let pollTimer = null

const userStore = useUserStore()

const userName = computed(() => {
  const u = state.value.user || {}
  return u.nickname || u.username || userStore.nickname || userStore.username || '-'
})

const stopPoll = () => {
  if (pollTimer) {
    clearInterval(pollTimer)
    pollTimer = null
  }
}

const startPoll = () => {
  stopPoll()
  pollTimer = setInterval(() => fetchState(), 8000)
}

watch(view, (val) => {
  if (val === 'pending') startPoll()
  else stopPoll()
})

const openLoginNow = () => {
  openLogin({
    tip: '换装台需要先登录账号',
    onSuccess: () => fetchState()
  })
}

const applyStateView = () => {
  const st = state.value || {}
  if (st.allowed) {
    view.value = 'ready'
    if (!grantedEmitted) {
      grantedEmitted = true
      emit('granted')
    }
    return
  }
  if (st.status === 'pending') {
    view.value = 'pending'
    return
  }
  if (st.status === 'rejected') {
    view.value = 'rejected'
    return
  }
  if (st.status === 'revoked') {
    view.value = 'revoked'
    return
  }
  if (st.status === 'blocked') {
    view.value = 'blocked'
    return
  }
  view.value = 'apply'
  if (!autoApplyOpened) {
    autoApplyOpened = true
    applyDlg.value = true
  }
}

const fetchState = async () => {
  try {
    const config = { silent: true, skipAuthRedirect: true }
    const res = await request.get('/swap_gear/access', config)
    const body = (res && res.data) || {}
    if (body.code === 0 && body.data) {
      state.value = body.data
      applyStateView()
      return
    }
    view.value = 'blocked'
    state.value = { message: body.message || '校验访问权限失败，请稍后重试' }
  } catch (e) {
    const status = e && e.response ? e.response.status : 0
    if (status === 401) {
      view.value = 'login'
      openLoginNow()
      return
    }
    view.value = 'blocked'
    state.value = {
      message:
        (e && e.response && e.response.data && e.response.data.message) ||
        '暂时无法校验访问权限，请关闭代理或加速器后重试'
    }
  }
}

const refresh = () => {
  view.value = 'checking'
  fetchState()
}

const submitApply = async () => {
  applying.value = true
  try {
    const res = await request.post('/swap_gear/apply', {}, {
      silent: true,
      skipAuthRedirect: true
    })
    const body = (res && res.data) || {}
    if (body.code === 0 && body.data) {
      state.value = body.data
      applyDlg.value = false
      ElMessage.success(body.message || '申请已提交')
      applyStateView()
    } else {
      ElMessage.error(body.message || '提交申请失败')
    }
  } catch (e) {
    const status = e && e.response ? e.response.status : 0
    if (status === 401) {
      view.value = 'login'
      openLoginNow()
    } else {
      ElMessage.error(
        (e && e.response && e.response.data && e.response.data.message) ||
          '提交申请失败，请稍后重试'
      )
    }
  } finally {
    applying.value = false
  }
}

onMounted(() => {
  fetchState()
})

onBeforeUnmount(() => {
  stopPoll()
})
</script>

<style scoped>
.sg_gate {
  position: fixed;
  inset: 0;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
  overflow: auto;
  background: #0b1020;
  color: #e8eefc;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Microsoft YaHei', sans-serif;
}
.sg_gate_grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 25%, transparent 78%);
  mask-image: radial-gradient(ellipse at center, #000 25%, transparent 78%);
  pointer-events: none;
}
.sg_gate_glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.42;
  pointer-events: none;
}
.sg_gate_glow_a {
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, #2f6bff 0%, rgba(47, 107, 255, 0) 70%);
  top: -170px;
  left: -120px;
}
.sg_gate_glow_b {
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, #00d4c8 0%, rgba(0, 212, 200, 0) 70%);
  bottom: -180px;
  right: -120px;
}
.sg_gate_card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 600px;
  padding: 34px 34px 24px;
  border-radius: 24px;
  box-sizing: border-box;
  background: rgba(18, 26, 48, 0.68);
  border: 1px solid rgba(120, 160, 255, 0.16);
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}
.sg_head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 18px;
  border-bottom: 1px solid rgba(120, 160, 255, 0.12);
}
.sg_logo {
  width: 42px;
  height: 42px;
  padding: 4px;
  border-radius: 12px;
  object-fit: contain;
  /* logo 本身是深色，用主按钮的蓝绿渐变作底保证可见 */
  background: linear-gradient(135deg, #8fc0ff, #37e0d2);
}
.sg_brand {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 1.5px;
  color: #c3d3f2;
}
.sg_body {
  padding: 26px 4px 4px;
  text-align: center;
}
.sg_badge {
  display: inline-block;
  padding: 4px 14px;
  margin-bottom: 14px;
  border-radius: 999px;
  font-size: 12px;
  letter-spacing: 1px;
  color: #8fc0ff;
  background: rgba(47, 107, 255, 0.16);
  border: 1px solid rgba(120, 160, 255, 0.28);
}
.sg_badge_danger {
  color: #ff9d9d;
  background: rgba(198, 40, 40, 0.16);
  border-color: rgba(255, 120, 120, 0.3);
}
.sg_title {
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 1px;
}
.sg_text {
  margin: 0 0 20px;
  font-size: 14px;
  line-height: 1.9;
  color: #9db0d4;
}
.sg_text strong {
  color: #a9d6ff;
  font-weight: 600;
}
.sg_info {
  margin: 0 auto 6px;
  max-width: 420px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid rgba(120, 160, 255, 0.14);
  background: rgba(10, 17, 34, 0.55);
  text-align: left;
}
.sg_info_row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 16px;
  font-size: 13px;
}
.sg_info_row + .sg_info_row {
  border-top: 1px solid rgba(120, 160, 255, 0.1);
}
.sg_info_row span {
  color: #7f92b5;
  flex-shrink: 0;
}
.sg_info_row b {
  color: #dfe9fb;
  font-weight: 500;
  text-align: right;
  word-break: break-all;
}
.sg_pending_text {
  color: #ffd479 !important;
}
.sg_actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 22px;
}
.sg_btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 120px;
  height: 42px;
  padding: 0 22px;
  border-radius: 999px;
  border: 1px solid rgba(140, 170, 230, 0.25);
  background: rgba(255, 255, 255, 0.05);
  color: #c3d3f2;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease;
}
.sg_btn:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.09);
}
.sg_btn:disabled {
  cursor: not-allowed;
  opacity: 0.6;
  transform: none;
}
.sg_btn_primary {
  border: none;
  color: #08101f;
  background: linear-gradient(135deg, #8fc0ff, #37e0d2);
  box-shadow: 0 10px 26px rgba(55, 224, 210, 0.28);
}
.sg_btn_primary:hover {
  background: linear-gradient(135deg, #9fcaff, #4ae6d8);
  box-shadow: 0 14px 32px rgba(55, 224, 210, 0.38);
}
.sg_btn_ghost {
  background: transparent;
}
.sg_tip {
  margin: 16px 0 0;
  font-size: 12px;
  color: #6d7f9f;
}
.sg_foot {
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid rgba(120, 160, 255, 0.1);
  text-align: center;
  font-size: 12px;
  letter-spacing: 0.5px;
  color: #6d7f9f;
}

/* 校验中 */
.sg_spinner {
  width: 42px;
  height: 42px;
  margin: 6px auto 20px;
  border-radius: 50%;
  border: 3px solid rgba(120, 160, 255, 0.18);
  border-top-color: #8fc0ff;
  animation: sg_spin 0.9s linear infinite;
}
@keyframes sg_spin {
  to {
    transform: rotate(360deg);
  }
}

/* 审核中动画 */
.sg_ring {
  position: relative;
  width: 78px;
  height: 78px;
  margin: 2px auto 20px;
  border-radius: 50%;
  border: 2px dashed rgba(143, 192, 255, 0.45);
  animation: sg_spin 6s linear infinite;
}
.sg_ring::before {
  content: '';
  position: absolute;
  inset: 12px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(55, 224, 210, 0.35), transparent 70%);
  animation: sg_pulse 1.8s ease-in-out infinite;
}
.sg_ring span {
  position: absolute;
  top: -4px;
  left: 50%;
  width: 10px;
  height: 10px;
  margin-left: -5px;
  border-radius: 50%;
  background: #37e0d2;
  box-shadow: 0 0 14px rgba(55, 224, 210, 0.9);
}
@keyframes sg_pulse {
  0%,
  100% {
    transform: scale(0.85);
    opacity: 0.55;
  }
  50% {
    transform: scale(1.08);
    opacity: 1;
  }
}

/* 申请弹窗 */
.sg_mask {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
  background: rgba(3, 7, 18, 0.62);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
}
.sg_dialog {
  width: 100%;
  max-width: 480px;
  padding: 28px 28px 22px;
  border-radius: 20px;
  box-sizing: border-box;
  background: rgba(22, 31, 56, 0.96);
  border: 1px solid rgba(120, 160, 255, 0.2);
  box-shadow: 0 24px 70px rgba(0, 0, 0, 0.55);
}
.sg_dialog_title {
  margin: 0 0 14px;
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 1px;
  color: #e8eefc;
}
.sg_dialog_text {
  margin: 0 0 16px;
  font-size: 13.5px;
  line-height: 1.85;
  color: #9db0d4;
}
.sg_dialog_text strong {
  color: #a9d6ff;
}
.sg_warn {
  margin: 14px 0 0;
  padding: 10px 12px;
  border-radius: 10px;
  font-size: 12.5px;
  line-height: 1.7;
  color: #ffd479;
  background: rgba(178, 107, 0, 0.14);
  border: 1px solid rgba(255, 200, 90, 0.22);
}
.sg_dialog_actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.sg_fade-enter-active,
.sg_fade-leave-active {
  transition: opacity 0.2s ease;
}
.sg_fade-enter-from,
.sg_fade-leave-to {
  opacity: 0;
}
.sg_pop-enter-active,
.sg_pop-leave-active {
  transition: all 0.22s ease;
}
.sg_pop-enter-from,
.sg_pop-leave-to {
  opacity: 0;
  transform: scale(0.94) translateY(6px);
}

@media (max-width: 480px) {
  .sg_gate {
    padding: 16px;
  }
  .sg_gate_card {
    padding: 24px 18px 18px;
    border-radius: 20px;
  }
  .sg_title {
    font-size: 18px;
  }
  .sg_btn {
    min-width: 110px;
  }
}
</style>
