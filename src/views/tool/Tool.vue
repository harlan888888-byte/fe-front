<template>
  <div id="tool_index_body_imp" class="tool_index_body">
    <div id="canvas-container"></div>
    <PageSkeleton v-if="pageLoading" :variant="isMobileView ? 'home-mb' : 'home-pc'" />
    <template v-else>
    <div class="main">
      <div class="home_content">
        <div class="important_part">
          <div class="headlines_left">
            <div class="headlines_top">
              <div class="headlines_logo">
                <img src="/static/img/tool/index/headlines_logo.png" alt="">
              </div>
              <div class="top_title">热点</div>
            </div>

            <div class="center_content">
              <div class="rotation_div" @mouseenter="pauseRotation" @mouseleave="resumeRotation">
                <div id="rotation" class="rotation_box">
                  <el-carousel
                    ref="carouselRef"
                    v-if="!isMobileView && rotationList.length"
                    class="index-carousel"
                    height="280px"
                    :interval="0"
                    arrow="hover"
                    trigger="click"
                    @change="onRotationChange"
                  >
                    <el-carousel-item v-for="(item, idx) in rotationList" :key="idx">
                      <img
                        :src="rotSrc(item.img)"
                        :srcset="rotSrcset(item.img)"
                        sizes="500px"
                        :alt="item.desc"
                        decoding="async"
                        @click="openRotation(item)"
                        @error="handleRotationImgError($event, item)"
                      >
                    </el-carousel-item>
                  </el-carousel>
                  <div v-else-if="!isMobileView" class="rotation_empty">暂无轮播图</div>
                </div>
              </div>
            </div>

            <div class="desc title_main_text" @click="openRotation(currentRotation)" @mouseenter="pauseRotation" @mouseleave="resumeRotation">{{ currentRotation.desc }}</div>
            <div class="desc_text_a title_tip_text" @click="openRotation(currentRotation)" @mouseenter="pauseRotation" @mouseleave="resumeRotation">{{ currentRotation.desc_text_a }}</div>

            <div class="visitor">
              <div class="visitor_item">
                <span>小镇今日访客量：<span class="visitor_number">{{ visitorCount }}</span></span>
              </div>
              <div class="years_visitor_item">
                <span>全年({{ year }})访客量：<span class="visitor_number">{{ yearVisitorCount }}</span></span>
              </div>
              <div class="phrase_item">
                <div class="phrase">{{ phrase }}</div>
                <div class="song" v-if="song">
                  <span>今日推荐歌曲：<span class="song_name">{{ song }}</span></span>
                </div>
              </div>
            </div>
          </div>

          <div class="headswiper_right">
            <div class="headswiper_top">
              <div class="headswiper_logo">
                <img src="/static/img/tool/index/headswiper.png" alt="">
              </div>
              <div class="top_title">栏目</div>
            </div>
            <div class="headswiper_content">
              <div v-for="(col, idx) in columnList" :key="idx" class="headswiper_item">
                <a
                  :href="col.column_href"
                  class="headswiper_item_head title_main_text"
                  target="_blank"
                  :title="col.column_title"
                >{{ col.column_title }}</a>
                <a
                  :href="col.column_href"
                  class="headswiper_item_foot title_tip_text"
                  target="_blank"
                >{{ col.column_tip }}</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="home">
        <div class="info_section">
          <div class="section_title">Recommend</div>
          <div class="filter_item">
            <div class="filter_title">栏目：</div>
            <ul class="filter_list">
              <li class="filter_child" :class="{ active: activeTab === 'new' }" @click="activeTab = 'new'">
                <img src="/static/img/tool/index/new_filter.svg" alt="">
                <div class="filter_text">热门</div>
              </li>
              <li class="filter_child" :class="{ active: activeTab === 'nvg' }" @click="activeTab = 'nvg'">
                <img src="/static/img/tool/index/navigation_filter.svg" alt="">
                <div class="filter_text">站内导航</div>
              </li>
            </ul>
          </div>

          <div class="center_body">
            <!-- 最新消息 -->
            <div class="info_content center_child" v-show="activeTab === 'new'">
              <a
                v-for="(h, i) in pcHotList"
                :key="h.hot_id || i"
                class="info_content_child"
                :class="i === 0 ? 'first' : 'other'"
                :href="'/' + h.hot_href"
                target="_blank"
              >
                <div
                  v-if="i === 0"
                  class="child_body"
                  :style="hotImageStyle(h.hot_img)"
                >
                  <div class="top_right"><div class="top_right_text">热门</div></div>
                  <div class="introduce">
                    <div class="introduce_text">{{ h.hot_brief || h.hot_title }}</div>
                  </div>
                  <div class="bottom"><div class="bottom_text">查看详情</div></div>
                </div>
                <div v-else class="child_body">
                  <div class="top_right">
                    <div class="top_img_div" :style="hotImageStyle(h.hot_img)"></div>
                    <div class="top_right_text">热门</div>
                  </div>
                  <div class="introduce">
                    <div class="introduce_text">{{ h.hot_brief || h.hot_title }}</div>
                  </div>
                  <div class="bottom"><div class="bottom_text">查看详情</div></div>
                </div>
              </a>
              <div v-if="!pcHotList.length" class="pc_hot_empty">暂无热门内容</div>
            </div>

            <!-- 站内导航 -->
            <div class="navigation_content center_child" v-show="activeTab === 'nvg'">
              <div class="nvg_box">
                <div class="nvg_tab">
                  <div
                    v-for="(tab, idx) in navTabs"
                    :key="idx"
                    class="nvg_tab_child"
                    :class="{ active: activeNavTab === idx }"
                    @click="switchNavTab(idx)"
                  >{{ tab }}</div>
                </div>
                <div class="nvg_item">
                  <div class="nvg_list">
                    <a
                      v-for="item in navList"
                      :key="item.number"
                      :href="item.web_href"
                      class="nvg_child"
                      target="_blank"
                    >
                      <div v-if="showHot(item)" class="hot_img">
                        <img src="/static/img/common/hot.svg" alt="">
                      </div>
                      <span class="nvg_icon">
                        <el-icon><component :is="resolveNavIcon(item.icon, item.web_href)" /></el-icon>
                      </span>
                      <div class="nvg_name">{{ item.web_name }}</div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 移动端 -->
    <div class="mb_main">
      <div class="mb_body">
        <div class="mb_tab">
          <ul>
            <li class="mb_li" :class="{ active: mbTabIndex === 0 }" @click="setMbTab(0, true)">推荐</li>
            <li class="mb_li" :class="{ active: mbTabIndex === 1 }" @click="setMbTab(1, true)">热门</li>
            <li class="mb_li" :class="{ active: mbTabIndex === 2 }" @click="setMbTab(2, true)">导航</li>
            <div
              class="mb_tab_indicator"
              :style="{ left: `calc(${mbTabIndex} * 78px + (78px - 2.4rem) / 2)` }"
            ></div>
          </ul>
          <ThemeToggle class="mb_theme_toggle" />
        </div>

        <div
          class="mb_swipe_container"
          @touchstart="onSwipeStart"
          @touchmove="onSwipeMove"
          @touchend="onSwipeEnd"
        >
          <div
            class="mb_swipe_track"
            :class="{ sliding: !isSwiping && !noTransition }"
            :style="{ transform: `translateX(${-mbTabIndex * 100 + swipeOffset}%)` }"
          >
            <div class="mb_swipe_panel">
              <div class="mb_recommend_box mb_box">
                <div class="mb_rotation_div" v-if="isMobileView && rotationList.length" @click="onMbRotationAreaClick">
                  <van-swipe
                    class="mb-rotation-swipe"
                    :autoplay="rotationList.length > 1 ? 4000 : 0"
                    :show-indicators="rotationList.length > 1"
                    :touchable="rotationList.length > 1"
                    :loop="rotationList.length >= 3"
                    @change="onMbRotationChange"
                  >
                    <van-swipe-item v-for="(item, idx) in rotationList" :key="idx" @click="openRotation(item)">
                      <img :src="rotSrc(item.img)" :srcset="rotSrcset(item.img)" sizes="100vw" :alt="item.desc" decoding="async" @error="handleRotationImgError($event, item)">
                      <div class="swiper_text_nav">
                        <div class="swiper_text">{{ item.desc }}</div>
                      </div>
                    </van-swipe-item>
                  </van-swipe>
                </div>
                <div class="mb_daily">
                  <div class="visitor">
                    <div class="visitor_item">
                      <div class="visitor_logo"><el-icon size="1em" color="#f499c0"><View /></el-icon></div>
                      <span>小镇今日访客量：{{ visitorCount }}</span>
                    </div>
                    <div class="phrase_item">
                      <div class="phrase_nav">
                        <div class="phrase_logo"><el-icon size="1em" color="#f499c0"><ChatDotRound /></el-icon></div>
                        <div class="phrase">{{ phrase }}</div>
                      </div>
                      <div class="song_nav" v-if="song">
                        <div class="song_logo"><el-icon size="1em" color="#f499c0"><Headset /></el-icon></div>
                        <div class="song"><span>今日推荐歌曲：{{ song }}</span></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="mb_center">
                  <div class="mb_column_nav">
                    <div class="mb_col_top">
                      <div class="col_img"><el-icon><Grid /></el-icon></div>
                      <div class="col_title">栏目</div>
                    </div>
                    <div class="mb_col_body">
                      <div v-for="(col, idx) in columnList" :key="idx" class="mb_col_item">
                        <a class="mb_col_main_text" :href="col.column_href" target="_blank">{{ col.column_title }}</a>
                        <a class="mb_col_tip_text" :href="col.column_href" target="_blank">{{ col.column_tip }}</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="mb_swipe_panel">
              <div class="mb_hot_box mb_box">
                <!-- 加载中：只显示 spinner -->
                <div v-if="mbTabLoading.hot" class="mb_tab_loading">
                  <div class="mb_spinner"></div>
                  <div class="mb_loading_text">加载中...</div>
                </div>
                <template v-else>
                  <!-- 空状态 -->
                  <div v-if="!hotList.length && mbTabLoaded.hot" class="mb_empty_state">
                    暂无热门内容
                  </div>
                  <!-- 正常内容 -->
                  <div v-else class="mbh_body">
                    <div class="hot_box">
                      <ul class="hot_box_list">
                        <li v-for="(h, i) in hotList" :key="i">
                          <a :href="'/' + h.hot_href" target="_blank">
                            <div class="hot_title">{{ h.hot_title }}</div>
                            <div class="hot_img">
                              <img :src="'/static/img/tool/hot/' + h.hot_img" alt="">
                            </div>
                            <div class="hot_brief"><span>{{ h.hot_brief }}</span></div>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </template>
              </div>
            </div>

            <div class="mb_swipe_panel">
              <div class="mb_navigation_box mb_box">
                <!-- 加载中：只显示 spinner -->
                <div v-if="mbTabLoading.navigation" class="mb_tab_loading">
                  <div class="mb_spinner"></div>
                  <div class="mb_loading_text">加载中...</div>
                </div>
                <!-- 正常内容 -->
                <div v-else class="mbn_body">
                  <div class="navigation_box">
                    <div v-for="tab in navTabs" :key="tab" class="nvg_nav">
                      <div class="nvg_title">{{ tab }}</div>
                      <div class="mb_nvg_list">
                        <a
                          v-for="item in (navigationMap[tab] || [])"
                          :key="item.number"
                          :href="item.web_href"
                          class="nvg_item"
                          target="_blank"
                        >
                          <span v-if="showHot(item)" class="mb_hot_logo">
                            <img src="/static/img/common/hot.svg" alt="">
                          </span>
                          <span class="mb_nav_icon">
                            <el-icon><component :is="resolveNavIcon(item.icon, item.web_href)" /></el-icon>
                          </span>
                          <span class="mb_hot_text">{{ item.web_name }}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="foot_nav">
      <div class="bottom_tip">已经到底啦 > - <<br>校长正马不停蹄地开发新功能...</div>
    </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed, nextTick } from 'vue'
