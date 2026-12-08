<template>
  <div class="main_content_div">
      <ul class="top_tab_div">
        <li
          v-for="tab in tabs"
          :key="tab.id"
          :id="tab.id"
          :class="{ this_li: activeTab === tab.id }"
          @click="handleTabClick(tab)"
        >{{ tab.label }}</li>
      </ul>

      <div class="top_tab_div search_top_tab_div">
        <div class="search_div search_active fez-search-bar">
          <div class="fez-search-item">
            <span class="fez-search-label">装备名称:</span>
            <el-input v-model="equipName" placeholder="请输入装备名称" clearable @input="liveSearch.trigger" @keyup.enter="liveSearch.searchNow()" />
          </div>
          <div class="fez-search-item">
            <span class="fez-search-label">装备类别:</span>
            <el-select v-model="equipTypeSearch" placeholder="请选择" @change="liveSearch.searchNow()">
              <el-option v-for="opt in equipTypeOptions" :key="opt" :label="opt" :value="opt" />
            </el-select>
          </div>
          <div class="fez-search-item">
            <el-button type="primary" @click="liveSearch.searchNow()">搜 索</el-button>
            <el-button @click="handleClear">清 空</el-button>
          </div>
        </div>
      </div>

      <div class="content_div">
        <div class="content_tip">{{ contentTip }}</div>
        <div class="title_text">{{ titleText }}</div>

        <PageSkeleton v-if="loading && !equipList.length" variant="equip-list" />

        <el-empty
          v-else-if="initialized && !equipList.length"
          class="equip_empty"
          :image-size="120"
          description="很抱歉，暂时没有对应装备数据 >_< ，可尝试搜索其他装备~"
        />

        <div v-else ref="gridRef" class="equip_grid">
          <div v-if="win.top" class="equip_spacer" :style="{ height: win.top + 'px' }"></div>
          <div v-for="item in win.list" :key="itemKey(item)" class="equip_card">
            <div class="equip_card-img">
              <div v-if="item.__imgFail" class="equip_img_error">暂无图片</div>
              <el-image
                v-else
                :src="item.__src || IMG_BLANK"
                :preview-src-list="[item.__src || imgUrl(item)]"
                :initial-index="0"
                fit="contain"
                preview-teleported
                hide-on-click-modal
                @error="markImgFail(item)"
              >
                <template #error>
                  <div class="equip_img_error">暂无图片</div>
                </template>
              </el-image>
            </div>
            <div class="equip_card-info">
              <div class="equip_card-name" :title="item.equip_name">{{ item.equip_name }}</div>
              <div class="equip_card-type">{{ item.equip_type }}</div>
            </div>
          </div>
          <div v-if="win.bottom" class="equip_spacer" :style="{ height: win.bottom + 'px' }"></div>
        </div>

        <div class="equip_footer">
          <div v-if="loading && equipList.length" class="equip_footer-loading">
            <el-icon class="is-loading"><Loading /></el-icon>
            <span>加载中...</span>
          </div>
          <div v-else-if="equipList.length && !hasMore" class="equip_footer-end">
            已经到底啦，没有更多装备了~
          </div>
          <div v-else-if="equipList.length && hasMore" class="equip_footer-more" @click="loadMore">
            上滑加载更多
          </div>
        </div>
      </div>
    </div>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import { getEquip, getEquipTime } from '@/api/equip'
import { useLiveSearch } from '@/composables/useLiveSearch'
import PageSkeleton from '@/components/common/PageSkeleton.vue'

const PAGE_SIZE = 20

const tabs = [
  { id: 'all', label: '装备总览' },
  { id: 'man_common', label: '男共通' },
  { id: 'woman_common', label: '女共通' },
  { id: 'man_warrior', label: '男战士' },
  { id: 'woman_warrior', label: '女战士' },
  { id: 'man_ranger', label: '男游侠' },
  { id: 'woman_ranger', label: '女游侠' },
  { id: 'man_master', label: '男法师' },
  { id: 'woman_master', label: '女法师' },
  { id: 'man_swordsman', label: '男剑士' },
  { id: 'woman_swordsman', label: '女剑士' },
  { id: 'man_boxer', label: '男拳师' },
  { id: 'woman_boxer', label: '女拳师' }
]

