<template>
  <!-- 右下角按钮组：整组 fixed 定位，按钮之间用 flex + gap 控制间距 -->
  <div class="rb-group">
    <!-- 樱花特效开关（仅首页显示） -->
    <div
      v-if="showSakura"
      class="rb-sakura-btn"
      :title="sakuraOn ? (isDark ? '隐藏雪花特效' : '隐藏樱花特效') : (isDark ? '显示雪花特效' : '显示樱花特效')"
      @click="toggleSakura"
    >
      <el-icon class="rb-sakura-icon"><View v-if="sakuraOn" /><Hide v-else /></el-icon>
      <span class="rb-text">{{ isDark ? '雪花' : '樱花' }}</span>
    </div>

    <!-- AI 助手悬浮按钮占位（AiChatWidget 渲染，位置与本列对齐） -->
    <div class="rb-ai-slot"></div>

    <!-- QQ 按钮（小容器，只有按钮本身触发 hover） -->
    <div
      class="rb-qq-btn"
      @mouseenter="onQQEnter"
      @mouseleave="onQQLeave"
    >
      <img class="rb-qq-icon" src="/static/img/common/qq2.svg" alt="QQ">
      <span class="rb-text">QQ</span>
    </div>

    <!-- 回顶部（未滚动时隐藏但保留占位，避免整组位置跳动） -->
    <div class="rb-top" :class="{ 'is-hidden': !showTop }" @click="scrollTop">
      <div class="rb-arrow"></div>
      <span class="rb-text">顶部</span>
    </div>
  </div>

  <!-- 二维码（独立 fixed，鼠标移上去保持显示） -->
  <div
    class="rb-qqcode"
    v-show="showQQ"
    @mouseenter="onCodeEnter"
    @mouseleave="onCodeLeave"
  >
    <img src="/static/img/common/qqcode.png" alt="">
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { View, Hide } from '@element-plus/icons-vue'
import { useTheme } from '@/composables/useTheme'

const { isDark } = useTheme()

const route = useRoute()
const router = useRouter()
// 首屏路由尚未解析时 route.path 还是 '/'，先不显示，避免非首页刷新时闪一下
const routeReady = ref(false)
router.isReady().then(() => {
  routeReady.value = true
})
// 樱花开关仅在首页显示
const showSakura = computed(() => routeReady.value && (route.path === '/tool' || route.path === '/'))

// 樱花特效开关（localStorage 记忆 + 自定义事件通知首页 Tool.vue）
const sakuraOn = ref(localStorage.getItem('sakura_enabled') !== '0')
const toggleSakura = () => {
  sakuraOn.value = !sakuraOn.value
  localStorage.setItem('sakura_enabled', sakuraOn.value ? '1' : '0')
  window.dispatchEvent(new CustomEvent('sakura-toggle', { detail: sakuraOn.value }))
}

const showQQ = ref(false)
const showTop = ref(false)
let hideTimer = null

const onQQEnter = () => {
  clearTimeout(hideTimer)
  showQQ.value = true
}
const onQQLeave = () => {
  // 给 200ms 宽限期，让鼠标来得及移到二维码上
  hideTimer = setTimeout(() => { showQQ.value = false }, 200)
}
const onCodeEnter = () => {
  clearTimeout(hideTimer)
}
const onCodeLeave = () => {
  showQQ.value = false
}

const handleScroll = () => {
  showTop.value = window.scrollY > 300
}

const scrollTop = () => {
  window.scrollTo(0, 0)
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped lang="scss">
/* 右下角按钮组：统一 fixed + flex 排布，间距只由 gap 控制 */
.rb-group {
  position: fixed;
  right: 20px;
  bottom: 70px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 9999;
}

/* 给 AI 助手悬浮按钮预留的位置（它由 AiChatWidget 单独渲染） */
.rb-ai-slot {
  width: 44px;
  height: 44px;
  pointer-events: none;
}

.rb-qq-btn {
  width: 44px;
  height: 44px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #18191C;
  z-index: 9999;
  transition: color 0.2s, box-shadow 0.2s;

  &:hover {
    box-shadow: 0 2px 12px rgba(251, 114, 153, 0.3);
  }
}

.rb-qq-icon {
  width: 22px;
  height: 22px;
  margin-bottom: 1px;
}

.rb-text {
  font-size: 11px;
  line-height: 1;
}

.rb-qqcode {
  position: fixed;
  right: 72px;   /* QQ 按钮 right:20 + 宽44 + gap8 = 72 */
  bottom: 44px;  /* 与 QQ 按钮垂直居中 */
  background: #fff;
  border-radius: 6px;
  padding: 10px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  z-index: 9999;
  img {
    width: 150px;
    height: 180px;
    display: block;
  }
}

.rb-sakura-btn {
  width: 44px;
  height: 44px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  cursor: pointer;
  color: #fb7299;
  z-index: 9999;
  transition: color 0.2s, box-shadow 0.2s;

  &:hover {
    color: #e85c86;
    box-shadow: 0 2px 12px rgba(251, 114, 153, 0.3);
  }
}

.rb-sakura-icon {
  font-size: 20px;
}

.rb-top {
  width: 44px;
  height: 44px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #18191C;
  z-index: 9999;

  &:hover {
    color: #fb7299;
    box-shadow: 0 2px 12px rgba(251, 114, 153, 0.3);
  }
}

.rb-arrow {
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  border-bottom: 8px solid currentColor;
  margin-bottom: 5px;
}

.rb-top.is-hidden {
  visibility: hidden;
  pointer-events: none;
}
</style>