import { View, ChatDotRound, Headset, Grid } from '@element-plus/icons-vue'
import { getRotation, getColumn, getHot } from '@/api/tool'
import { getVisitorCount, getYearVisitorCount, getPhrase, getNavigation } from '@/api/common'
import { getTodayStr } from '@/utils/legacy'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
import PageSkeleton from '@/components/common/PageSkeleton.vue'
import { resolveNavIcon } from '@/config/navIcons'

// 首屏骨架屏：移动端与 PC 端两套结构，按视口宽度切换
// 同步初始化，避免移动端先挂载 PC 轮播再切换导致重复下载图片
const isMobileView = ref(window.matchMedia('(max-width: 800px)').matches)
const pageLoading = ref(true)
let mobileMq = null
const onMobileMq = (e) => {
  isMobileView.value = e.matches
}

const rotationList = ref([])
const rotationIndex = ref(0)
const carouselRef = ref(null)
let rotationTimer = null
const ROTATION_INTERVAL = 5000

// 用户手动点击指示器/箭头 → el-carousel 原生处理视觉切换，这里只同步索引给描述文字
const onRotationChange = (idx) => {
  rotationIndex.value = idx
}

const startRotationTimer = () => {
  stopRotationTimer()
  if (rotationList.value.length <= 1) return
  rotationTimer = setInterval(() => {
    const len = rotationList.value.length
    if (!len || !carouselRef.value) return
    const nextIdx = (rotationIndex.value + 1) % len
    rotationIndex.value = nextIdx
    carouselRef.value.setActiveItem(nextIdx)
  }, ROTATION_INTERVAL)
}

