<template>
  <div
    class="fez-layout"
    :style="{ '--fez-nav-width': navWidth }"
  >
    <div class="top_nav_bar">
      <AppHeader :is-mobile="isMobile" @open-mobile="mobileMenuVisible = true" />
    </div>
    <MobileMenu v-model="mobileMenuVisible" />
    <div v-if="!isMobile" class="left_nav_bar" :class="{ 'nav-hovering': navCollapsed && navHovering }">
      <FezLeftNav />
    </div>
    <AppRightBar v-if="!isMobile" />
    <div v-if="!authBlocked" class="fez-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed, provide, ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppRightBar from '@/components/layout/AppRightBar.vue'
import FezLeftNav from '@/components/layout/FezLeftNav.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'
import { useUserStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { isPageNeedLogin, loadPageNameMap, syncPageNeedLogin } from '@/utils/pageVisit'

// 收起状态由收起按钮切换；收起后鼠标移入时临时展开
const navCollapsed = ref(false)
const navHovering = ref(false)
provide('fezNavCollapsed', navCollapsed)
provide('fezNavHovering', navHovering)

// 移动端（≤800px）：隐藏左侧导航，改为顶部栏右侧的菜单按钮 + 抽屉菜单
const isMobile = ref(false)
const mobileMenuVisible = ref(false)
const checkMobile = () => {
  isMobile.value = window.innerWidth <= 800
  if (!isMobile.value) mobileMenuVisible.value = false
}

// 导航栏宽度：移动端为 0，PC 端收起且未悬停时为 64px，悬停临时展开时恢复到 200px
const navWidth = computed(() => {
  if (isMobile.value) return '0px'
  return navCollapsed.value && !navHovering.value ? '64px' : '200px'
})

// 需要登录的页面（物品图鉴板块）：未登录时挡住内容并弹出登录小窗
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { open: openLogin } = useLoginModal()
const authBlocked = ref(false)
let prompting = false

const checkAuth = async () => {
  if (route.meta.requiresAuth) authBlocked.value = true
  // 登录要求以后台「前台页面」配置为准
  await loadPageNameMap()
  await syncPageNeedLogin()
  if (!isPageNeedLogin(route) || userStore.isLogin) {
    authBlocked.value = false
    return
  }
  // 先挡住内容，等登录态恢复结果，避免未登录访客看到页面内容
  authBlocked.value = true
  await userStore.bootstrap()
  if (userStore.isLogin || !isPageNeedLogin(route)) {
    authBlocked.value = false
    return
  }
  if (prompting) return
  prompting = true
  const target = route.fullPath
  openLogin({
    tip: '该板块需要登录后才能查看',
    onSuccess: () => {
      prompting = false
      authBlocked.value = false
    },
    // 直接关掉弹窗则去登录页，登录成功后再回到该页面
    onClose: () => {
      prompting = false
      router.replace({ path: '/login', query: { redirect: target } })
    }
  })
}

watch(
  () => route.fullPath,
  () => checkAuth(),
  { immediate: true }
)

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>

<style lang="scss" scoped>
.fez-layout {
  position: relative;
  min-height: 100vh;
}

/* 导航栏宽度：收起且未悬停时为 64px，悬停临时展开时恢复到 200px */
.left_nav_bar {
  background-color: #304156;
  width: var(--fez-nav-width, 200px);
  transition: width 0.3s ease;
}

/* 收起后悬停临时展开，悬浮在内容之上 */
.left_nav_bar.nav-hovering {
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.35);
  z-index: 1000;
}

/* 内容偏移与导航宽度保持一致（悬停展开时内容同步右移，与 CRM 一致） */
.fez-content {
  position: relative;
  z-index: 1;
}

/* FE 专题区：顶部 tab 改为粘性定位，跟随滚动吸附在顶栏下方 */
.fez-content :deep(.main_content_div) {
  margin: 0;
  padding-top: 60px;
}

.fez-content :deep(.top_tab_div) {
  position: sticky;
  top: 60px;
  left: auto;
  right: auto;
  margin-left: var(--fez-nav-width, 200px);
  transition: margin-left 0.3s ease;
}

/* 地图等带第二行搜索栏的页面，吸附在 tab 栏下方，避免重叠 */
.fez-content :deep(.search_top_tab_div) {
  top: 108px;
  height: auto;
}

/* 内容区回到文档流，与 tab 的间距统一为 margin-top，不再用写死的 top 值 */
.fez-content :deep(.content_div) {
  position: relative;
  top: auto;
  left: auto;
  right: auto;
  bottom: auto;
  margin: 15px 15px 30px calc(var(--fez-nav-width, 200px) + 15px);
  transition: margin-left 0.3s ease;
}

/* 移动端：顶部栏高 3rem，tab 与内容跟着上移，左右留白收窄 */
@media (max-width: 800px) {
  .fez-content :deep(.main_content_div) {
    padding-top: 48px;
  }

  .fez-content :deep(.top_tab_div) {
    top: 48px;
  }

  .fez-content :deep(.search_top_tab_div) {
    top: 96px;
  }

  .fez-content :deep(.content_div) {
    margin: 15px 10px 30px;
  }
}
</style>
