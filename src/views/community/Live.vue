<template>
  <div class="main">
    <div class="live_content">
      <div class="main_content">
        <div class="live_block">
          <div class="live_items">
            <div class="live_list_header">
              <div class="live_list_header_left">
                <span class="live_list_title">全部主播</span>
                <el-icon class="live_help_icon" title="直播说明" @click="tipsVisible = true"><QuestionFilled /></el-icon>
              </div>
              <span class="live_refresh" @click="loadLive">
                <el-icon class="live_refresh_icon" :class="{ 'is-loading': refreshing }"><Refresh /></el-icon>
                刷新
              </span>
            </div>

            <div v-if="loading" class="live_loading">
              <span class="live_loading_spinner"></span>
              <span>加载中…</span>
            </div>
            <div v-else-if="liveList.length" class="live_list">
              <div
                v-for="(item, idx) in liveList"
                :key="idx"
                class="live_children_div"
              >
                <a class="live_children" :href="roomUrl(item)" target="_blank" rel="noopener noreferrer">
                  <div class="live_cover">
                    <img
                      :src="coverUrl(item)"
                      :alt="displayTitle(item)"
                      loading="lazy"
                      @error="onCoverError($event, item)"
                    >
                    <span v-if="isLive(item)" class="live_badge live_badge--live">
                      <i class="live_dot"></i>直播中
                    </span>
                    <span v-else-if="isRound(item)" class="live_badge live_badge--round">轮播中</span>
                    <span v-else class="live_badge live_badge--off">未开播</span>
                    <span v-if="isLive(item) && item.online > 0" class="live_online">
                      <svg class="live_eye" viewBox="0 0 1024 1024" width="12" height="12" aria-hidden="true">
                        <path d="M512 224C320 224 160 384 96 512c64 128 224 288 416 288s352-160 416-288c-64-128-224-288-416-288zm0 480a192 192 0 1 1 0-384 192 192 0 0 1 0 384zm0-96a96 96 0 1 0 0-192 96 96 0 0 0 0 192z" fill="currentColor"/>
                      </svg>{{ formatOnline(item.online) }}
                    </span>
                  </div>
                  <div class="live_info" :class="{ active: isLive(item) }">
                    <div class="live_head">
                      <img :src="headUrl(item)" :alt="item.anchor_name">
                    </div>
                    <div class="live_text">
                      <div class="live_title" :title="displayTitle(item)">{{ displayTitle(item) }}</div>
                      <div class="anchor_name">
                        <span class="anchor_name_text">{{ item.anchor_name }}</span>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div v-else class="live_empty">暂无直播数据</div>
          </div>
        </div>
      </div>
    </div>

    <div class="foot"></div>

    <el-dialog
      v-model="tipsVisible"
      title="直播说明"
      width="460px"
      class="live_tips_dialog"
      align-center
    >
      <div class="live_tips_dialog_body">
        <p>欢迎所有FE主播加入小镇直播传送门。</p>
        <p>详情请联系 QQ：1227393412 或 邮箱：1227393412@qq.com</p>
        <p>（所有平台皆可上传，目前直播状态仅监听 B站）</p>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Refresh, QuestionFilled } from '@element-plus/icons-vue'
import { getLive } from '@/api/live'

const liveList = ref([])
const loading = ref(true)
const refreshing = ref(false)
const tipsVisible = ref(false)

const COVER_BASE = '/static/img/live/live_room/live_cover/'
const HEAD_BASE = '/static/img/live/live_room/live_head/'

// 状态：0=未开播 1=直播中 2=轮播
const isLive = (item) => Number(item.status) === 1
const isRound = (item) => Number(item.status) === 2

// B站标题/封面优先（体现 getRoomBaseInfo 已有集成），为空时回退本地库数据
const displayTitle = (item) =>
  (item.title && String(item.title).trim()) || item.live_title || ''

const coverUrl = (item) =>
  (item.cover && String(item.cover).trim()) || `${COVER_BASE}${item.img_id}.png`

const headUrl = (item) => `${HEAD_BASE}${item.img_id}.png`

// 直播间地址：优先 B站返回的 live_url，兜底库里的 href
const roomUrl = (item) =>
  (item.live_url && String(item.live_url).trim()) || item.href || '#'

// 人气格式化：>=10000 转成 x.x万
const formatOnline = (n) => {
  const num = Number(n) || 0
  if (num >= 10000) {
    const w = (num / 10000).toFixed(1).replace(/\.0$/, '')
    return `${w}万`
  }
  return String(num)
}

// 封面加载失败：若当前是 B站封面则回退到本地封面；本地也失败则隐藏避免破图
const onCoverError = (e, item) => {
  const t = e && e.target
  if (!t) return
  const local = `${COVER_BASE}${item.img_id}.png`
  if (item.cover && t.src !== local) {
    t.src = local
  } else {
    t.style.visibility = 'hidden'
  }
}

let timer = null
const loadLive = async () => {
  refreshing.value = true
  try {
    const res = await getLive()
    const data = res && res.data
    if (Array.isArray(data)) {
      // 直播中的排前面，其次轮播，最后未开播
      const live = []
      const round = []
      const off = []
      data.forEach((item) => {
        if (isLive(item)) live.push(item)
        else if (isRound(item)) round.push(item)
        else off.push(item)
      })
      liveList.value = [...live, ...round, ...off]
    }
  } catch (e) {
    // 接口失败忽略，保留旧数据
  } finally {
    refreshing.value = false
    loading.value = false
  }
}

onMounted(() => {
  loadLive()
  // 每 60 秒轮询一次直播状态（开播/下播后自动刷新，无需手动刷）
  timer = setInterval(loadLive, 60000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/live.scss';
</style>

<style lang="scss">
.live_tips_dialog .live_tips_dialog_body {
  p {
    margin: 0 0 10px;
    font-size: 14px;
    line-height: 1.7;
    color: #18191c;
  }
  p:last-child {
    margin-bottom: 0;
    color: #9499a0;
    font-size: 13px;
  }
}
@media screen and (max-width: 800px) {
  .live_tips_dialog {
    width: 92% !important;
  }
}
</style>