const equipTypeOptions = tabs.map((t) => t.label)

const activeTab = ref('all')
const titleText = ref('装备总览')
const contentTip = ref('')
const equipName = ref('')
const equipTypeSearch = ref('装备总览')
const equipList = ref([])
const loading = ref(false)
const hasMore = ref(true)
const initialized = ref(false)

// 当前游标与请求序号：序号用于丢弃搜索/切页后的过期响应
let offset = 0
let requestSeq = 0
let autoFilling = false

const getEquipTypeFromTab = (tabId) => {
  if (tabId === 'all') return ''
  return tabs.find((t) => t.id === tabId)?.label || ''
}

const IMG_EXT_RE = /\.(png|jpe?g|bmp|gif)$/i
const rawImgUrl = (item) => '/static/img/equip/' + item.equip_type + '/' + item.equip_img
// 优先 webp（体积约为原图 1/3），加载失败时回退原图
const imgUrl = (item) => {
  const raw = rawImgUrl(item)
  return item.__noWebp ? raw : raw.replace(IMG_EXT_RE, '.webp')
}

const itemKey = (item) => item.equip_type + '|' + item.equip_img + '|' + item.equip_name

/* ===== 图片加载：滚动停稳 → 并发队列 → 同 URL 去重 → 退避重试 → 熔断 =====
   快速滚动时虚拟窗口每帧都会换一批卡片，若直接绑定 :src，一帧内几十张图同时发请求，
   形成请求风暴，易被服务端 CC 防护判定为攻击（返回 514）；而 514 不入缓存、失败又立刻
   换格式重试，会让请求量翻倍，最终形成「失败 → 重试 → 更多失败」的雪崩。
   这里用队列压平峰值，并在连续失败时主动熔断，切断正反馈。 */
const IMG_CONCURRENCY = 4        // 同时最多 4 个请求，避免打满同域连接槽
const IMG_MAX_ATTEMPT = 3        // 单张最多 3 次（首次 + 2 次退避重试）
const IMG_RETRY_DELAYS = [800, 2000]
const IMG_SETTLE_MS = 120        // 滚动停稳后才开始加载，滑动途中不浪费请求
const CB_FAIL_THRESHOLD = 6      // 连续失败 6 次触发熔断
const CB_COOLDOWN_MS = 20000     // 熔断冷却 20s，期间只显示占位
const IMG_BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'

const imgState = new Map()       // url -> 'ok' | 'fail'
const imgWaiters = new Map()     // url -> Set<item>，同一 URL 只发一次请求
const imgQueue = []
let imgRunning = 0
let imgFailStreak = 0
let imgCircuitUntil = 0
let imgSettleTimer = 0

const circuitOpen = () => Date.now() < imgCircuitUntil

const loadOne = (url) =>
  new Promise((resolve, reject) => {
    const el = new Image()
    el.decoding = 'async'
    el.onload = () => resolve(url)
    el.onerror = () => reject(new Error('img error'))
    el.src = url
  })

const settleImg = (url, status) => {
  imgState.set(url, status)
  const waiters = imgWaiters.get(url)
  imgWaiters.delete(url)
  if (!waiters) return
  for (const item of waiters) {
    if (status === 'ok') {
      item.__src = url
    } else {
      item.__src = ''
      item.__imgFail = true
    }
  }
}

const markImgFail = (item) => {
  item.__src = ''
  item.__imgFail = true
}

