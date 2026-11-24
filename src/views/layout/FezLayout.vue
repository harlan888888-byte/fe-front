<template>
  <div
    class="fez-layout"
    :style="{ '--fez-nav-width': navCollapsed && !navHovering ? '64px' : '200px' }"
  >
    <div class="top_nav_bar">
      <AppHeader />
    </div>
    <div class="left_nav_bar" :class="{ 'nav-hovering': navCollapsed && navHovering }">
      <FezLeftNav />
    </div>
    <AppRightBar />
    <div class="fez-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppRightBar from '@/components/layout/AppRightBar.vue'
import FezLeftNav from '@/components/layout/FezLeftNav.vue'

// 收起状态由收起按钮切换；收起后鼠标移入时临时展开
const navCollapsed = ref(false)
const navHovering = ref(false)
provide('fezNavCollapsed', navCollapsed)
provide('fezNavHovering', navHovering)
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
</style>
