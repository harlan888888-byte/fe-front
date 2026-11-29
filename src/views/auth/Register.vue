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
      <div class="auth_title">用户注册</div>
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
      <button class="auth_btn" @click="verifyCode">注 册</button>
      <div class="auth_footer">
        <a @click="showContactTip">验证码发送成功，但邮箱收不到验证码？</a>
      </div>
    </div>

    <!-- Step 2: 填写信息 -->
    <div class="auth_card" v-show="step2">
      <button class="auth_back_btn" @click="router.push('/login')" title="返回登录">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
      </button>
      <div class="auth_title">用户创建</div>
      <div class="field_label_row">
        <label class="field_label">账号名</label>
        <input v-model="username" type="text" class="field_input" placeholder="请创建您的账号名" />
        <span class="field_tip" v-show="showUsernameTip">账户名只能由6-10位数字或英文字母组成（必填）</span>
      </div>
      <div class="field_label_row">
        <label class="field_label">密码</label>
        <input v-model="password" type="password" class="field_input" placeholder="请创建您的密码" />
        <span class="field_tip" v-show="showPasswordTip">密码只能由6-20位数字或英文字母组成（必填）</span>
      </div>
      <div class="field_label_row">
        <label class="field_label">昵称</label>
        <input v-model="nickname" type="text" class="field_input" placeholder="请创建您的昵称" />
        <span class="field_tip" v-show="showNicknameTip">昵称只能由1-10位中文、数字或英文字母组成（必填）</span>
      </div>
      <div class="field_label_row">
        <label class="field_label">性别</label>
        <select v-model="sex" class="field_input">
          <option value="">性别（选填）</option>
          <option value="男">男</option>
          <option value="女">女</option>
        </select>
      </div>
      <div class="field_label_row">
        <label class="field_label">年龄</label>
        <input v-model="age" type="text" class="field_input" placeholder="年龄（选填）" maxlength="3" />
      </div>
      <button class="auth_btn" @click="createAccount">完 成 创 建</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { checkEmail, checkNumOrWord, checkChnOrNumOrWord, getCurrentTime, getTime } from '@/utils/validate'
import {
  ifRegister,
  ifVerificationTime,
  initVerification,
  sendEmail,
  deleteVerification,
  ifVerification,
  ifUsername,
  createUser
} from '@/api/auth'

const router = useRouter()
const email = ref('')
const verificationIpt = ref('')
const step2 = ref(false)
const username = ref('')
const password = ref('')
const nickname = ref('')
const sex = ref('')
const age = ref('')
const showUsernameTip = ref(false)
const showPasswordTip = ref(false)
const showNicknameTip = ref(false)

const countdown = ref(0)
const timer = ref(null)
const codeBtnText = computed(() =>
  countdown.value > 0 ? `${countdown.value}s` : '获取验证码'
)

const goHome = () => router.push('/tool')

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
    const regRes = await ifRegister(email.value)
    if (regRes.data === 'true') {
      ElMessage.warning('该邮箱地址已经注册过了，请勿重复注册！')
      return
    }
    if (!navigator.onLine) {
      ElMessage.warning('验证码发送失败，当前网络不可用')
      return
    }
    await initVerification(email.value, send_time)
    const timeRes = await ifVerificationTime(email.value)
    const lastSendTime = timeRes.data?.send_time
    const currentTimeStr = getTime(send_time, 1).replace(/[^0-9]/g, '')
    const lastSendTimeStr = lastSendTime?.replace(/[^0-9]/g, '') || ''
    if (lastSendTimeStr > currentTimeStr) {
      ElMessage.warning('点太快啦~请于1分钟后再获取验证码！')
      return
    }
    const sendRes = await sendEmail({
      email: email.value,
      send_time,
      send_type: 'register'
    })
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
    const regRes = await ifRegister(email.value)
    if (regRes.data === 'true') {
      ElMessage.warning('该邮箱地址已经注册过了，请勿重复注册！')
      return
    }
    const timeRes = await ifVerificationTime(email.value)
    const lastSendTime = timeRes.data?.send_time
    const currentTimeStr = getTime(send_time, 5).replace(/[^0-9]/g, '')
    const lastSendTimeStr = lastSendTime?.replace(/[^0-9]/g, '') || ''
    if (lastSendTimeStr > currentTimeStr) {
      const vRes = await ifVerification(email.value, verificationIpt.value, 'register')
      if (vRes.data === 'true') {
        step2.value = true
        ElMessage.success('注册成功，请继续完善信息！')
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

const createAccount = async () => {
  if (!checkNumOrWord(username.value) || username.value.length < 6 || username.value.length > 10) {
    ElMessage.warning('账户名只能由6-10位数字或英文字母组成!')
    return
  }
  if (!checkNumOrWord(password.value) || password.value.length < 6 || password.value.length > 20) {
    ElMessage.warning('密码只能由6-20位数字或英文字母组成!')
    return
  }
  if (!checkChnOrNumOrWord(nickname.value) || nickname.value.length < 1 || nickname.value.length > 10) {
    ElMessage.warning('昵称只能由1-10位中文、数字或英文字母组成')
    return
  }
  try {
    const uRes = await ifUsername(username.value)
    if (uRes.data === 'true') {
      ElMessage.warning('该账号名已存在，请换一个吧~')
      return
    }
    const res = await createUser({
      email: email.value,
      username: username.value,
      password: password.value,
      nickname: nickname.value,
      sex: sex.value,
      age: age.value
    })
    if (res.data === 'true') {
      ElMessage.success('账号创建成功，马上开启您的小镇之旅吧！')
      router.push('/login')
    } else {
      ElMessage.error('抱歉，账号创建失败，请您重新注册创建！')
    }
  } catch (e) {
    ElMessage.error('账号创建失败，请联系客服')
  }
}

onUnmounted(() => {
  if (timer.value) clearInterval(timer.value)
})
</script>

<style scoped lang="scss">
@import '@/styles/auth.scss';
</style>
