import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores'
import { storage } from '@/utils/legacy'
import router from '@/router'

const instance = axios.create({
  baseURL: '/api',
  timeout: 60000,
  // refresh token 走 HttpOnly Cookie，需要携带凭据
  withCredentials: true,
  headers: {
    Accept: 'application/json;charset=utf-8',
    'Content-Type': 'application/json;charset=UTF-8'
  },
  responseType: 'json',
  responseEncoding: 'utf8'
})

// 旧版 PHP 接口全部读取 php://input 中的 JSON
export const post = (url, data = {}) => instance.post(url, data)
export const get = (url, params) => instance.get(url, { params })
// multipart 上传（头像等）
// 注意：实例默认头是 application/json，axios 1.x 遇到「FormData + JSON 头」会把 FormData 序列化成 JSON，
// 导致后端 $_FILES 为空，所以这里必须显式覆盖成 multipart/form-data（浏览器环境 axios 会再移除该头并自动补 boundary）
export const upload = (url, formData) =>
  instance.post(url, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })

// 刷新 access token：并发 401 时复用同一个刷新请求，避免重复刷新/轮换
let refreshPromise = null
export const refreshSession = () => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post('/api/auth/refresh', {}, { withCredentials: true, timeout: 20000 })
      .then((res) => {
        const body = res.data
        if (body && body.code === 0 && body.data && body.data.access_token) {
          return body.data
        }
        throw new Error('refresh failed')
      })
      .finally(() => {
        refreshPromise = null
      })
  }
  return refreshPromise
}

instance.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    // access token 只存内存，请求时通过 Bearer 头发送
    if (userStore.accessToken) {
      config.headers['Authorization'] = 'Bearer ' + userStore.accessToken
    }
    return config
  },
  (err) => Promise.reject(err)
)

instance.interceptors.response.use(
  (res) => {
    if (res.config?.silent) {
      return res
    }
    return res
  },
  async (err) => {
    const status = err.response?.status
    const original = err.config || {}
    const url = original.url || ''

    // access token 过期：自动刷新一次并重试原请求（无登录痕迹的访客不刷新）
    if (status === 401 && !original._retry && !url.includes('/auth/refresh') && storage.hasLoginHint()) {
      original._retry = true
      try {
        const data = await refreshSession()
        const userStore = useUserStore()
        userStore.applySession(data)
        original.headers = original.headers || {}
        original.headers['Authorization'] = 'Bearer ' + data.access_token
        return instance(original)
      } catch (e) {
        const userStore = useUserStore()
        userStore.clearUser()
        // 只有当前页面本身需要登录时才强制跳转；公开页（如首页）接口 401 只清登录态
        const route = router.currentRoute.value
        if (!original.skipAuthRedirect && route.path !== '/login' && route.meta?.requiresAuth) {
          router.push('/login').catch(() => {})
        }
        return Promise.reject(err)
      }
    }

    if (status === 401) {
      const userStore = useUserStore()
      userStore.clearUser()
      const route = router.currentRoute.value
      if (!original.skipAuthRedirect && route.path !== '/login' && route.meta?.requiresAuth) {
        router.push('/login').catch(() => {})
      }
      return Promise.reject(err)
    }

    if (!original.silent) {
      ElMessage.error(err.response?.data?.message || '服务异常，请稍后重试')
    }
    return Promise.reject(err)
  }
)

export default instance
