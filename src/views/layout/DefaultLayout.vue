<template>
  <div class="default-layout">
    <div class="top_nav_bar">
      <AppHeader :is-mobile="isMobile" @open-mobile="mobileMenuVisible = true" />
    </div>
    <MobileMenu v-model="mobileMenuVisible" />
    <AppRightBar v-if="!isMobile" />
    <div class="layout-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppRightBar from '@/components/layout/AppRightBar.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'

const mobileMenuVisible = ref(false)
const isMobile = ref(false)

const checkMobile = () => {
  isMobile.value = window.innerWidth <= 800
}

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

.layout-content {
  position: relative;
  z-index: 1;
}
</style>
