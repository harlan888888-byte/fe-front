<template>
  <el-config-provider :locale="zhCn" :message="messageConfig">
    <component :is="layoutComponent">
      <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view>
    </component>
    <!-- 全局登录弹窗单例 —— 任意页面都能触发 -->
    <LoginModal />
    <!-- 全局 AI 助手（登录后使用；404 与换装台页面不显示入口） -->
    <AiChatWidget v-if="showAiWidget" />
  </el-config-provider>
</template>

<script setup>
import { computed, watch, onMounted, reactive } from 'vue'
import { useRoute } from 'vue-router'
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import DefaultLayout from '@/views/layout/DefaultLayout.vue'
import FezLayout from '@/views/layout/FezLayout.vue'
import SkillLayout from '@/views/layout/SkillLayout.vue'
import BlankLayout from '@/views/layout/BlankLayout.vue'
import LoginModal from '@/components/auth/LoginModal.vue'
import AiChatWidget from '@/components/ai/AiChatWidget.vue'
import { useUserStore, useChatStore } from '@/stores'
import { recordAccessInfo } from '@/api/common'
import { getToday, getTodayStr, getCurrentTime, storage } from '@/utils/legacy'

const route = useRoute()
const userStore = useUserStore()
const chatStore = useChatStore()

const layoutMap = {
  default: DefaultLayout,
  fez: FezLayout,
  skill: SkillLayout,
  blank: BlankLayout
}

const layoutComponent = computed(
  () => layoutMap[route.meta.layout || 'default'] || DefaultLayout
)

// 404 页面不显示 AI 助手入口（换装台已拆为独立入口，不经过主站 App）
const AI_HIDDEN_ROUTES = ['NotFound']
const showAiWidget = computed(() => !AI_HIDDEN_ROUTES.includes(route.name))

const messageConfig = reactive({ offset: 80 })

const applyBodyClass = (meta) => {
  // FE 专题区额外加 fez_body，用于恢复完整的触摸行为（横向拖动、双指缩放）
  const extra = meta.layout === 'fez' ? ' fez_body' : ''
  document.body.className = (meta.bodyClass || '') + extra
}

// FE 专题区和技能模拟器页面：用固定宽度 viewport，移动端自动缩小显示，允许缩放
const applyViewport = (meta) => {
  const viewportMeta = document.querySelector('meta[name="viewport"]')
  if (!viewportMeta) return
  // fluid 页面（如宠物预览）需要按设备宽度自适应，不锁定 1200 宽
  const allowZoom = (meta.layout === 'fez' || meta.layout === 'skill') && !meta.fluid
  if (allowZoom) {
    viewportMeta.setAttribute('content', 'width=1200, viewport-fit=cover')
  } else {
    // 普通页面锁定缩放，避免整页被双指缩放后左右拖动
    viewportMeta.setAttribute(
      'content',
      'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover'
    )
  }
}

// 每天每台设备记录一次访问（沿用旧项目的 as_id 访客标识，后端按 as_id + 日期去重）
const VISIT_DAY_KEY = 'fe_access_day'
const recordDailyVisit = () => {
  const today = getTodayStr()
  if (localStorage.getItem(VISIT_DAY_KEY) === today) return
  recordAccessInfo({
    ud: storage.ensureVisitId(),
    t: getCurrentTime(),
    td: getToday(),
    tds: today
  })
    .then(() => localStorage.setItem(VISIT_DAY_KEY, today))
    .catch(() => {})
}

watch(
  () => route.fullPath,
  () => {
    const meta = route.meta || {}
    applyBodyClass(meta)
    applyViewport(meta)
  },
  { immediate: true }
)

// 登录后建立全局站内信息连接（SharedWorker 共享），退出后清理11
watch(
  () => [userStore.isLogin, userStore.accessToken],
  ([login, token]) => {
    if (login && token) {
      chatStore.bootstrap()
    } else if (!login) {
      chatStore.reset()
    }
  },
  { immediate: true }
)

onMounted(() => {
  // 用 HttpOnly Cookie 中的 refresh token 恢复登录态（access token 仅存内存）
  userStore.bootstrap()
  recordDailyVisit()
})
</script>
