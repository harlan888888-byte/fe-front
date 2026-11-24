// 旧项目本地存储键名，后端接口依赖 uid + ct/mct 进行身份校验
// 双令牌改造后 token 不再落本地，这里仅保留用户名/uid/访客 id 等非敏感信息
const KEYS = {
  username: 'adminLoacl',
  uid: 'uid',
  token: 'ct',
  mobileToken: 'mct',
  visitId: 'as_id'
}

export const storage = {
  keys: KEYS,
  getUsername: () => localStorage.getItem(KEYS.username) || '',
  getUid: () => localStorage.getItem(KEYS.uid) || '',
  getVisitId: () => localStorage.getItem(KEYS.visitId) || '',
  // 本地是否留有登录痕迹：没有痕迹就不必用 Cookie 去换 access token
  hasLoginHint: () =>
    !!(localStorage.getItem(KEYS.username) || localStorage.getItem(KEYS.uid)),
  setLogin(username, uid) {
    localStorage.setItem(KEYS.username, username)
    localStorage.setItem(KEYS.uid, uid)
  },
  clearLogin() {
    localStorage.setItem(KEYS.username, '')
    localStorage.setItem(KEYS.uid, '')
    localStorage.removeItem(KEYS.token)
    localStorage.removeItem(KEYS.mobileToken)
  },
  // 清理旧版本残留在 localStorage 中的 token（ct / mct / fe-user.token）
  purgeLegacyToken() {
    localStorage.removeItem(KEYS.token)
    localStorage.removeItem(KEYS.mobileToken)
    try {
      const raw = localStorage.getItem('fe-user')
      if (raw) {
        const data = JSON.parse(raw)
        if (data && 'token' in data) {
          delete data.token
          localStorage.setItem('fe-user', JSON.stringify(data))
        }
      }
    } catch (e) {
      localStorage.removeItem('fe-user')
    }
  },
  ensureVisitId() {
    let id = localStorage.getItem(KEYS.visitId)
    if (!id) {
      id =
        String(Math.floor(Math.random() * 8999) + 1000) +
        String(getCurrentTimeStr())
      localStorage.setItem(KEYS.visitId, id)
    }
    return id
  }
}

const pad = (num) => String(num).padStart(2, '0')

export const getCurrentTime = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

export const getCurrentTimeStr = () => {
  const d = new Date()
  return Number(
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`
  )
}

export const getToday = () => {
  const d = new Date()
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export const getTodayStr = () => {
  const d = new Date()
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
}

// 旧接口返回的数据经常是字符串/数组/对象混合，做一个统一判断
export const hasValue = (value) => {
  if (value === null || value === undefined) {
    return false
  }
  if (typeof value === 'string') {
    return value !== '' && value !== 'false' && value !== 'null'
  }
  if (Array.isArray(value)) {
    return value.length > 0
  }
  if (typeof value === 'object') {
    return Object.keys(value).length > 0
  }
  return true
}
