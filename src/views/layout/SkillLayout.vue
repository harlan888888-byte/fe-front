<template>
  <div class="skill-layout">
    <div class="top_nav_bar">
      <AppHeader :is-mobile="isMobile" @open-mobile="mobileMenuVisible = true" />
    </div>
    <MobileMenu v-model="mobileMenuVisible" />
    <div class="skill-layout-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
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
.skill-layout {
  position: relative;
  min-height: 100vh;
}

.skill-layout-content {
  position: relative;
  z-index: 1;
  padding-top: 60px;
}
</style>
