<template>
  <div class="auth_page">
    <div class="logo_nav" @click="goHome">
      <img src="/static/img/tool/index/logo.png" alt="" title="樱花小镇首页" />
    </div>

    <!-- Step 1: 邮箱验证 -->
    <div class="auth_card" v-show="!step2">
      <button class="auth_back_btn" @click="router.push('/login')" title="返回登录">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <div class="auth_title">找回账号</div>
      <div class="field_label_row">
        <label class="field_label">邮箱地址</label>
        <input v-model="email" type="text" class="field_input" placeholder="请输入你的邮箱地址" />
      </div>
      <div class="field_label_row">
        <label class="field_label">验证码</label>
        <div class="verify_row">
          <input v-model="verificationIpt" type="text" class="field_input" placeholder="请输入验证码" maxlength="4" />
          <button class="verify_btn" @click="sendCode" :disabled="countdown > 0">{{ codeBtnText }}</button>
        </div>
      </div>
      <button class="auth_btn" @click="verifyCode">找 回 账 号</button>
      <div class="auth_footer">
        <a @click="showContactTip">验证码发送成功，但邮箱收不到验证码？</a>
      </div>
    </div>

    <!-- Step 2: 显示账号 -->
    <div class="auth_card" v-show="step2">
      <button class="auth_back_btn" @click="router.push('/login')" title="返回登录">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <div class="auth_title">找回账号</div>
      <div class="field_label_row">
        <label class="field_label">您的账号名</label>
        <input v-model="username" type="text" class="field_input" readonly />
      </div>
      <button class="auth_btn" @click="goLogin">返 回 登 录</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { checkEmail, getCurrentTime, getTime } from '@/utils/validate'
import {
  ifEmail,
  ifVerificationTime,
  sendEmail,
  deleteVerification,
  ifVerification,
  getUsername
} from '@/api/auth'

const router = useRouter()
const email = ref('')
const verificationIpt = ref('')
const step2 = ref(false)
const username = ref('')

const countdown = ref(0)
const timer = ref(null)
const codeBtnText = computed(() =>
  countdown.value > 0 ? `${countdown.value}s` : '获取验证码'
)

const goHome = () => router.push('/tool')
const goLogin = () => router.push('/login')
const showContactTip = () => {
  ElMessage.info('确保邮箱地址无误后，若长时间无法收到验证码，请联系客服，联系方式QQ：1227393412 或 微信：13725906819')
}

const startCountdown = () => {
  countdown.value = 60
  timer.value = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) clearInterval(timer.value)
  }, 1000)
}

const sendCode = async () => {
  if (countdown.value > 0) return
  if (!checkEmail(email.value)) {
    ElMessage.warning('邮箱地址有误，请重新输入')
    return
  }
  const send_time = getCurrentTime()
  try {
    const eRes = await ifEmail(email.value)
    if (eRes.data !== 'true') {
      ElMessage.warning('邮箱地址尚未注册或者有误，请检查邮箱地址并重新输入')
      return
    }
    if (!navigator.onLine) {
      ElMessage.warning('验证码发送失败，当前网络不可用')
      return
    }
    const timeRes = await ifVerificationTime(email.value)
    const lastSendTime = timeRes.data?.send_time
    const currentTimeStr = getTime(send_time, 1).replace(/[^0-9]/g, '')
    const lastSendTimeStr = lastSendTime?.replace(/[^0-9]/g, '') || ''
    if (lastSendTimeStr > currentTimeStr) {
      ElMessage.warning('点太快啦~请于1分钟后再获取验证码！')
      return
    }
    const sendRes = await sendEmail({ email: email.value, send_time, send_type: 'forget_username' })
    if (sendRes.data) {
      ElMessage.success('验证码已发送，请留意邮箱！')
      startCountdown()
    } else {
      await deleteVerification(email.value)
      ElMessage.error('您输入的邮箱地址有误或服务器崩溃，有需要可联系客服')
    }
  } catch (e) {
    ElMessage.error('发送失败，请稍后重试')
  }
}

const verifyCode = async () => {
  if (!email.value) {
    ElMessage.warning('请输入邮箱地址')
    return
  }
  if (!checkEmail(email.value)) {
    ElMessage.warning('邮箱地址格式有误，请重新输入')
    return
  }
  if (!verificationIpt.value) {
    ElMessage.warning('请输入验证码')
    return
  }
  const send_time = getCurrentTime()
  try {
    const timeRes = await ifVerificationTime(email.value)
    const lastSendTime = timeRes.data?.send_time
    const currentTimeStr = getTime(send_time, 5).replace(/[^0-9]/g, '')
    const lastSendTimeStr = lastSendTime?.replace(/[^0-9]/g, '') || ''
    if (lastSendTimeStr > currentTimeStr) {
      const vRes = await ifVerification(email.value, verificationIpt.value, 'forget_username')
      if (vRes.data === 'true') {
        step2.value = true
        ElMessage.success('验证成功，请查看账号信息！')
        const uRes = await getUsername(email.value)
        username.value = uRes.data
      } else {
        ElMessage.error('验证码有误，请输入正确的验证码！')
      }
    } else {
      ElMessage.error('验证码有误或超时，请留意邮箱地址、验证码是否正确或重新获取验证码！')
    }
  } catch (e) {
    ElMessage.error('验证失败')
  }
}

onUnmounted(() => {
  if (timer.value) clearInterval(timer.value)
})
</script>

<style scoped lang="scss">
@import '@/styles/auth.scss';
</style>
