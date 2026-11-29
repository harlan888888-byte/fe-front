import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  login as loginApi,
  logout as logoutApi,
  getNickname
} from '@/api/user'
import { refreshSession } from '@/utils/request'
import { storage } from '@/utils/legacy'

export const useUserStore = defineStore(
  'user',
  () => {
    const username = ref('')
    const userId = ref('')
    const nickname = ref('')
    // 头像相对路径（img/avatar/xxx.png），空表示未设置
    const headImage = ref('')
    const isLogin = ref(false)
    // access token 仅保存在内存，不写入 localStorage
    const accessToken = ref('')

    const applySession = (data) => {
      if (!data || !data.access_token) return
      accessToken.value = data.access_token
      const user = data.user || {}
      if (user.username) username.value = user.username
      if (user.user_id) userId.value = String(user.user_id)
      if (user.nickname || user.username) nickname.value = user.nickname || user.username
      if (Object.prototype.hasOwnProperty.call(user, 'head_image')) {
        headImage.value = user.head_image || ''
      }
      isLogin.value = true
      if (username.value && userId.value) {
        storage.setLogin(username.value, userId.value)
      }
    }

    // 页面启动：用 HttpOnly Cookie 中的 refresh token 换取内存 access token
    // 用缓存的 Promise 保证并发调用（路由守卫 / 页面 / App.vue）只请求一次
    let bootstrapPromise = null
    const bootstrap = () => {
      if (bootstrapPromise) return bootstrapPromise
      bootstrapPromise = (async () => {
        storage.purgeLegacyToken()
        // 本地没有任何登录痕迹（未登录访客）就不发请求，避免每次进站都吃一条 401
        if (!storage.hasLoginHint()) {
          resetLocal()
          return
        }
        try {
          const data = await refreshSession()
          applySession(data)
          if (!data.user || !data.user.nickname) {
            loadNickname()
          }
        } catch (e) {
          resetLocal()
        }
      })()
      return bootstrapPromise
    }

    const login = async (name, pwd, captcha = {}) => {
      try {
        const res = await loginApi(name, pwd, captcha)
        const body = res.data
        if (body && body.code === 0 && body.data && body.data.access_token) {
          applySession(body.data)
          return { ok: true }
        }
        return {
          ok: false,
          code: body?.code,
          message: body?.message || '登录失败',
          needCaptcha:
            body?.code === 1005 || !!(body?.data && body.data.need_captcha)
        }
      } catch (error) {
        return { ok: false, code: -1, message: '网络异常，请稍后重试', needCaptcha: false }
      }
    }

    const loadNickname = async () => {
      if (!username.value || !userId.value) return
      try {
        const res = await getNickname(username.value, userId.value)
        if (res.data && res.data !== 'false') {
          nickname.value = res.data
        } else {
          nickname.value = username.value
        }
      } catch (error) {
        nickname.value = username.value
      }
    }

    const logout = async () => {
      try {
        await logoutApi()
      } catch (error) {
        // ignore
      }
      resetLocal()
      bootstrapPromise = null
    }

    const resetLocal = () => {
      username.value = ''
      userId.value = ''
      nickname.value = ''
      headImage.value = ''
      accessToken.value = ''
      isLogin.value = false
      storage.clearLogin()
    }

    // 个人中心保存后同步本地展示信息
    const setProfile = (profile = {}) => {
      if (typeof profile.nickname === 'string' && profile.nickname !== '') {
        nickname.value = profile.nickname
      }
      if (typeof profile.head_image === 'string') {
        headImage.value = profile.head_image
      }
    }

    return {
      username,
      userId,
      nickname,
      headImage,
      isLogin,
      accessToken,
      applySession,
      bootstrap,
      login,
      loadNickname,
      logout,
      setProfile,
      clearUser: resetLocal
    }
  },
  {
    persist: {
      // 只缓存展示信息，绝不持久化 token
      key: 'fe-user',
      paths: ['username', 'userId', 'nickname', 'headImage', 'isLogin']
    }
  }
)