const stopRotationTimer = () => {
  if (rotationTimer) {
    clearInterval(rotationTimer)
    rotationTimer = null
  }
}

const pauseRotation = () => {
  stopRotationTimer()
}

const resumeRotation = () => {
  startRotationTimer()
}

const columnList = ref([])
const hotList = ref([])
// PC 端最新消息与移动端热门共用同一批数据（最多展示 3 条）
const pcHotList = computed(() => hotList.value.slice(0, 3))
const hotImageStyle = (img) =>
  img ? { backgroundImage: `url(/static/img/tool/hot/${img})` } : {}
const visitorCount = ref(0)
const yearVisitorCount = ref(0)
const year = ref(new Date().getFullYear())
const phrase = ref('')
const song = ref('')
const activeTab = ref('new')
const activeNavTab = ref(0)
const mbTab = ref('recommend')
const mbTabOrder = ['recommend', 'hot', 'navigation']
const mbTabIndex = ref(0)
const swipeOffset = ref(0)
const isSwiping = ref(false)
const noTransition = ref(false)
const swipeStartX = ref(0)
const swipeStartY = ref(0)
const swipeStartTime = ref(0)
const swipeContainerWidth = ref(0)

// 懒加载状态：每个 tab 独立
const mbTabLoading = ref({ hot: false, navigation: false })
const mbTabLoaded = ref({ hot: false, navigation: false })

const setMbTab = (idx, isClick = false) => {
  if (isClick) {
    noTransition.value = true
    requestAnimationFrame(() => {
      requestAnimationFrame(() => { noTransition.value = false })
    })
  }
  mbTabIndex.value = idx
  mbTab.value = mbTabOrder[idx]
  swipeOffset.value = 0
  // 懒加载：热门 tab 和导航 tab
  if (idx === 1 && !mbTabLoaded.value.hot) {
    mbTabLoading.value.hot = true
    loadHot().then(() => {
      mbTabLoaded.value.hot = true
    }).finally(() => {
      mbTabLoading.value.hot = false
    })
  }
  if (idx === 2 && !mbTabLoaded.value.navigation) {
    mbTabLoading.value.navigation = true
    loadAllNav().then(() => {
      mbTabLoaded.value.navigation = true
    }).finally(() => {
      mbTabLoading.value.navigation = false
    })
  }
}

const onSwipeStart = (e) => {
  // 如果触摸发生在轮播图内，跳过 tab 滑动，交给 van-swipe 自己处理
  if (e.target.closest('.mb-rotation-swipe')) {
    isSwiping.value = false
    return
  }
  const t = e.touches[0]
  swipeStartX.value = t.clientX
  swipeStartY.value = t.clientY
  swipeStartTime.value = Date.now()
  swipeContainerWidth.value = e.currentTarget.offsetWidth
  isSwiping.value = true
}

const onSwipeMove = (e) => {
  if (!isSwiping.value) return
  const t = e.touches[0]
  const dx = t.clientX - swipeStartX.value
  const dy = t.clientY - swipeStartY.value
  // 只在横向位移明显大于纵向时才接管，否则交给页面纵向滚动
  if (Math.abs(dx) > Math.abs(dy) * 1.5) {
    if (e.cancelable) e.preventDefault()
    const percent = (dx / swipeContainerWidth.value) * 100
    // 边界阻尼
    let offset = percent
    if ((mbTabIndex.value === 0 && offset > 0) || (mbTabIndex.value === mbTabOrder.length - 1 && offset < 0)) {
      offset = offset * 0.3
    }
    swipeOffset.value = offset
  }
}

const onSwipeEnd = (e) => {
  if (!isSwiping.value) return
  isSwiping.value = false
  const t = e.changedTouches[0]
  const dx = t.clientX - swipeStartX.value
  const dy = t.clientY - swipeStartY.value
  const dt = Date.now() - swipeStartTime.value
  const threshold = swipeContainerWidth.value * 0.2
  if (Math.abs(dx) > Math.abs(dy) * 1.5) {
    if ((dx < -threshold || (dx < -30 && dt < 300)) && mbTabIndex.value < mbTabOrder.length - 1) {
      setMbTab(mbTabIndex.value + 1)
    } else if ((dx > threshold || (dx > 30 && dt < 300)) && mbTabIndex.value > 0) {
      setMbTab(mbTabIndex.value - 1)
    } else {
      swipeOffset.value = 0
    }
  } else {
    swipeOffset.value = 0
  }
}
const navList = ref([])
const navigationMap = ref({})

const navTabs = ['常用功能区', 'FE专题区', '技能模拟器区']

const currentRotation = computed(() => rotationList.value[rotationIndex.value] || {})

const mbRotationIndex = ref(0)
const onMbRotationChange = (index) => {
  // 移动端 van-swipe 自己管理索引，不影响 PC 端
  mbRotationIndex.value = index
}

// 点击指示器等非轮播项区域时，按当前轮播项跳转
const onMbRotationAreaClick = (e) => {
  if (e.target.closest('.van-swipe-item')) return
  openRotation(rotationList.value[mbRotationIndex.value])
}

