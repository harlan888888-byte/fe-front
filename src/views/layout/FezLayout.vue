<template>
  <div class="fez-layout">
    <div class="top_nav_bar">
      <AppHeader />
    </div>
    <div class="left_nav_bar">
      <FezLeftNav />
    </div>
    <AppRightBar />
    <div class="fez-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import AppHeader from '@/components/layout/AppHeader.vue'
import AppRightBar from '@/components/layout/AppRightBar.vue'
import FezLeftNav from '@/components/layout/FezLeftNav.vue'
</script>

<style lang="scss" scoped>
.fez-layout {
  position: relative;
  min-height: 100vh;
}

.left_nav_bar {
  background-color: #304156;
}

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
  margin-left: 200px;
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
  margin: 15px 15px 30px 215px;
}
</style>
