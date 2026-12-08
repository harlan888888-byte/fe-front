<template>
  <div class="main_content_div">
    <div class="content_div">
      <div class="fh_scroll">
        <div class="welcome-card">
          <div class="welcome-left">
            <div class="welcome-title">{{ greeting }}，{{ displayName }}！</div>
            <div class="welcome-sub">今天是 {{ dateText }}，欢迎来到樱花小镇专题区</div>
          </div>
          <div class="welcome-role">{{ roleLabel }}</div>
        </div>
        <section class="fh_card">
          <div class="fh_head">
            <h3>热门板块</h3>
            <span class="fh_desc">专题区全站用户访问量前四</span>
          </div>
          <div v-if="hotLoading" class="fh_empty">数据加载中…</div>
          <div v-else-if="!hotList.length" class="fh_empty">暂无访问数据</div>
          <div v-else class="fh_grid">
            <button
              v-for="item in hotList"
              :key="item.route_path"
              type="button"
              class="fh_btn"
              @click="goPage(item.route_path)"
            >
              <span class="fh_icon"><el-icon><component :is="item.icon" /></el-icon></span>
              <span class="fh_text">
                <span class="fh_name">{{ item.label }}</span>
                <span class="fh_count">{{ item.count }} 次访问</span>
              </span>
            </button>
          </div>
        </section>

        <div class="fh_row">
          <section class="fh_card">
            <div class="fh_head">
              <h3>访问量占比</h3>
              <span class="fh_desc">总访问 {{ hotTotal }} 次</span>
            </div>
            <div v-if="hotList.length" class="fh_chart_body">
              <div ref="chartRef" class="fh_chart_box"></div>
              <div class="fh_chart_center">
                <div class="fh_chart_total">{{ hotTotal }}</div>
                <div class="fh_chart_label">总访问</div>
              </div>
            </div>
            <div v-else class="fh_empty">暂无访问数据</div>
          </section>

          <section class="fh_card">
            <div class="fh_head">
              <h3>我的常用</h3>
              <span class="fh_desc">专题区我的访问量前六</span>
            </div>
            <div v-if="!isLogin" class="fh_empty fh_login_tip">
              <span>该板块需登录用户才能显示</span>
              <el-button type="primary" size="small" @click="openLogin()">去登录</el-button>
            </div>
            <div v-else-if="mineLoading" class="fh_empty">数据加载中…</div>
            <div v-else-if="!mineList.length" class="fh_empty">还没有访问记录，先去逛逛专题区吧</div>
            <div v-else class="fh_grid fh_grid_two">
              <button
                v-for="item in mineList"
                :key="item.route_path"
                type="button"
                class="fh_btn"
                @click="goPage(item.route_path)"
              >
                <span class="fh_icon"><el-icon><component :is="item.icon" /></el-icon></span>
                <span class="fh_text">
                  <span class="fh_name">{{ item.label }}</span>
                  <span class="fh_count">{{ item.count }} 次访问</span>
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts/core'
import { PieChart } from 'echarts/charts'
import { LegendComponent, TooltipComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { get } from '@/utils/request'
import { useUserStore } from '@/stores/modules/user'
import { useLoginModal } from '@/composables/useLoginModal'
import { fezPageMeta, loadSiteMenu } from '@/config/siteMenu'

echarts.use([PieChart, LegendComponent, TooltipComponent, CanvasRenderer])

// 与后台控制台饼图使用同一套配色
const PIE_COLORS = ['#409eff', '#67c23a', '#e6a23c', '#f56c6c', '#9254de', '#909399']

const router = useRouter()
const userStore = useUserStore()
const { open: openLogin } = useLoginModal()

const isLogin = computed(() => userStore.isLogin)

const displayName = computed(() =>
  isLogin.value ? userStore.nickname || userStore.username || '小镇居民' : '访客'
)

const roleLabel = computed(() => (isLogin.value ? '小镇居民' : '游客'))

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了'
  if (hour < 12) return '上午好'
  if (hour < 18) return '下午好'
  return '晚上好'
})

const dateText = new Date().toLocaleDateString('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long'
})

const hotLoading = ref(true)
const hotList = ref([])
const hotTotal = ref(0)
const others = ref(0)

const mineLoading = ref(true)
const mineList = ref([])

const chartRef = ref(null)
let chart = null

const toItems = (list) =>
  (list || []).map((row) => {
    const meta = fezPageMeta(row.route_path, row.page_name)
    return { ...row, label: meta.label, icon: meta.icon }
  })

// 饼图数据：前四名 + 其余页面合计
const chartItems = computed(() => {
  const items = hotList.value.map((item) => ({ name: item.label, value: item.count }))
  if (others.value > 0) {
    items.push({ name: '其他页面', value: others.value })
  }
  return items
})

const isDarkTheme = () => document.documentElement.getAttribute('data-theme') === 'dark'

