import { ref } from 'vue'
import { getLogVersion } from '@/api/tool'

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
 * 检查是否有新日志：本地记录的已读版本与最新版本不一致时显示小红点
 */
const checkLogUpdate = async () => {
  try {
    const latest = await fetchLatestVersion()
    const seen = localStorage.getItem(LOG_VERSION_KEY)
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
    if (latestVersion) {
      localStorage.setItem(LOG_VERSION_KEY, latestVersion)
    }
  } catch (e) {
    // ignore
  }
}

export function useLogNotification() {
  return { logUpdate, checkLogUpdate, markLogSeen }
}