const openRotation = (item) => {
  if (item && item.href) {
    window.open('/' + item.href)
  }
}

// 图片加载失败（数据库记录的文件缺失）时移除该轮播项，避免出现破图
const handleRotationError = (item) => {
  rotationList.value = rotationList.value.filter((it) => it !== item)
  if (rotationIndex.value >= rotationList.value.length) {
    rotationIndex.value = 0
  }
}

// 轮播图响应式：480/960/1440 三档 webp，浏览器按视口与 DPR 选择；缺变体时回退原图
const ROT_WIDTHS = [480, 960, 1440]
const rotVariant = (img, w) => '/static/img/rotation/' + img.replace(/\.(png|jpe?g|webp)$/i, '-' + w + '.webp')
const rotSrc = (img) => rotVariant(img, 960)
const rotSrcset = (img) => ROT_WIDTHS.map((w) => rotVariant(img, w) + ' ' + w + 'w').join(', ')
const handleRotationImgError = (e, item) => {
  const t = e.target
  if (t.dataset.fallback) {
    handleRotationError(item)
    return
  }
  // 变体缺失（如后台新上传的图还没生成）时退回原图
  t.dataset.fallback = '1'
  t.removeAttribute('srcset')
  t.src = '/static/img/rotation/' + item.img
}

// if_top === 1000 为置顶项，不显示热门标记（接口可能返回数字或字符串）
const showHot = (item) => {
  const v = Number(item.if_top)
  return !Number.isNaN(v) && v > 0 && v !== 1000
}

const loadRotation = async () => {
  try {
    const res = await getRotation('tool')
    if (Array.isArray(res.data)) {
      rotationList.value = res.data
      rotationIndex.value = 0
      await nextTick()
      startRotationTimer()
    }
  } catch (e) { /* ignore */ }
}

// 站内链接去掉 .html 走路由；迁移到 fe 根目录的独立子项目保留后缀
const LEGACY_STATIC_PREFIX = /^(toolroom|mc|l4d2|ch|ny)\//
const stripHtmlSuffix = (url) => {
  if (typeof url !== 'string') return url
  if (LEGACY_STATIC_PREFIX.test(url)) return url
  return url.replace(/\.html$/i, '')
}

const loadColumn = async () => {
  try {
    const res = await getColumn()
    if (Array.isArray(res.data)) {
      columnList.value = res.data.map((item) => ({
        ...item,
        column_href: stripHtmlSuffix(item.column_href)
      }))
    }
  } catch (e) { /* ignore */ }
}

const loadHot = async () => {
  try {
    const res = await getHot()
    if (Array.isArray(res.data)) {
      hotList.value = res.data.map((item) => ({
        ...item,
        hot_href: stripHtmlSuffix(item.hot_href)
      }))
    }
  } catch (e) { /* ignore */ }
}

const loadVisitor = async () => {
  try {
    const res = await getVisitorCount(getTodayStr())
    visitorCount.value = Number(res.data) || 0
  } catch (e) { /* ignore */ }
}

const loadYearVisitor = async () => {
  try {
    const res = await getYearVisitorCount()
    if (res.data && typeof res.data === 'object') {
      yearVisitorCount.value = Number(res.data.data) || 0
      year.value = res.data.year || new Date().getFullYear()
    }
  } catch (e) { /* ignore */ }
}

const loadPhrase = async () => {
  try {
    const res = await getPhrase()
    // 接口返回 [{ phrase, song }]
    const item = Array.isArray(res.data) ? res.data[0] : res.data
    if (item && item !== 'false') {
      phrase.value = item.phrase || ''
      song.value = item.song || ''
    }
  } catch (e) { /* ignore */ }
}

// 站内导航：按 tab 懒加载并缓存，避免首页一次发出多次相同请求
const navInflight = {}
const fetchNav = async (tab) => {
  if (navigationMap.value[tab] !== undefined) {
    return navigationMap.value[tab]
  }
  if (navInflight[tab]) return navInflight[tab]
  navInflight[tab] = (async () => {
    try {
      const res = await getNavigation(tab)
      const list = Array.isArray(res.data) ? res.data : []
      navigationMap.value[tab] = list
      return list
    } catch (e) {
      navigationMap.value[tab] = []
      return []
    } finally {
      delete navInflight[tab]
    }
  })()
  return navInflight[tab]
}

const loadNav = async (tab) => {
  const list = await fetchNav(tab)
  navList.value = list
}

const loadAllNav = async () => {
  await Promise.all(navTabs.map((tab) => fetchNav(tab)))
}

const switchNavTab = (idx) => {
  activeNavTab.value = idx
  loadNav(navTabs[idx])
}

// ============ 樱花飘落（PC 首页背景特效，还原旧版 cherry_blossom） ============
let sakuraRAF = 0
let sakuraCleanup = null

