<template>
  <div class="index_div">
    <div class="wish_select_item" title="点击查看全部获奖记录" @click="openAwardDialog">
      <div class="wish_select_tip">往期获奖记录：</div>
      <div class="wish_select_track">
        <div ref="selectListRef" class="wish_select_list">
          <div
            v-for="(item, idx) in loopList"
            :key="idx"
            class="wish_select"
          >{{ item.username }} - {{ item.gift }}（第{{ item.wish_period }}期）<span>、</span></div>
        </div>
      </div>
    </div>

    <div class="main_div">
      <div class="wish_wall">
        <div class="wall_content">
          <div class="wall_title">
            <button
              class="period_arrow"
              :disabled="!canOlder"
              title="上一期"
              @click="changePeriod(1)"
            >‹</button>
            <span class="top_title">第{{ wishPeriod }}期心愿墙展示</span>
            <button
              class="period_arrow"
              :disabled="!canNewer"
              title="下一期"
              @click="changePeriod(-1)"
            >›</button>
          </div>
          <div ref="rotationRef" class="rotation_div">
            <div v-if="wallLoading" class="wish_loading">
              <span class="loading_spinner"></span>
              <span>心愿加载中...</span>
            </div>
            <template v-else-if="wishList.length">
              <div v-if="isMobile" class="wish-swipe-box">
                <van-swipe
                  :key="wishPeriod"
                  class="wish-swipe"
                  :autoplay="wishList.length > 1 ? 5000 : 0"
                  :loop="wishList.length > 1"
                  :show-indicators="wishList.length > 1"
                >
                  <van-swipe-item v-for="(item, idx) in wishList" :key="idx">
                    <div class="wish_text" v-html="item.username + '：' + item.wish_text_fina"></div>
                  </van-swipe-item>
                </van-swipe>
              </div>
              <el-carousel
                v-else
                :key="wishPeriod"
                class="wish-carousel"
                height="380px"
                :interval="5000"
                arrow="hover"
                trigger="click"
                indicator-position="inside"
              >
                <el-carousel-item v-for="(item, idx) in wishList" :key="idx">
                  <div class="wish_text" v-html="item.username + '：' + item.wish_text_fina"></div>
                </el-carousel-item>
              </el-carousel>
            </template>
            <div v-else class="wish_empty">本期心愿墙暂无内容~</div>
          </div>
        </div>
      </div>
    </div>

    <div class="left_nav" @click="goWish">
      <div class="wish_div">写心愿</div>
    </div>

    <el-dialog
      v-model="awardVisible"
      title="往期获奖记录"
      width="560px"
      append-to-body
      class="wish-award-dialog"
    >
      <div class="award_list">
        <div v-for="(item, idx) in wishSelectList" :key="idx" class="award_item">
          <div class="award_no">{{ idx + 1 }}</div>
          <div class="award_info">
            <div class="award_user">{{ item.username }}</div>
            <div class="award_gift">{{ item.gift }}</div>
          </div>
          <div class="award_period">第{{ item.wish_period }}期</div>
        </div>
        <div v-if="!wishSelectList.length" class="award_empty">暂无获奖记录</div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { getWishPeriod, getWishWall, getWishAwards } from '@/api/wish'

const router = useRouter()
const wishPeriod = ref('')
const wishPeriods = ref([])
const wishList = ref([])
const wishSelectList = ref([])
const awardVisible = ref(false)
const wallLoading = ref(true)
const rotationRef = ref(null)
// 移动端才用 Vant Swipe（跟手滑动 + 圆点），PC 继续用 el-carousel
const isMobile = ref(window.innerWidth <= 800)

const onResize = () => {
  isMobile.value = window.innerWidth <= 800
}

// 阻止浏览器默认的横向滑动（回退/横滑）行为（仅移动端）
let guardStartX = 0
let guardStartY = 0

const onGuardTouchStart = (e) => {
  const t = e.touches[0]
  guardStartX = t.clientX
  guardStartY = t.clientY
}

const onGuardTouchMove = (e) => {
  if (!isMobile.value) return
  const t = e.touches[0]
  const dx = Math.abs(t.clientX - guardStartX)
  const dy = Math.abs(t.clientY - guardStartY)
  if (dx > 6 && dx > dy) {
    e.preventDefault()
  }
}
const wishPeriodIndex = computed(() => wishPeriods.value.indexOf(wishPeriod.value))
const canOlder = computed(() =>
  wishPeriodIndex.value >= 0 && wishPeriodIndex.value < wishPeriods.value.length - 1
)
const canNewer = computed(() => wishPeriodIndex.value > 0)

const selectListRef = ref(null)
// 内容渲染两份，滚动一份的宽度后回到起点，视觉上无缝循环
const loopList = computed(() => [...wishSelectList.value, ...wishSelectList.value])

