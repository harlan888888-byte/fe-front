import { ref } from 'vue'
import { getLogVersion } from '@/api/tool'
import { get, post } from '@/utils/request'
import { useUserStore } from '@/stores'

const LOG_VERSION_KEY = 'log_version'
const logUpdate = ref(false)
let latestVersion = ''

const fetchLatestVersion = async () => {
  const res = await getLogVersion()
  if (res.data?.code === 200) {
    latestVersion = res.data.data?.version || ''
  }
  return latestVersion
}

/**
 * 已读版本：登录用户存数据库（清本地缓存、换设备都不会重新亮红点），访客存本地
 */
const readSeenVersion = async () => {
  const userStore = useUserStore()
  if (userStore.isLogin) {
    try {
      const res = await get('/user/ui_flag', { module: 'log', flag: 'seen_version', action: 'get' })
      const body = res.data || {}
      if (body.code === 0) return (body.data && body.data.value) || ''
    } catch (e) {
      // 接口异常时退回本地记录
    }
  }
  return localStorage.getItem(LOG_VERSION_KEY) || ''
}

const saveSeenVersion = async (version) => {
  localStorage.setItem(LOG_VERSION_KEY, version)
  const userStore = useUserStore()
  if (!userStore.isLogin) return
  try {
    await post('/user/ui_flag', { module: 'log', flag: 'seen_version', action: 'set', value: version })
  } catch (e) {
    // 写库失败时本地已记录，忽略
  }
}

/**
 * 检查是否有新日志：已读版本与最新版本不一致时显示小红点
 */
const checkLogUpdate = async () => {
  try {
    const latest = await fetchLatestVersion()
    const seen = await readSeenVersion()
    logUpdate.value = !!latest && latest !== seen
  } catch (e) {
    // 接口失败时不展示红点
  }
}

/**
 * 进入日志页后标记已读，双端共享同一状态
 */
const markLogSeen = async () => {
  logUpdate.value = false
  try {
    if (!latestVersion) await fetchLatestVersion()
    if (latestVersion) await saveSeenVersion(latestVersion)
  } catch (e) {
    // ignore
  }
}

export function useLogNotification() {
  return { logUpdate, checkLogUpdate, markLogSeen }
}