// 仅当偶发失败（未进入失败风暴）时才回退原图，避免整体故障时请求量翻倍
const tryPngFallback = async (url) => {
  const waiters = imgWaiters.get(url)
  if (!waiters || !waiters.size) return false
  const png = rawImgUrl(waiters.values().next().value)
  if (png === url) return false
  try {
    await loadOne(png)
    for (const item of waiters) {
      item.__noWebp = true
      item.__src = png
    }
    imgWaiters.delete(url)
    imgState.set(url, 'ok')
    return true
  } catch (e) {
    return false
  }
}

const runImgTask = async ({ url, attempt }) => {
  if (circuitOpen()) {
    settleImg(url, 'fail')
    return
  }
  try {
    await loadOne(url)
    imgFailStreak = 0
    settleImg(url, 'ok')
  } catch (e) {
    if (attempt + 1 >= IMG_MAX_ATTEMPT && imgFailStreak === 0 && /\.webp$/i.test(url)) {
      if (await tryPngFallback(url)) return
    }
    if (attempt + 1 < IMG_MAX_ATTEMPT && !circuitOpen()) {
      setTimeout(() => {
        imgQueue.push({ url, attempt: attempt + 1 })
        pumpImgQueue()
      }, IMG_RETRY_DELAYS[attempt] || 2000)
      return
    }
    imgFailStreak++
    if (imgFailStreak >= CB_FAIL_THRESHOLD) {
      // 熔断：清空队列、暂停所有图片请求，只保留占位，让失败停止扩散
      imgCircuitUntil = Date.now() + CB_COOLDOWN_MS
      imgQueue.length = 0
      for (const [key, list] of imgWaiters) {
        if (!imgState.has(key)) {
          imgState.set(key, 'fail')
          for (const item of list) markImgFail(item)
        }
      }
      imgWaiters.clear()
      console.warn('[equip] 图片连续失败，触发熔断，暂停加载 20s')
    }
    settleImg(url, 'fail')
  }
}

const pumpImgQueue = () => {
  while (imgRunning < IMG_CONCURRENCY && imgQueue.length) {
    if (circuitOpen()) {
      imgQueue.length = 0
      return
    }
    const task = imgQueue.shift()
    imgRunning++
    runImgTask(task).finally(() => {
      imgRunning--
      pumpImgQueue()
    })
  }
}

const enqueueImg = (item) => {
  if (!item || item.__src || item.__imgFail) return
  const url = imgUrl(item)
  const known = imgState.get(url)
  if (known) {
    if (known === 'ok') item.__src = url
    else markImgFail(item)
    return
  }
  if (circuitOpen()) {
    markImgFail(item)
    return
  }
  if (!imgWaiters.has(url)) {
    imgWaiters.set(url, new Set())
    imgQueue.push({ url, attempt: 0 })
    pumpImgQueue()
  }
  imgWaiters.get(url).add(item)
}

const loadVisibleImages = () => {
  for (const item of win.value.list) enqueueImg(item)
}

const scheduleImageLoad = () => {
  clearTimeout(imgSettleTimer)
  imgSettleTimer = setTimeout(loadVisibleImages, IMG_SETTLE_MS)
}

// ---------- 虚拟滚动（窗口滚动 + 网格占位撑高） ----------
const gridRef = ref(null)
const scrollY = ref(0)
const viewportH = ref(typeof window === 'undefined' ? 800 : window.innerHeight || 800)
const gridTop = ref(0)
const metrics = ref({ cols: 1, rowH: 0 })

const win = computed(() => {
  const list = equipList.value
  const cols = metrics.value.cols || 1
  const rowH = metrics.value.rowH || 0
  if (!list.length || !rowH) return { list, top: 0, bottom: 0 }
  const maxRow = Math.ceil(list.length / cols) - 1
  const rel = scrollY.value - gridTop.value
  let startRow = Math.floor(rel / rowH) - 3
  let endRow = Math.ceil((rel + viewportH.value) / rowH) + 3
  startRow = Math.max(0, Math.min(startRow, maxRow))
  endRow = Math.max(startRow, Math.min(endRow, maxRow))
  return {
    list: list.slice(startRow * cols, Math.min(list.length, (endRow + 1) * cols)),
    top: startRow * rowH,
    bottom: (maxRow - endRow) * rowH
  }
})