const initSakura = () => {
  const container = document.getElementById('canvas-container')
  if (!container || window.innerWidth <= 800) return
  if (sakuraCleanup) { sakuraCleanup(); sakuraCleanup = null }

  const canvas = document.createElement('canvas')
  container.appendChild(canvas)
  const ctx = canvas.getContext('2d')

  let W = 0
  let H = 0
  const resize = () => {
    W = canvas.width = window.innerWidth
    H = canvas.height = window.innerHeight
  }
  resize()
  window.addEventListener('resize', resize)

  const rand = (a, b) => a + Math.random() * (b - a)
  const COUNT = 35
  const petals = Array.from({ length: COUNT }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    size: rand(5, 9),
    speedY: rand(0.04, 0.1),
    speedX: rand(-0.05, 0.08),
    rot: rand(0, Math.PI * 2),
    rotSpeed: rand(-0.002, 0.002),
    swing: rand(0, Math.PI * 2),
    swingSpeed: rand(0.0008, 0.002),
    alpha: rand(0.45, 0.95)
  }))

  const drawPetal = (p) => {
    const r = p.size
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.globalAlpha = p.alpha
    ctx.fillStyle = '#ffd3e2'
    for (let i = 0; i < 5; i++) {
      ctx.save()
      ctx.rotate((i * Math.PI * 2) / 5)
      ctx.beginPath()
      ctx.ellipse(0, -r * 0.62, r * 0.42, r * 0.62, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }
    ctx.beginPath()
    ctx.fillStyle = '#ff9fc4'
    ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // 夜间模式：把樱花换成雪花
  const isNightMode = () => document.documentElement.getAttribute('data-theme') === 'dark'

  // 雪花：六角星形
  const drawFlake = (p) => {
    const r = p.size
    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate(p.rot)
    ctx.globalAlpha = p.alpha
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 1
    ctx.lineCap = 'round'
    for (let i = 0; i < 6; i++) {
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.lineTo(0, -r)
      ctx.moveTo(0, -r * 0.62)
      ctx.lineTo(r * 0.24, -r * 0.8)
      ctx.moveTo(0, -r * 0.62)
      ctx.lineTo(-r * 0.24, -r * 0.8)
      ctx.stroke()
      ctx.rotate(Math.PI / 3)
    }
    ctx.restore()
  }

  const loop = () => {
    ctx.clearRect(0, 0, W, H)
    const night = isNightMode()
    for (const p of petals) {
      p.y += p.speedY * (night ? 1.8 : 1)
      p.swing += p.swingSpeed
      p.x += p.speedX + Math.sin(p.swing) * 0.2
      p.rot += p.rotSpeed
      if (p.y - p.size > H) {
        p.y = -p.size * 2
        p.x = Math.random() * W
      }
      if (p.x + p.size < 0) p.x = W + p.size
      if (p.x - p.size > W) p.x = -p.size
      if (night) drawFlake(p)
      else drawPetal(p)
    }
    sakuraRAF = requestAnimationFrame(loop)
  }
  loop()

  sakuraCleanup = () => {
    cancelAnimationFrame(sakuraRAF)
    window.removeEventListener('resize', resize)
    container.innerHTML = ''
  }
}

// 樱花特效开关：与右侧菜单栏按钮共享（localStorage 记忆，自定义事件通知）
const sakuraEnabled = () => localStorage.getItem('sakura_enabled') !== '0'
const onSakuraToggle = (e) => {
  if (e.detail) {
    initSakura()
  } else if (sakuraCleanup) {
    sakuraCleanup()
    sakuraCleanup = null
  }
}

onMounted(() => {
  // 首页移动端锁住整页滚动：只允许 tab 面板内部滚动，避免外层出现滚动条、
  // tab 栏被整体滑走（PC 端靠媒体查询不生效）
  document.documentElement.classList.add('home_scroll_lock')
  if (sakuraEnabled()) initSakura()
  window.addEventListener('sakura-toggle', onSakuraToggle)
  // 推荐 tab 必需数据（首页一进来就显示）
  mobileMq = window.matchMedia('(max-width: 800px)')
  isMobileView.value = mobileMq.matches
  mobileMq.addEventListener('change', onMobileMq)
  Promise.all([
    loadRotation(),
    loadColumn(),
    loadVisitor(),
    loadYearVisitor(),
    loadPhrase(),
    // PC 端站内导航：首屏直接加载第一个分类（其余分类切换时按需加载）
    loadNav(navTabs[0]),
    // PC 最新消息首屏展示，与移动端热门共用 hot 数据
    loadHot()
  ]).catch(() => {
    // 单个数据源失败不影响其余模块展示
  }).finally(() => {
    pageLoading.value = false
  })
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('home_scroll_lock')
  stopRotationTimer()
  window.removeEventListener('sakura-toggle', onSakuraToggle)
  if (mobileMq) mobileMq.removeEventListener('change', onMobileMq)
  if (sakuraCleanup) sakuraCleanup()
})
</script>

<style scoped lang="scss">
/* 首页根容器：浅灰底 + 顶部樱花背景图（替代原 z-index:-1 的 .top_img，避免被遮挡） */
#tool_index_body_imp {
  /* 背景色取自横幅图片底部同色（#FBE6E5），图片下方无缝延续，不会出现白块 */
  background-color: #FBE6E5;
  /* 按视口宽度切换背景图档位：移动端 750 / 常见桌面 1440 / 2K 屏 1920 */
  background-image: url(/static/img/tool/index/default_index-1440.webp);

  @media (max-width: 768px) {
    background-image: url(/static/img/tool/index/default_index-750.webp);
  }

  @media (min-width: 1921px) {
    background-image: url(/static/img/tool/index/default_index-1920.webp);
  }
  background-repeat: no-repeat;
  background-position: top center;
  background-size: 100% auto;
  background-attachment: fixed;
  min-height: 100vh;
}

/* rotation.css */
.center_content {
  width: 500px;
  height: 280px;
  margin-bottom: 10px;
}

.rotation_div {
  text-align: center;
  border-radius: 10px;
  position: relative;
  float: left;
  overflow: hidden;
  width: 500px;
}

.layui-carousel-ind li {
  width: 15px;
  height: 15px;
  margin: 0 8px;
}

#rotation img {
  width: 500px;
  height: 280px;
}

/* tool.css - 页面特有样式 */
.top_img {
  position: fixed;
  width: 100%;
  top: 60px;
  z-index: -1;
}

.top_img img {
  width: 100%;
}

.caret {
  border-bottom-color: #fff;
  display: inline-block;
  width: 0;
  height: 0;
  vertical-align: top;
  border-top: 4px solid #000;
  border-right: 4px solid transparent;
  border-left: 4px solid transparent;
  content: "";
  margin-top: 27px;
  margin-left: 5px;
}

.main {
  display: flex;
  padding: 8px 12px 0 12px;
  margin: 0 auto;
  margin-top: 60px;
  width: 100%;
  padding: 10px 0px;
  justify-content: center !important;
  flex-direction: column;
}

.home_content {
  margin: auto;
  width: 1380px;
}

.important_part {
  display: flex;
  justify-content: center;
}

.headlines_top {
  margin-bottom: 16px;
  height: 24px;
}

.top_title {
  font-size: 18px;
  font-weight: 700;
  color: #222226;
  float: left;
}

.headlines_logo {
  float: left;
  width: 24px;
  height: 24px;
}

.headlines_logo img {
  width: 24px;
  height: 24px;
}

.center_content img {
  width: 500px;
  height: 280px;
  border-radius: 2px;
  cursor: pointer;
}

