<template>
  <div class="main log_main">
    <div class="log_title">
      <h1>
        <el-icon class="log_title_icon"><Notebook /></el-icon>
        <span>小镇更新日志</span>
      </h1>
    </div>

    <div v-if="loading && logs.length === 0" class="loading">
      <p>加载中...</p>
    </div>

    <div v-if="!loading && logs.length === 0 && !error" class="empty_state">
      <div class="empty_icon">📭</div>
      <p>暂无更新日志</p>
    </div>

    <div v-if="error" class="empty_state">
      <div class="empty_icon">❌</div>
      <p>{{ errorMessage }}</p>
      <el-button type="primary" @click="refreshLogs">重新加载</el-button>
    </div>

    <div class="timeline" v-if="logs.length">
      <div v-for="(log, idx) in logs" :key="idx" class="log_item">
        <div class="log_version">{{ log.version }}</div>
        <div class="log_date">
          <div class="date_dot"></div>
          <div class="date_text">{{ log.date }}</div>
        </div>
        <div class="log_types">
          <span
            v-for="(t, i) in sortedTypes(log.types)"
            :key="i"
            class="log_type"
            :class="typeClassMap[t] || 'type_other'"
          >{{ t }}</span>
        </div>
        <div class="log_content">
          <ul>
            <li v-for="(c, i) in log.content" :key="i" v-html="decodeContent(c)"></li>
          </ul>
        </div>
      </div>
    </div>

    <LoadMoreTip v-if="logs.length" :loading="loading" :has-more="hasMore" end-text="已加载全部" />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Notebook } from '@element-plus/icons-vue'
import request from '@/utils/request'
import LoadMoreTip from '@/components/common/LoadMoreTip.vue'
import { useLogNotification } from '@/composables/useLogNotification'

const { markLogSeen } = useLogNotification()

const typeClassMap = {
  '新增': 'type_new',
  '修复': 'type_fix',
  '优化': 'type_optimize',
  '更新': 'type_update',
  '调整': 'type_adjust',
  '移除': 'type_remove',
  '安全': 'type_security',
  '兼容': 'type_compatible'
}

const typeOrder = ['新增', '修复', '优化', '更新', '调整', '移除', '安全', '兼容']

const logs = ref([])
const loading = ref(false)
const hasMore = ref(true)
const error = ref(false)
const errorMessage = ref('')
const currentPage = ref(1)
const pageSize = 10

const loadMoreText = computed(() => {
  if (loading.value && logs.value.length > 0) return '加载中...'
  if (!hasMore.value) return '已加载全部'
  return ''
})

const sortedTypes = (types) => {
  if (!types) return []
  return [...types].sort((a, b) => {
    const ia = typeOrder.indexOf(a)
    const ib = typeOrder.indexOf(b)
    if (ia === -1 && ib === -1) return 0
    if (ia === -1) return 1
    if (ib === -1) return -1
    return ia - ib
  })
}

const decodeContent = (item) => {
  if (!item) return ''
  return String(item).replace(/&lt;br\s*\/?&gt;/gi, '<br>')
}

const loadLogs = async (isLoadMore = false) => {
  if (loading.value) return
  loading.value = true
  error.value = false
  try {
    const res = await request.post('/log/get_log', {
      page_cur: currentPage.value,
      page_num: pageSize
    })
    const result = res.data
    if (!result || !result.success) {
      throw new Error(result ? result.message : '请求失败')
    }
    const list = result.logs || []
    if (isLoadMore) {
      logs.value = [...logs.value, ...list]
    } else {
      logs.value = list
    }
    hasMore.value = result.has_more
  } catch (e) {
    if (!isLoadMore) {
      error.value = true
      errorMessage.value = '加载失败：' + (e.message || '网络错误')
    } else {
      ElMessage.error('加载失败，请重试')
    }
  } finally {
    loading.value = false
  }
}

const refreshLogs = () => {
  currentPage.value = 1
  hasMore.value = true
  logs.value = []
  loadLogs()
}

const onScroll = () => {
  if (loading.value || !hasMore.value) return
  const scrollTop = window.scrollY || document.documentElement.scrollTop
  const windowHeight = window.innerHeight
  const docHeight = document.documentElement.scrollHeight
  if (scrollTop + windowHeight >= docHeight - 100) {
    currentPage.value++
    loadLogs(true)
  }
}

onMounted(() => {
  loadLogs()
  markLogSeen()
  window.addEventListener('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/log.scss';

/* 移动端：全局 legacy 的 .main{display:none} 会隐藏本页，这里显式恢复 */
@media screen and (max-width: 800px) {
  .main.log_main {
    display: block !important;
    overflow: visible !important;
    min-width: 0 !important;
    max-width: 100%;
    margin: 0 auto;
    /* 移动端导航栏已占文档流高度，这里只留少量间距；并覆盖全局 .main 的 8px !important */
    padding: 12px 16px 24px !important;
  }
}
</style>