// 从实际渲染的网格读取列数与单行高度（卡片高度随列宽线性变化，只需测一次）
const measureGrid = async () => {
  await nextTick()
  const el = gridRef.value
  if (!el) return
  const card = el.querySelector('.equip_card')
  if (!card) return
  const cs = getComputedStyle(el)
  const cols = (cs.gridTemplateColumns || '').split(' ').filter(Boolean).length || 1
  const rowH = Math.round(card.offsetHeight + (parseFloat(cs.rowGap) || 0))
  if (!rowH) return
  metrics.value = { cols, rowH }
  gridTop.value = el.getBoundingClientRect().top + (window.scrollY || 0)
  scrollY.value = window.scrollY || 0
  viewportH.value = window.innerHeight || 800
  scheduleImageLoad()
}

const loadEquipTime = async () => {
  try {
    const res = await getEquipTime()
    const data = res.data
    if (Array.isArray(data) && data[0]?.process_time) {
      const t = data[0].process_time
      const text = t.substring(0, 4) + '年' + t.substring(5, 7) + '月' + t.substring(8, 10) + '日'
      contentTip.value = '防具图鉴（数据更新于：' + text + '）'
    }
  } catch (e) {
    /* ignore */
  }
}

const fetchPage = async ({ reset = false } = {}) => {
  if (loading.value) return
  if (!reset && !hasMore.value) return

  const seq = ++requestSeq
  const requestOffset = reset ? 0 : offset

  loading.value = true
  if (reset) {
    initialized.value = false
    hasMore.value = true
    equipList.value = []
  }

  try {
    const res = await getEquip({
      equip_name: equipName.value,
      equip_type: getEquipTypeFromTab(activeTab.value),
      number: PAGE_SIZE + 1,
      offset: requestOffset
    })
    if (seq !== requestSeq) return

    const rows = Array.isArray(res.data) ? res.data : []
    // 多取一条用于判断是否还有下一页
    const pageList = rows.slice(0, PAGE_SIZE)
    hasMore.value = rows.length > PAGE_SIZE
    offset = requestOffset + pageList.length

    if (reset) {
      equipList.value = pageList
    } else {
      const seen = new Set(equipList.value.map(itemKey))
      const appendList = pageList.filter((item) => {
        const key = itemKey(item)
        if (seen.has(key)) return false
        seen.add(key)
        return true
      })
      equipList.value = equipList.value.concat(appendList)
    }
  } catch (e) {
    if (seq !== requestSeq) return
    hasMore.value = false
    if (reset) equipList.value = []
  } finally {
    if (seq === requestSeq) {
      loading.value = false
      initialized.value = true
      measureGrid()
      if (reset) autoFillViewport()
    }
  }
}

const loadMore = () => fetchPage()

const reload = () => fetchPage({ reset: true })

// 首屏内容不足一屏时自动补几页，避免无法触发滚动加载
const autoFillViewport = async () => {
  if (autoFilling) return
  autoFilling = true
  try {
    await nextTick()
    let guard = 0
    while (!loading.value && hasMore.value && equipList.value.length && guard < 5) {
      if (document.documentElement.scrollHeight > window.innerHeight + 200) break
      guard++
      await fetchPage()
      await nextTick()
    }
  } finally {
    autoFilling = false
  }
}

const handleTabClick = (tab) => {
  activeTab.value = tab.id
  titleText.value = tab.label
  equipName.value = ''
  equipTypeSearch.value = tab.label
  window.scrollTo(0, 0)
  scrollY.value = 0
  reload()
}

const handleSearch = () => {
  const matched = tabs.find((t) => t.label === equipTypeSearch.value)
  if (matched) {
    activeTab.value = matched.id
    titleText.value = matched.label
  }
  window.scrollTo(0, 0)
  scrollY.value = 0
  reload()
}