.rotation_div {
  text-align: center;
  border-radius: 10px;
  position: relative;
  float: left;
  overflow: hidden;
  width: 500px;
}

.desc {
  margin-top: 8px;
  font-size: 17px;
  font-weight: 700;
  color: #222226;
  cursor: pointer;
}

.desc:hover {
  text-decoration: underline;
}

.desc_text_a {
  margin-top: 8px;
  -webkit-line-clamp: 3;
  font-size: 14px;
  color: #999;
  cursor: pointer;
}

.headswiper_right {
  width: 550px;
  margin-left: 105px;
}

.headswiper_top {
  margin-bottom: 16px;
  height: 24px;
}

.headswiper_logo {
  float: left;
  width: 24px;
}

.headswiper_logo img {
  width: 24px;
}

.headswiper_content {
  width: 100%;
  margin-left: 0;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 20px;
  padding: 18px 24px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.22);
  border: 1px solid rgba(255, 255, 255, 0.35);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.headswiper_item {
  min-width: 0;
}

.headswiper_item_head {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  font-weight: bolder;
}

.headswiper_item_head:hover {
  text-decoration: underline;
}

.headswiper_item_foot {
  margin-top: 4px;
  font-size: 14px;
  color: #999;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  word-break: break-all;
  cursor: pointer;
}

.title_tip_text {
  color: #7c7c7c;
}

.foot {
  height: 300px;
}

.home {
  height: 800px;
  background-color: #9785ff;
  color: white;
  margin-top: 50px;
  background-image: url(/static/img/feztheme/32-1440.webp);

  @media (max-width: 768px) {
    background-image: url(/static/img/feztheme/32-750.webp);
  }

  @media (min-width: 1921px) {
    background-image: url(/static/img/feztheme/32-1920.webp);
  }

  background-size: over;
  background-position: center center;
  background-size: 100% 100%;
  background-repeat: no-repeat;
}

.info_section {
  width: 1100px;
  margin: 0 auto;
}

.section_title {
  font-size: 46px;
  margin-top: 60px;
  font-weight: 700;
}

.filter_item {
  display: flex;
  margin-top: 40px;
  align-items: center;
}

.filter_title {
  font-size: 26px;
  color: #ffffff;
  font-weight: bolder;
}

.filter_list {
  display: flex;
}

.filter_child {
  display: flex;
  padding: 10px 30px;
  margin: 0 8px;
  border-radius: 5px;
  background-color: #f3f3f3;
  color: #000000;
  cursor: pointer;
  font-family: cursive;
  font-weight: bolder;
  font-size: 22px;
}

.filter_child:hover {
  filter: brightness(1.1);
  transition: all 0.3s;
}

.filter_child img {
  width: 25px;
  height: 25px;
  margin-right: 5px;
}

.filter_child.active {
  background: #fedbda;
}

.filter_child.active:hover {
  filter: brightness(1);
}

.filter_child div {
  display: inline-block;
}

.info_content {
  display: flex;
  margin-top: 40px;
}

.info_content_child {
  position: relative;
  padding: 0 15px;
  width: 25%;
  overflow: hidden;
}

.pc_hot_empty {
  width: 100%;
  padding: 60px 0;
  text-align: center;
  color: #999;
  font-size: 15px;
}

.child_body {
  position: relative;
  width: 100%;
  height: 100%;
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: #fff;
}

.info_content_child.first .child_body {
  border-bottom-right-radius: 215px;
}

.info_content_child.first .top_right {
  height: auto !important;
}

.info_content_child.first {
  overflow: hidden;
  max-width: 50% !important;
  width: 500px;
  height: 490px;
}

.info_content_child.first .child_body .top_right {
  position: relative !important;
}

.info_content_child.first img {
  width: 500px;
  height: 490px;
}

.info_content_child:hover {
  color: #fff;
}

.top_right {
  position: relative;
}

.top_right_text {
  position: absolute;
  right: 22px;
  top: 22px;
  background: #fedbda;
  color: #000;
  padding: 5px 15px;
  border-radius: 15px;
}

.info_content_child.first .introduce {
  position: relative;
}

.info_content_child.first .introduce_text {
  position: absolute;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  line-height: 28px;
  left: 25px;
  top: -20px;
  color: #fff !important;
}

.info_content_child.first .bottom {
  position: relative;
}

.info_content_child.first .bottom_text {
  font-size: 17px;
  position: absolute;
  bottom: 25px;
  left: 25px;
  font-weight: bold;
  color: #fedbda;
  letter-spacing: 1px;
}

.body_top,
.introduce,
.bottom {
  position: relative;
}

.bottom_text {
  font-size: 17px;
  position: absolute;
  bottom: 25px;
  left: 25px;
  font-weight: bold;
  color: #fedbda;
  letter-spacing: 1px;
}

.top_img_div {
  position: absolute;
  width: 100%;
  height: 100%;
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
}

.info_content_child .child_body {
  transition: transform .28s;
}

.info_content_child .child_body:hover {
  transform: scale(1.05);
}

.child_body .top_right {
  height: 100%;
  width: 100%;
  position: absolute;
}

.info_content_child.other .child_body .introduce {
  position: absolute;
  top: 40%;
  padding: 10px;
  background: #05050566;
  letter-spacing: 4px;
}

.info_content_child.other .child_body .bottom {
  position: absolute;
  bottom: 10px;
  width: 100%;
}

.visitor_item {
  margin-top: 30px;
  font-size: 30px;
  font-family: cursive;
  font-weight: bolder;
}

.visitor_item span {
  position: relative;
  left: 0.2rem;
}

.years_visitor_item {
  margin-top: 5px;
  font-size: 25px;
  font-family: cursive;
  font-weight: bolder;
}

.years_visitor_item span {
  position: relative;
  left: 0.2rem;
}

.phrase_item {
  font-family: cursive;
  font-size: 24px;
  font-weight: bold;
  margin-top: 30px;
  max-width: 500px;
}

.visitor_number {
  font-family: auto;
  display: inline-block;
  font-family: "Audiowide", "Noto Sans SC", "Microsoft YaHei UI", sans-serif;
}

.years_visitor_item .visitor_number {
  font-family: cursive;
  display: inline-block;
  font-family: "Audiowide", "Noto Sans SC", "Microsoft YaHei UI", sans-serif;
}

