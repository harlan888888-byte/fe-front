<template>
  <button
    class="scene-toggle"
    :class="{ 'is-light': !isDark }"
    type="button"
    :title="isDark ? '切换到白天模式' : '切换到夜间模式'"
    :aria-label="isDark ? '切换到白天模式' : '切换到夜间模式'"
    @click="handleToggle"
  >
    <span class="scene-track">
      <span class="scene-night">
        <span class="night-sky"></span>
        <span class="night-stars">
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span class="night-moon"></span>
        <span class="night-mountains">
          <i class="mountain m1"></i>
          <i class="mountain m2"></i>
          <i class="mountain m3"></i>
        </span>
      </span>
      <span class="scene-day">
        <span class="day-sky"></span>
        <span class="day-sun"></span>
        <span class="day-mountains">
          <i class="mountain m1"></i>
          <i class="mountain m2"></i>
          <i class="mountain m3"></i>
        </span>
      </span>
      <span class="scene-thumb"></span>
    </span>
  </button>
</template>

<script setup>
import { nextTick } from 'vue'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()

let transitioning = false

/* 让页面容器以点击点为圆心做一次圆形展开（浏览器不支持快照过渡时的降级） */
function spreadCircle(x, y) {
  const target = document.getElementById('app') || document.body
  if (!target) return

  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  // clip-path 的圆心是相对容器自身坐标，需要把点击位置换算到容器坐标系
  const box = target.getBoundingClientRect()
  const cx = x - box.left
  const cy = y - box.top

  transitioning = true
  const anim = target.animate(
    [
      { clipPath: `circle(0px at ${cx}px ${cy}px)` },
      { clipPath: `circle(${radius}px at ${cx}px ${cy}px)` }
    ],
    { duration: 650, easing: 'cubic-bezier(0.33, 1, 0.68, 1)' }
  )

  const done = () => {
    transitioning = false
  }
  anim.finished.then(done, done)
}

/* 不支持 View Transitions 时的降级：先切主题，再做圆形展开 */
function playFallbackCircle(x, y) {
  toggleTheme()
  spreadCircle(x, y)
}

/* 以点击位置为圆心，用圆形扩散的方式切换主题 */
function handleToggle(event) {
  if (transitioning) return

  let x = event.clientX
  let y = event.clientY
  // 键盘触发时没有点击坐标，取按钮中心
  if (!x && !y) {
    const rect = event.currentTarget.getBoundingClientRect()
    x = rect.left + rect.width / 2
    y = rect.top + rect.height / 2
  }

  // 浏览器不支持 View Transitions 时走容器裁剪的降级方案
  if (!document.startViewTransition) {
    playFallbackCircle(x, y)
    return
  }

  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  )

  // 白天 -> 黑夜：旧画面从外围收缩回圆心；黑夜 -> 白天：新画面从圆心向外扩散
  const shrink = !isDark.value
  const root = document.documentElement

  // 圆心和半径交给 CSS 变量，动画完全由 CSS 关键帧播放，避免上一次的 WAAPI 动画残留干扰快照
  root.style.setProperty('--vt-x', `${x}px`)
  root.style.setProperty('--vt-y', `${y}px`)
  root.style.setProperty('--vt-r', `${radius}px`)
  root.classList.add(shrink ? 'vt-shrink' : 'vt-expand')

  transitioning = true
  const transition = document.startViewTransition(async () => {
    toggleTheme()
    await nextTick()
  })

  const cleanup = () => {
    root.classList.remove('vt-shrink', 'vt-expand')
    transitioning = false
  }

  transition.finished.then(cleanup, cleanup)
}
</script>

<style scoped lang="scss">
.scene-toggle {
  /* 与 note 项目共用同一套开关样式，这里补上该项目缺少的两个变量 */
  --line-strong: rgba(18, 20, 32, 0.16);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);

  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;
}

:global(html[data-theme='dark']) .scene-toggle {
  --line-strong: rgba(255, 255, 255, 0.22);
}

.scene-track {
  position: relative;
  display: block;
  width: 72px;
  height: 32px;
  border-radius: 16px;
  border: 1px solid var(--line-strong);
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(2, 4, 16, 0.25);
  transition:
    box-shadow 0.35s var(--ease),
    border-color 0.35s var(--ease);
}

.scene-toggle:hover .scene-track {
  border-color: rgba(124, 92, 255, 0.55);
  box-shadow: 0 2px 14px rgba(124, 92, 255, 0.38);
}

.scene-night,
.scene-day {
  position: absolute;
  inset: 0;
  transition: transform 0.5s ease;
}

.scene-night {
  transform: translateX(0);
}

.scene-day {
  transform: translateX(100%);
}

.scene-toggle.is-light {
  .scene-night {
    transform: translateX(-100%);
  }

  .scene-day {
    transform: translateX(0);
  }

  .scene-thumb {
    left: 44px;
  }
}

.scene-thumb {
  position: absolute;
  top: 3px;
  left: 4px;
  z-index: 5;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
  transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.night-sky {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #1e1b4b 0%, #4c1d95 60%, #6d28d9 100%);
}

.night-stars {
  position: absolute;
  inset: 0;

  i {
    position: absolute;
    width: 2px;
    height: 2px;
    border-radius: 50%;
    background: #fff;

    &:nth-child(1) {
      top: 6px;
      left: 14px;
      width: 3px;
      height: 3px;
    }

    &:nth-child(2) {
      top: 10px;
      left: 28px;
    }

    &:nth-child(3) {
      top: 4px;
      left: 40px;
    }

    &:nth-child(4) {
      top: 14px;
      left: 50px;
      width: 3px;
      height: 3px;
    }

    &:nth-child(5) {
      top: 8px;
      left: 58px;
    }

    &:nth-child(6) {
      top: 18px;
      left: 18px;
    }

    &:nth-child(7) {
      top: 22px;
      left: 34px;
    }

    &:nth-child(8) {
      top: 20px;
      left: 54px;
    }
  }
}

.night-moon {
  position: absolute;
  right: 8px;
  bottom: 10px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #fde68a;
  box-shadow: 0 0 8px rgba(253, 230, 138, 0.6);
}

.night-mountains,
.day-mountains {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 14px;

  .mountain {
    position: absolute;
    bottom: 0;
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 0 16px 14px 16px;

    &.m1 {
      left: -4px;
    }

    &.m2 {
      left: 20px;
      border-width: 0 20px 14px 20px;
    }

    &.m3 {
      right: -4px;
    }
  }
}

.night-mountains .mountain {
  &.m1,
  &.m3 {
    border-color: transparent transparent #1e1b4b transparent;
  }

  &.m2 {
    border-color: transparent transparent #312e81 transparent;
  }
}

.day-sky {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, #7dd3fc 0%, #bae6fd 60%, #fef3c7 100%);
}

.day-sun {
  position: absolute;
  top: 6px;
  right: 10px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fbbf24;
  box-shadow: 0 0 10px rgba(251, 191, 36, 0.7);
}

.day-mountains .mountain {
  &.m1,
  &.m3 {
    border-color: transparent transparent #16a34a transparent;
  }

  &.m2 {
    border-color: transparent transparent #15803d transparent;
  }
}
</style>