// 输入即搜索：防抖 + 相同条件不重复请求
const liveSearch = useLiveSearch(handleSearch, {
  getKey: () => [equipName.value, equipTypeSearch.value]
})

const handleClear = () => {
  equipName.value = ''
  equipTypeSearch.value = '装备总览'
  activeTab.value = 'all'
  titleText.value = '装备总览'
  window.scrollTo(0, 0)
  scrollY.value = 0
  liveSearch.reset()
  reload()
}

let scrollTicking = false
const onScroll = () => {
  if (scrollTicking) return
  scrollTicking = true
  window.requestAnimationFrame(() => {
    scrollTicking = false
    scrollY.value = window.scrollY || document.documentElement.scrollTop || 0
    viewportH.value = window.innerHeight || document.documentElement.clientHeight
    // 滚动停稳后再加载可视区图片，滑动途中不产生图片请求
    scheduleImageLoad()
    if (loading.value || !hasMore.value || !equipList.value.length) return
    const scrollTop = scrollY.value
    const fullHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)
    if (scrollTop + viewportH.value >= fullHeight - 400) {
      fetchPage()
    }
  })
}

const onResize = () => {
  measureGrid()
}

onMounted(() => {
  loadEquipTime()
  reload()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  requestSeq++
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  clearTimeout(imgSettleTimer)
  imgQueue.length = 0
  imgWaiters.clear()
})
</script>

<style scoped lang="scss">
.content_div {
  padding-bottom: 40px;
}

.equip_grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 18px;
}

.equip_spacer {
  grid-column: 1 / -1;
}

.equip_card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid #f0e3e8;
  border-radius: 14px;
  box-shadow: 0 4px 14px rgba(251, 114, 153, 0.08);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.equip_card:hover {
  transform: translateY(-4px);
  border-color: #fdc0d1;
  box-shadow: 0 10px 24px rgba(251, 114, 153, 0.18);
}

.equip_card-img {
  padding: 10px 10px 0;
}

.equip_card-img :deep(.el-image) {
  display: block;
  width: 100%;
  aspect-ratio: 200 / 390;
  background: #faf7f8;
  border-radius: 10px;
  cursor: zoom-in;
}

.equip_card-img :deep(.el-image__inner) {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.equip_img_error {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 12px;
  color: #bbb;
  background: #faf7f8;
}

.equip_card-info {
  padding: 10px 12px 14px;
  text-align: center;
}

.equip_card-name {
  overflow: hidden;
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  color: #333;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.equip_card-type {
  display: inline-block;
  padding: 1px 10px;
  margin-top: 6px;
  font-size: 12px;
  color: #fb7299;
  background: #fff3f7;
  border-radius: 999px;
}

.equip_state {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  font-size: 14px;
  color: #888;
}

.equip_state-icon {
  font-size: 26px;
  color: #fb7299;
}

.equip_empty {
  padding: 30px 0;
}

.equip_footer {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 56px;
  margin-top: 10px;
  font-size: 13px;
  color: #999;
}

.equip_footer-loading {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 14px;
  color: #fb7299;
}

.equip_footer-end {
  display: flex;
  gap: 10px;
  align-items: center;
  color: #aaa;
}

.equip_footer-end::before,
.equip_footer-end::after {
  display: block;
  width: 46px;
  height: 1px;
  content: '';
  background: #eee1e6;
}

.equip_footer-more {
  padding: 6px 18px;
  color: #fb7299;
  cursor: pointer;
  background: #fff7fa;
  border: 1px dashed #fdc0d1;
  border-radius: 999px;
  transition: background 0.2s ease;
}

.equip_footer-more:hover {
  background: #ffe8ef;
}

@media (max-width: 768px) {
  .equip_grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 10px;
  }

  .equip_card-img {
    padding: 6px 6px 0;
  }

  .equip_card-info {
    padding: 8px 8px 10px;
  }

  .equip_card-name {
    font-size: 12px;
  }

  .equip_card-type {
    padding: 1px 8px;
    font-size: 11px;
  }
}
</style>