.phrase {
  margin-bottom: 30px;
}

.song_name {
  font-family: none;
  display: inline-block;
}

a:hover {
  color: rgb(30, 30, 30) !important;
}

.nvg_box {
  margin-top: 30px;
  padding: 20px 22px 26px;
  background: linear-gradient(135deg, #fff1f6 0%, #f3f7ff 52%, #eefaf5 100%);
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.nvg_tab {
  display: flex;
  gap: 10px;
}

.nvg_tab_child {
  flex: 1;
  text-align: center;
  padding: 10px 0;
  cursor: pointer;
  font-size: 15px;
  color: #61666d;
  background: rgba(255, 255, 255, 0.72);
  border-radius: 8px;
  transition: all 0.2s;
}

.nvg_tab_child:hover {
  color: #fb7299;
  background: #fff;
}

.nvg_tab_child.active {
  color: #fff;
  background: #fb7299;
  box-shadow: 0 2px 8px rgba(251, 114, 153, 0.3);
}

.nvg_list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  margin-top: 20px;
}

.nvg_child {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 56px;
  padding: 0 10px;
  text-align: center;
  font-size: 14px;
  color: #18191c;
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  transition: all 0.2s;
}

.nvg_child:hover {
  color: #fb7299 !important;
  border-color: #ffc2d6;
  background: #fff6f8;
  box-shadow: 0 4px 12px rgba(251, 114, 153, 0.15);
  transform: translateY(-1px);
  filter: none;
}

/* 热门角标：贴元素右上角，不参与文字排版 */
.hot_img {
  position: absolute;
  top: -7px;
  right: -7px;
  width: 20px;
  display: flex;
}

/* PC 导航项：图标在文字左侧，颜色跟随文字 */
.nvg_icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 8px;
  font-size: 20px;
  line-height: 1;
}

.nvg_name {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.hot_img img {
  width: 100%;
}

.mb_main {
  display: none;
}

.rotation_div .el-carousel__item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  cursor: pointer;
  display: block;
}

/* 参考 mc 项目轮播图样式 */
.index-carousel {
  touch-action: pan-y;
}
.index-carousel :deep(.el-carousel__arrow) {
  background: rgba(0, 0, 0, 0.45);
  border-radius: 50%;
  width: 36px;
  height: 36px;
  font-size: 16px;
  backdrop-filter: blur(4px);
}
.index-carousel :deep(.el-carousel__arrow:hover) {
  background: rgba(0, 0, 0, 0.7);
}

/* PC 轮播指示器：圆点 + 右下角，覆盖 EP 默认居中的 --horizontal 修饰符 */
.index-carousel :deep(.el-carousel__indicators),
.index-carousel :deep(.el-carousel__indicators--horizontal) {
  left: auto !important;
  right: 10px !important;
  bottom: 8px !important;
  transform: none !important;
  width: auto !important;
  display: flex !important;
  justify-content: flex-end !important;
  padding: 0 !important;
}
.index-carousel :deep(.el-carousel__indicators > ul) {
  display: flex !important;
  justify-content: flex-end !important;
  flex-wrap: nowrap !important;
  gap: 6px;
  padding: 0 !important;
  margin: 0 !important;
  list-style: none !important;
}
.index-carousel :deep(.el-carousel__indicator),
.index-carousel :deep(.el-carousel__indicator--horizontal) {
  padding: 0 3px !important;
}
.index-carousel :deep(.el-carousel__indicator .el-carousel__button) {
  width: 6px !important;
  height: 6px !important;
  border-radius: 50% !important;
  background: rgba(255, 255, 255, 0.75) !important;
  opacity: 1 !important;
}
.index-carousel :deep(.el-carousel__indicator.is-active .el-carousel__button) {
  width: 18px !important;
  border-radius: 3px !important;
  background: #fff !important;
}

/* ========== 移动端 tab 懒加载 loading / empty state ========== */
.mb_hot_box,
.mb_navigation_box {
  min-height: 200px;
}
.mb_tab_loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  gap: 0.6rem;
}
.mb_spinner {
  width: 2rem;
  height: 2rem;
  border: 3px solid #ffdaea;
  border-top-color: #f49bc1;
  border-radius: 50%;
  animation: mb-spin 0.8s linear infinite;
}
@keyframes mb-spin {
  to { transform: rotate(360deg); }
}
.mb_loading_text {
  font-size: 0.9rem;
  color: #f49bc1;
}
.mb_empty_state {
  padding: 2rem;
  text-align: center;
  color: #999;
  font-size: 0.95rem;
}

.mb_swipe_container {
  overflow: hidden;
  touch-action: pan-y;
}
.mb_swipe_track {
  display: flex;
  width: 100%;
  will-change: transform;
}
.mb_swipe_track.sliding {
  transition: transform 0.3s ease;
}
.mb_swipe_panel {
  width: 100%;
  flex-shrink: 0;
}

.mb_rotation_div {
  display: block;
  height: 56vw;
  padding: 0.5rem;
  overflow: hidden;
}

.mb-rotation-swipe {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden !important;
  border-radius: 0.3rem !important;
}

/* 只给最外层裁剪，track/item 不做任何限制，避免破坏 Vant loop 的 clone 机制 */
.mb-rotation-swipe :deep(.van-swipe) {
  height: 100% !important;
}

.mb-rotation-swipe :deep(.van-swipe-item) {
  height: 100%;
}

.mb-rotation-swipe :deep(.van-swipe-item img) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.mb-rotation-swipe :deep(.van-swipe__indicators) {
  left: auto !important;
  right: 10px !important;
  bottom: 8px !important;
  transform: none !important;
  justify-content: flex-end !important;
  z-index: 3 !important;
}

.mb-rotation-swipe :deep(.van-swipe__indicator) {
  width: 6px !important;
  height: 6px !important;
  border-radius: 50% !important;
  background-color: rgba(255, 255, 255, 0.75) !important;
  background: rgba(255, 255, 255, 0.75) !important;
  opacity: 1 !important;
}

.mb-rotation-swipe :deep(.van-swipe__indicator--active) {
  width: 18px !important;
  border-radius: 3px !important;
  background-color: #fff !important;
  background: #fff !important;
  opacity: 1 !important;
}

