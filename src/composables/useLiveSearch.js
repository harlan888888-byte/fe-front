import { onUnmounted } from 'vue'

/**
 * 输入即搜索：防抖 + 相同条件不重复请求
 *
 * 用法：
 *   const liveSearch = useLiveSearch(search, {
 *     // 返回当前搜索条件（字符串或数组/对象均可，内部会序列化比较）
 *     getKey: () => [feerName.value, gameCountry.value]
 *   })
 *
 *   <el-input v-model="feerName" @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow" />
 *   <el-button @click="liveSearch.searchNow">搜索</el-button>
 *   <el-select v-model="gameCountry" @change="liveSearch.searchNow" />
 *
 * 说明：
 *   - trigger()：防抖（默认 300ms），输入变化时调用
 *   - searchNow(force)：立即执行，若条件与上次执行相同则跳过（force=true 可强制）
 *   - reset()：清空去重记录，用于重置条件后强制重新搜索
 *   - 分页/加载更多应直接调用原加载函数，不要走 liveSearch
 */
export function useLiveSearch(run, options = {}) {
  const { getKey, delay = 300 } = options

  let timer = null
  let lastKey = null

  const buildKey = () => {
    const raw = typeof getKey === 'function' ? getKey() : ''
    try {
      return JSON.stringify(raw)
    } catch (e) {
      return String(raw)
    }
  }

  const execute = (force = false) => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    const key = buildKey()
    if (!force && key === lastKey) return false
    lastKey = key
    run()
    return true
  }

  // 输入变化：防抖后执行
  const trigger = () => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      timer = null
      execute()
    }, delay)
  }

  // 立即执行（按钮 / 回车 / 筛选变化）
  const searchNow = (force = false) => execute(force)

  // 清空去重记录（重置条件时调用）
  const reset = () => {
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
    lastKey = null
  }

  onUnmounted(() => {
    if (timer) clearTimeout(timer)
  })

  return { trigger, searchNow, reset }
}
