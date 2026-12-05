<template>
  <div class="default-layout">
    <div class="top_nav_bar">
      <AppHeader :is-mobile="isMobile" @open-mobile="mobileMenuVisible = true" />
    </div>
    <MobileMenu v-model="mobileMenuVisible" />
    <AppRightBar v-if="!isMobile" />
    <div v-if="!authBlocked" class="layout-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppRightBar from '@/components/layout/AppRightBar.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'
import { useUserStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { isPageNeedLogin, loadPageNameMap, syncPageNeedLogin } from '@/utils/pageVisit'

const mobileMenuVisible = ref(false)
const isMobile = ref(false)

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 800
}

// 需要登录的页面（如站内信）：未登录时挡住内容并弹出登录小窗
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
    tip: '该页面需要登录后才能查看',
    onSuccess: () => {
      prompting = false
      authBlocked.value = false
    },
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
.default-layout {
  position: relative;
  min-height: 100vh;
}

/* 移动端跟随动态视口，避免比可视高度多出一截导致整页可滚动 */
@media screen and (max-width: 800px) {
  .default-layout {
    min-height: 100dvh;
  }
}

.layout-content {
  position: relative;
  z-index: 1;
}
</style>
