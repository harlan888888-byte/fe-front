<template>
  <div class="login_form">
    <!-- Modal 里的顶部提示语（可选） -->
    <div v-if="tip" class="login_form_tip">{{ tip }}</div>

    <div class="auth_title">账号登录</div>

    <div class="field_icon_row">
      <img src="/static/img/index/username.png" alt="账号" />
      <input
        v-model="username"
        type="text"
        placeholder="请输入账号名"
        :disabled="loading"
        @keyup.enter="handleLogin"
      />
    </div>

    <div class="field_icon_row">
      <img src="/static/img/index/password.png" alt="密码" />
      <input
        v-model="password"
        type="password"
        placeholder="请输入登录密码"
        :disabled="loading"
        @keyup.enter="handleLogin"
      />
    </div>

    <div v-if="captchaNeeded" class="field_icon_row captcha_row">
      <input
        v-model="captchaCode"
        type="text"
        placeholder="请输入验证码"
        maxlength="4"
        :disabled="loading"
        @keyup.enter="handleLogin"
      />
      <img
        v-if="captchaImage"
        class="captcha_img"
        :src="captchaImage"
        alt="验证码"
        title="点击刷新"
        @click="fetchCaptcha"
      />
    </div>

    <button class="auth_btn" :disabled="loading" @click="handleLogin">
      <span v-if="loading">登录中...</span>
      <span v-else>登 录</span>
    </button>

    <div class="auth_bottom_links">
      <a @click.prevent="go('/forget_password')">忘记密码</a>
      <a @click.prevent="go('/forget_username')">忘记账号</a>
      <a @click.prevent="go('/register')">免费注册</a>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { getCaptcha } from '@/api/auth'

const props = defineProps({
  // Modal 传入的顶部提示
  tip: { type: String, default: '' },
  // 是否嵌入在 Modal 中（影响底部链接行为：关 Modal 再跳路由）
  embedded: { type: Boolean, default: false }
})

const emit = defineEmits(['success'])

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const { close: closeModal } = useLoginModal()

const username = ref('')
const password = ref('')
const loading = ref(false)
const captchaNeeded = ref(false)
const captchaToken = ref('')
const captchaImage = ref('')
const captchaCode = ref('')

// 获取 / 刷新图形验证码
const fetchCaptcha = async () => {
  try {
    const res = await getCaptcha()
    const body = res.data
    if (body && body.code === 0 && body.data) {
      captchaToken.value = body.data.token || ''
      captchaImage.value = body.data.image || ''
      captchaCode.value = ''
    }
  } catch (e) {
    // 忽略，用户可以点击图片重试
  }
}

const showCaptcha = () => {
  captchaNeeded.value = true
  fetchCaptcha()
}

// 底部链接跳转 —— 如果在 Modal 里，先关 Modal
const go = (path) => {
  if (props.embedded) closeModal()
  router.push(path)
}

const handleLogin = async () => {
  if (!username.value || !password.value) {
    ElMessage.warning('请输入账号和密码')
    return
  }
  if (captchaNeeded.value && !captchaCode.value) {
    ElMessage.warning('请输入图形验证码')
    return
  }
  loading.value = true
  const result = await userStore.login(username.value, password.value, {
    token: captchaToken.value,
    code: captchaCode.value
  })
  loading.value = false

  if (result.ok) {
    ElMessage.success('登录成功')
    emit('success', username.value)
    if (props.embedded) {
      closeModal()
    } else {
      // 从受限页面跳转过来时，登录后回到原页面
      const redirect =
        typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
          ? route.query.redirect
          : '/tool'
      router.push(redirect)
    }
  } else if (result.needCaptcha) {
    showCaptcha()
    ElMessage.error(result.message || '请先完成图形验证码')
  } else {
    ElMessage.error(result.message || '账号或密码错误')
  }
}
</script>

<style lang="scss">
/* 1:1 复用 auth.scss —— 选同样的样式块，只把外层 .auth_page 换成 .login_form */
@import '@/styles/auth.scss';

.login_form {
  .auth_title {
    text-align: center;
    font-size: 22px;
    font-weight: 600;
    color: #333;
    margin-bottom: 28px;
    letter-spacing: 2px;
  }

  .field_icon_row {
    display: flex;
    align-items: center;
    background: #fff;
    border: 1px solid #e4e4e4;
    border-radius: 8px;
    padding: 0 12px;
    margin-bottom: 16px;
    transition: all 0.2s;

    &:focus-within {
      border-color: #f48fb1;
      box-shadow: 0 0 0 3px rgba(244, 143, 177, 0.15);
    }

    img {
      width: 18px;
      height: 18px;
      margin-right: 10px;
      flex-shrink: 0;
      opacity: 0.7;
    }

    /* 登录图形验证码 */
    .captcha_img {
      width: 104px;
      height: 36px;
      margin-right: 0;
      margin-left: 8px;
      opacity: 1;
      border-radius: 6px;
      cursor: pointer;
    }

    input {
      flex: 1;
      border: none;
      outline: none;
      background: transparent;
      font-size: 14px;
      color: #333;
      height: 44px;

      &::placeholder {
        color: #bbb;
      }
    }
  }

  .auth_btn {
    width: 100%;
    height: 46px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(135deg, #ff9ec7, #f48fb1);
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 4px;
    cursor: pointer;
    margin-top: 8px;
    transition: all 0.2s;
    box-shadow: 0 4px 14px rgba(244, 143, 177, 0.35);

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(244, 143, 177, 0.45);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .auth_bottom_links {
    display: flex;
    justify-content: space-evenly;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid #f0f0f0;

    a {
      font-size: 13px;
      color: #999;
      text-decoration: none;
      transition: color 0.2s;
      cursor: pointer;

      &:hover {
        color: #f48fb1;
      }
    }
  }

  /* Modal 特有：顶部提示语（auth.scss 里没有） */
  .login_form_tip {
    background: #fff5f8;
    color: #e91e63;
    font-size: 13px;
    padding: 10px 14px;
    border-radius: 8px;
    margin-bottom: 18px;
    text-align: center;
  }
}
</style>
