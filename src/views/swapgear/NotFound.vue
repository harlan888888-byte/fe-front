<template>
  <div class="nf">
    <div class="nf-grid"></div>
    <div class="nf-card">
      <img class="nf-logo" :src="LOGO" alt="魔方空间" />
      <div class="nf-brand">魔方空间</div>
      <div class="nf-code">404</div>
      <div class="nf-title">没有访问权限</div>
      <p class="nf-desc">
        换装台仅对授权用户开放。<br />
        如需使用，请联系站点管理员为你开通换装台权限。
      </p>
      <div class="nf-foot">魔方空间·国服FEZ</div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import LOGO from './logo'

defineOptions({ name: 'SwapGearNotFound' })

const FAVICON = '/static/img/index/fe_logo.ico'
let prevTitle = ''
let prevIcon = ''

const setIcon = (href) => {
  let link = document.querySelector("link[rel='icon']")
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    document.head.appendChild(link)
  }
  link.href = href
}

onMounted(() => {
  prevTitle = document.title
  const icon = document.querySelector("link[rel='icon']")
  prevIcon = icon ? icon.href : FAVICON
  document.title = '魔方空间'
  setIcon(LOGO)
})

onBeforeUnmount(() => {
  document.title = prevTitle
  setIcon(prevIcon || FAVICON)
})
</script>

<style scoped>
.nf {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
  overflow: hidden;
  background: #0b1020;
  color: #e8eefc;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Microsoft YaHei', sans-serif;
}
.nf::before,
.nf::after {
  content: '';
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.45;
  pointer-events: none;
}
.nf::before {
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, #2f6bff 0%, rgba(47, 107, 255, 0) 70%);
  top: -160px;
  left: -120px;
}
.nf::after {
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, #00d4c8 0%, rgba(0, 212, 200, 0) 70%);
  bottom: -180px;
  right: -120px;
}
.nf-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(
    ellipse at center,
    #000 25%,
    transparent 78%
  );
  mask-image: radial-gradient(ellipse at center, #000 25%, transparent 78%);
  pointer-events: none;
}
.nf-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 620px;
  padding: 48px 32px 44px;
  border-radius: 24px;
  text-align: center;
  box-sizing: border-box;
  background: rgba(18, 26, 48, 0.62);
  border: 1px solid rgba(120, 160, 255, 0.16);
  box-shadow:
    0 24px 80px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}
.nf-logo {
  width: 64px;
  height: 64px;
  padding: 6px;
  border-radius: 14px;
  object-fit: contain;
  background: rgba(255, 255, 255, 0.05);
  margin-bottom: 12px;
}
.nf-brand {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
  color: #c3d3f2;
}
.nf-code {
  margin-top: 6px;
  font-size: clamp(88px, 22vw, 150px);
  line-height: 0.95;
  font-weight: 800;
  letter-spacing: 6px;
  background: linear-gradient(135deg, #ffffff 0%, #8fc0ff 45%, #37e0d2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 12px 30px rgba(47, 107, 255, 0.35));
  user-select: none;
}
.nf-title {
  margin-top: 8px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 1px;
}
.nf-desc {
  margin: 12px 0 0;
  font-size: 14px;
  line-height: 1.8;
  color: #9db0d4;
}
.nf-actions {
  margin-top: 30px;
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
.nf-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 132px;
  height: 44px;
  padding: 0 22px;
  border-radius: 999px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    background 0.18s ease;
}
.nf-btn-primary {
  color: #08101f;
  background: linear-gradient(135deg, #8fc0ff, #37e0d2);
  box-shadow: 0 10px 26px rgba(55, 224, 210, 0.28);
}
.nf-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px rgba(55, 224, 210, 0.38);
}
.nf-btn-ghost {
  color: #c3d3f2;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(140, 170, 230, 0.25);
}
.nf-btn-ghost:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.09);
}
.nf-foot {
  margin-top: 26px;
  font-size: 12px;
  color: #6d7f9f;
  letter-spacing: 0.5px;
}
@media (max-width: 480px) {
  .nf-card {
    padding: 40px 20px 34px;
    border-radius: 20px;
  }
  .nf-title {
    font-size: 17px;
  }
  .nf-desc {
    font-size: 13px;
  }
  .nf-btn {
    min-width: 120px;
    height: 42px;
  }
}
</style>