const renderChart = () => {
  if (!chartRef.value || !chartItems.value.length) return
  if (!chart) {
    chart = echarts.init(chartRef.value)
  }
  const total = hotTotal.value || chartItems.value.reduce((sum, item) => sum + item.value, 0)
  const dark = isDarkTheme()

  chart.setOption({
    color: PIE_COLORS,
    tooltip: {
      trigger: 'item',
      backgroundColor: dark ? '#20232e' : '#fff',
      borderColor: dark ? '#2f3342' : '#e4e7ed',
      textStyle: { color: dark ? '#e6e8f0' : '#303133' },
      formatter: (p) => `${p.name}<br/>${p.value} 次（${p.percent}%）`
    },
    legend: {
      type: 'scroll',
      orient: 'vertical',
      right: 10,
      top: 'middle',
      itemWidth: 10,
      itemHeight: 10,
      itemGap: 12,
      textStyle: { color: dark ? '#c9ccd6' : '#606266', fontSize: 13 },
      formatter: (name) => {
        const item = chartItems.value.find((v) => v.name === name)
        if (!item) return name
        const pct = total > 0 ? ((item.value / total) * 100).toFixed(1) : '0.0'
        return `${name}  ${item.value} 次  ${pct}%`
      }
    },
    series: [
      {
        type: 'pie',
        radius: ['52%', '76%'],
        center: ['32%', '50%'],
        avoidLabelOverlap: true,
        itemStyle: { borderColor: dark ? '#191b24' : '#fff', borderWidth: 2 },
        label: { show: false },
        labelLine: { show: false },
        emphasis: { scale: true, scaleSize: 6 },
        data: chartItems.value
      }
    ]
  }, true)
}

const handleChartResize = () => {
  if (chart) chart.resize()
}

// 主题切换后重绘饼图（图例、描边颜色跟随白天/黑夜）
const handleThemeChange = () => {
  if (chart) renderChart()
}

async function loadHot() {
  hotLoading.value = true
  try {
    const res = await get('/feztheme/hot')
    const body = res.data || {}
    if (body.code === 0 && body.data) {
      hotList.value = toItems(body.data.list)
      hotTotal.value = Number(body.data.total) || 0
      others.value = Number(body.data.others) || 0
      await nextTick()
      renderChart()
    }
  } catch (e) {
    // 统计失败时按空数据处理，不影响页面其他内容
  } finally {
    hotLoading.value = false
  }
}

async function loadMine() {
  if (!isLogin.value) {
    mineLoading.value = false
    return
  }
  mineLoading.value = true
  try {
    const res = await get('/feztheme/mine')
    const body = res.data || {}
    if (body.code === 0 && body.data) {
      mineList.value = toItems(body.data.list)
    }
  } catch (e) {
    // 静默处理
  } finally {
    mineLoading.value = false
  }
}

const goPage = (path) => {
  if (path) router.push(path)
}

onMounted(async () => {
  await loadSiteMenu()
  loadHot()
  loadMine()
  window.addEventListener('resize', handleChartResize)
  window.addEventListener('fe-theme-change', handleThemeChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleChartResize)
  window.removeEventListener('fe-theme-change', handleThemeChange)
  if (chart) {
    chart.dispose()
    chart = null
  }
})
</script>

<style scoped>
.welcome-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 26px 30px;
  border-radius: 10px;
  background: linear-gradient(120deg, #fde7ef 0%, #f3e8ff 55%, #e6f4ff 100%);
  color: #4a3b45;
  margin-bottom: 14px;
}

.welcome-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 8px;
}

.welcome-sub {
  font-size: 13px;
  color: #7a6a74;
}

.welcome-role {
  padding: 6px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.75);
  color: #d4537e;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
}

.fh_scroll {
  height: 100%;
  overflow: auto;
  box-sizing: border-box;
  padding-bottom: 20px;
}

.fh_card {
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  padding: 16px 18px 18px;
  margin-bottom: 14px;
  box-sizing: border-box;
}

.fh_head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 14px;
}

.fh_head h3 {
  margin: 0;
  font-size: 16px;
  color: #303133;
  font-weight: 600;
}

.fh_desc {
  font-size: 12px;
  color: #909399;
}

.fh_empty {
  padding: 26px 0;
  text-align: center;
  font-size: 13px;
  color: #909399;
}

.fh_login_tip {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.fh_grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.fh_grid_two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.fh_btn {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 14px 12px;
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  background: #fafcff;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color 0.18s, border-color 0.18s, box-shadow 0.18s;
}

.fh_btn:hover {
  background: #ecf5ff;
  border-color: #409eff;
  box-shadow: 0 3px 10px rgba(64, 158, 255, 0.16);
}

.fh_icon {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #ecf5ff;
  color: #409eff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.fh_text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.fh_name {
  font-size: 14px;
  color: #303133;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.fh_count {
  margin-top: 2px;
  font-size: 12px;
  color: #909399;
}

.fh_row {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 14px;
}

.fh_row .fh_card {
  margin-bottom: 0;
}

.fh_chart_body {
  position: relative;
  width: 100%;
}

.fh_chart_box {
  width: 100%;
  height: 280px;
}

/* 环形图中心文字：按饼图圆心（32%, 50%）居中，与后台控制台一致 */
.fh_chart_center {
  position: absolute;
  left: 32%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  pointer-events: none;
}

.fh_chart_total {
  font-size: 22px;
  font-weight: 700;
  color: #303133;
  line-height: 1.2;
}

.fh_chart_label {
  margin-top: 4px;
  font-size: 15px;
  color: #909399;
  line-height: 1.2;
}

@media (max-width: 1200px) {
  .fh_grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .welcome-card {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .fh_row {
    grid-template-columns: 1fr;
  }

  .fh_row .fh_card {
    margin-bottom: 14px;
  }
}
</style>