.mb_rotation_div .swiper_text_nav {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.53));
  text-align: left;
  z-index: 2;
  box-sizing: border-box;
}

.mb_rotation_div .swiper_text {
  font-size: 15px;
  color: #fff;
  padding: 1.4rem 0.7rem 0.6rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ========== 移动端样式 ========== */
@media screen and (max-width: 800px) {
  /* 首页根容器高度跟随动态视口，避免 100vh 比可视高度多出一截导致整页可滚 */
  #tool_index_body_imp {
    min-height: 100dvh;
  }

  /* 每个 tab 面板各自成为独立滚动容器 */
  .mb_body {
    height: calc(100vh - 3rem);
    /* 移动端浏览器地址栏会占掉一部分，用动态视口高度避免底部被裁掉 */
    height: calc(100dvh - 3rem);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    overscroll-behavior: none;
  }

  .mb_tab {
    position: relative;
    top: 0;
    z-index: 9999;
    flex: none;
    background: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-right: 12px;
    box-sizing: border-box;
  }

  .mb_swipe_container {
    flex: 1 1 0;
    min-height: 0;
    position: relative;
    overscroll-behavior: none;
  }

  .mb_swipe_track {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }

  .mb_swipe_panel {
    height: 100%;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;
    box-sizing: border-box;
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }

  .mb_tab ul {
    display: flex;
    font-size: 1.15rem;
    color: black;
    justify-content: flex-start;
    background: white;
    margin: 0;
    padding: 0;
    position: relative;
  }

  .mb_tab li {
    padding: 0.5rem 0;
    flex: none;
    width: 78px;
    text-align: center;
    font-weight: 500;
    list-style: none;
  }

  .mb_tab li.active {
    color: #f499c0;
  }

  .mb_tab_indicator {
    position: absolute;
    bottom: 0;
    left: 0;
    /* 宽度约等于两个中文字的宽度，与 tab 名称等宽 */
    width: 2.4rem;
    height: 3px;
    background: #f499c0;
    border-radius: 2px;
    transition: left 0.3s ease;
    pointer-events: none;
  }

  /* 昼夜切换开关：与 tab 同一行，靠最右 */
  .mb_tab .mb_theme_toggle {
    flex-shrink: 0;
    margin-left: 10px;
    transform: scale(0.9);
    transform-origin: right center;
  }

  .home_content {
    width: 100%;
  }

  .swiper {
    width: 100%;
    height: 100%;
    cursor: pointer;
  }

  .swiper-slide {
    text-align: center;
    font-size: 18px;
    background: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .swiper-slide img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .swiper {
    margin-left: auto;
    margin-right: auto;
  }

  .important_part {
    display: block;
  }

  .mb_col_top {
    display: flex;
    align-items: center;
    /* 与下方栏目内容左对齐（内容 margin-left 为 1rem） */
    margin: 0 1rem;
    padding-top: 0.3rem;
  }

  .mb_col_top .col_img {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: auto;
    margin-right: 0.4rem;
    font-size: 1.3rem;
    color: #f499c0;
  }

  .col_title {
    font-size: 1.15rem;
    font-weight: normal;
  }

  .mb_center {
    background: white;
    margin: 0 0.5rem 0.8rem;
    padding: 0.3rem 0;
    border-radius: 0.3rem;
    overflow: hidden;
  }

  .mb_col_item {
    display: flex;
    flex-direction: column;
    margin: 0rem 1rem;
    border-bottom: 1px solid #d9d9d9;
    margin-top: 1rem;
    padding-bottom: 1rem;
  }

  .mb_col_main_text {
    font-size: 16px;
    color: black;
    padding-bottom: 0.1rem;
  }

  .mb_col_tip_text {
    font-size: 14px;
    color: #535353;
  }

  .mb_daily {
    padding: 1rem 0.5rem;
    margin: 0 0.5rem 0.5rem 0.5rem;
    background: white;
    border-radius: 0.3rem;
  }

  .visitor_item {
    display: flex;
    align-items: flex-start;
    margin-top: 0px;
    margin-bottom: 1rem;
    font-size: 17px;
    font-weight: unset;
    line-height: 22px;
  }

  .phrase_nav {
    display: flex;
    align-items: flex-start;
    margin-bottom: 1rem;
    line-height: 22px;
  }

  .song_nav {
    display: flex;
    align-items: flex-start;
    line-height: 22px;
  }

  .visitor_logo,
  .phrase_logo,
  .song_logo {
    flex-shrink: 0;
    margin-right: 0.4rem;
    display: flex;
    align-items: center;
  }

  .phrase {
    margin-bottom: 0;
  }

  .phrase_item {
    font-size: 16px;
    margin-top: 0;
    font-weight: unset;
  }

  .foot_nav .bottom_tip {
    font-size: 1.2rem;
    text-align: center;
    line-height: 50px;
    font-family: none;
  }

  .hot_box {
    padding: 0.5rem;
  }

  .hot_box li {
    background: white;
    overflow: hidden;
    border-radius: 0.3rem;
    margin-bottom: 1rem;
  }

  .hot_title {
    padding: 0.8rem;
    font-size: 1.1rem;
    font-weight: bolder;
    color: #f49bc1;
  }

  .hot_box .hot_img {
    width: 100%;
    height: 50vw;
    display: flex;
    position: relative;
    left: 0;
  }

  .hot_brief {
    padding: 0.8rem;
    font-size: 1rem;
  }

  .navigation_box {
    padding: 0.5rem;
  }

  .nvg_nav {
    background: white;
    border-radius: 0.3rem;
    margin-bottom: 1rem;
  }

  .mb_nvg_list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    overflow: hidden;
  }

  /* 与侧边菜单栏一致：图标在上、文字在下；无圆角、无底色 */
  .nvg_item {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 10px 2px 12px;
    color: #333;
    text-decoration: none;
  }

  .mb_nav_icon {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 23px;
    color: #34343f;
    line-height: 1;
  }

  .nvg_title {
    padding: 1rem;
    text-align: center;
    font-size: 1.2rem;
  }

  .mb_hot_logo {
    position: absolute;
    top: 2px;
    right: 4px;
    width: 13px;
  }

  .mb_hot_text {
    font-size: 12px;
    color: #45454f;
    text-align: center;
    line-height: 1.2;
    word-break: break-all;
  }
}
</style>
