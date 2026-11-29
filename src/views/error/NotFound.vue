<template>
  <div class="nf">
    <div class="nf-grid"></div>
    <div class="nf-card">
      <img class="nf-logo" src="/static/img/index/fe_logo.ico" alt="FE">
      <div class="nf-code">404</div>
      <div class="nf-title">页面走丢了</div>
      <p class="nf-desc">你访问的页面不存在，或已暂时下线。<br>可以返回首页继续浏览其他内容。</p>
      <div class="nf-actions">
        <router-link class="nf-btn nf-btn-primary" to="/tool">返回首页</router-link>
        <router-link class="nf-btn nf-btn-ghost" to="/notice">看看公告</router-link>
      </div>
      <div class="nf-foot">FE 小镇 · 幻想的日常</div>
    </div>
  </div>
</template>

<script setup>
defineOptions({ name: 'NotFound' })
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
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
}
.nf::before,
.nf::after {
  content: "";
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: .45;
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
    linear-gradient(rgba(255, 255, 255, .035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, .035) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 25%, transparent 78%);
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
  background: rgba(18, 26, 48, .62);
  border: 1px solid rgba(120, 160, 255, .16);
  box-shadow: 0 24px 80px rgba(0, 0, 0, .45), inset 0 1px 0 rgba(255, 255, 255, .06);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}
.nf-logo {
  width: 44px;
  height: 44px;
  padding: 6px;
  border-radius: 12px;
  object-fit: contain;
  background: rgba(255, 255, 255, .05);
  margin-bottom: 18px;
}
.nf-code {
  font-size: clamp(88px, 22vw, 150px);
  line-height: .95;
  font-weight: 800;
  letter-spacing: 6px;
  background: linear-gradient(135deg, #ffffff 0%, #8fc0ff 45%, #37e0d2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  filter: drop-shadow(0 12px 30px rgba(47, 107, 255, .35));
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
  transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
}
.nf-btn-primary {
  color: #08101f;
  background: linear-gradient(135deg, #8fc0ff, #37e0d2);
  box-shadow: 0 10px 26px rgba(55, 224, 210, .28);
}
.nf-btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 32px rgba(55, 224, 210, .38);
}
.nf-btn-ghost {
  color: #c3d3f2;
  background: rgba(255, 255, 255, .05);
  border: 1px solid rgba(140, 170, 230, .25);
}
.nf-btn-ghost:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, .09);
}
.nf-foot {
  margin-top: 26px;
  font-size: 12px;
  color: #6d7f9f;
  letter-spacing: .5px;
}
@media (max-width: 480px) {
  .nf-card { padding: 40px 20px 34px; border-radius: 20px; }
  .nf-title { font-size: 17px; }
  .nf-desc { font-size: 13px; }
  .nf-btn { min-width: 120px; height: 42px; }
}
</style>