const SCROLL_SPEED = 30 // px/s，匀速
let marqueeAnim = null
let measureTimer = null
let measureTries = 0

const stopScroll = () => {
  if (marqueeAnim) {
    marqueeAnim.cancel()
    marqueeAnim = null
  }
  if (measureTimer) {
    clearTimeout(measureTimer)
    measureTimer = null
  }
}

const startScroll = () => {
  stopScroll()
  const list = selectListRef.value
  if (!list) return
  // 两份内容的总宽 / 2 = 一份内容宽度
  const singleWidth = list.scrollWidth / 2
  if (!singleWidth) {
    // 样式/字体尚未就绪时宽度可能为 0，短暂重试
    if (measureTries++ < 20) {
      measureTimer = setTimeout(startScroll, 100)
    }
    return
  }
  measureTries = 0
  // Web Animations：线性缓动保证匀速，无限循环
  marqueeAnim = list.animate(
    [
      { transform: 'translateX(0)' },
      { transform: `translateX(-${singleWidth}px)` }
    ],
    {
      duration: (singleWidth / SCROLL_SPEED) * 1000,
      iterations: Infinity,
      easing: 'linear'
    }
  )
}

const goWish = () => router.push('/wish')

const openAwardDialog = () => {
  awardVisible.value = true
}

const loadWishPeriod = async () => {
  try {
    const res = await getWishPeriod()
    wishPeriod.value = res.data?.wish_period || ''
    wishPeriods.value = Array.isArray(res.data?.periods) ? res.data.periods : []
  } catch (e) { /* ignore */ }
}

// step: 1 = 上一期（更早），-1 = 下一期（更新）
const changePeriod = async (step) => {
  const idx = wishPeriodIndex.value + step
  if (idx < 0 || idx >= wishPeriods.value.length) return
  wishPeriod.value = wishPeriods.value[idx]
  wishList.value = []
  await loadWishList()
}

const loadWishList = async () => {
  wallLoading.value = true
  try {
    const res = await getWishWall(wishPeriod.value)
    const data = res.data
    if (Array.isArray(data)) {
      wishList.value = data.map((item) => ({
        ...item,
        username: item.username || '无名氏'
      }))
      if (!wishPeriod.value && data[0]?.wish_period) {
        wishPeriod.value = data[0].wish_period
      }
    } else {
      wishList.value = []
    }
  } catch (e) {
    wishList.value = []
  } finally {
    wallLoading.value = false
  }
}

const loadWishSelect = async () => {
  try {
    const res = await getWishAwards()
    const data = res.data
    if (Array.isArray(data)) {
      wishSelectList.value = data
    }
  } catch (e) { /* ignore */ }
}

let guardEl = null

onMounted(async () => {
  await loadWishPeriod()
  await loadWishList()
  await loadWishSelect()
  await nextTick()
  startScroll()
  guardEl = rotationRef.value
  if (guardEl) {
    guardEl.addEventListener('touchstart', onGuardTouchStart, { passive: true })
    guardEl.addEventListener('touchmove', onGuardTouchMove, { passive: false })
  }
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  stopScroll()
  window.removeEventListener('resize', onResize)
  if (guardEl) {
    guardEl.removeEventListener('touchstart', onGuardTouchStart)
    guardEl.removeEventListener('touchmove', onGuardTouchMove)
    guardEl = null
  }
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/wish_wall.scss';
</style>

<!-- 弹窗会 teleport 到 body，scoped 样式命中不到，弹窗外壳样式写在这里 -->
<style lang="scss">
.el-overlay .wish-award-dialog {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.18) !important;
}

.el-overlay .wish-award-dialog .el-dialog__header {
  padding: 22px 26px 16px;
  margin-right: 0;
  background: linear-gradient(135deg, #fff1f7 0%, #fdf6fb 100%);
  border-bottom: 1px solid rgba(244, 156, 195, 0.18);
}

.el-overlay .wish-award-dialog .el-dialog__title {
  font-size: 18px;
  font-weight: 600;
  color: #e8558f;
  letter-spacing: 1px;
}

.el-overlay .wish-award-dialog .el-dialog__body {
  padding: 18px 22px 22px;
}

@media screen and (max-width: 800px) {
  .el-overlay .wish-award-dialog {
    width: 92% !important;
    margin-top: 4vh !important;
  }

  .el-overlay .wish-award-dialog .el-dialog__header {
    padding: 14px 18px 10px;
  }

  .el-overlay .wish-award-dialog .el-dialog__body {
    padding: 12px 14px 16px;
    max-height: 74vh;
    overflow-y: auto;
  }
}
</style>
