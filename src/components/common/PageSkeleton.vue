<template>
  <div class="sk_page" :class="'sk_' + variant" aria-busy="true" aria-label="内容加载中">
    <!-- 首页 PC -->
    <template v-if="variant === 'home-pc'">
      <div class="sk_pc_wrap">
        <div class="sk_pc_left">
          <div class="sk_bar sk_w30"></div>
          <div class="sk_block sk_pc_banner"></div>
          <div class="sk_bar sk_w80"></div>
          <div class="sk_bar sk_w55"></div>
          <div class="sk_pc_daily">
            <div class="sk_block sk_sq"></div>
            <div class="sk_lines">
              <div class="sk_bar sk_w70"></div>
              <div class="sk_bar sk_w45"></div>
            </div>
          </div>
        </div>
        <div class="sk_pc_right">
          <div class="sk_bar sk_w40"></div>
          <div v-for="i in 4" :key="i" class="sk_pc_col">
            <div class="sk_block sk_sq sm"></div>
            <div class="sk_lines">
              <div class="sk_bar sk_w60"></div>
              <div class="sk_bar sk_w35"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="sk_pc_nav">
        <div class="sk_bar sk_w25"></div>
        <div class="sk_pc_nav_grid">
          <div v-for="i in 12" :key="i" class="sk_block sk_nav_cell"></div>
        </div>
      </div>
    </template>

    <!-- 首页移动端（推荐 / 热门 / 导航 三个 tab 共用骨架） -->
    <template v-else-if="variant === 'home-mb'">
      <div class="sk_mb_tabs">
        <div v-for="i in 3" :key="i" class="sk_bar sk_tab_bar"></div>
      </div>
      <div class="sk_mb_body">
        <div class="sk_block sk_mb_banner"></div>
        <div class="sk_mb_rows">
          <div class="sk_bar sk_w70"></div>
          <div class="sk_bar sk_w50"></div>
          <div class="sk_bar sk_w60"></div>
        </div>
        <div class="sk_mb_cards">
          <div v-for="i in 4" :key="i" class="sk_mb_card">
            <div class="sk_block sk_sq sm"></div>
            <div class="sk_lines">
              <div class="sk_bar sk_w80"></div>
              <div class="sk_bar sk_w40"></div>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- 游戏公告 PC -->
    <template v-else-if="variant === 'notice-pc'">
      <div class="sk_block sk_notice_banner"></div>
      <div class="sk_notice_body">
        <div class="sk_notice_left">
          <div class="sk_bar sk_w60"></div>
          <div v-for="i in 9" :key="i" class="sk_notice_row">
            <div class="sk_bar sk_w75"></div>
            <div class="sk_bar sk_w30"></div>
          </div>
        </div>
        <div class="sk_notice_right">
          <div class="sk_bar sk_w30"></div>
          <div v-for="i in 8" :key="i" class="sk_bar" :class="i % 3 === 0 ? 'sk_w60' : 'sk_w95'"></div>
          <div class="sk_notice_assets">
            <div v-for="i in 6" :key="i" class="sk_block sk_asset"></div>
          </div>
        </div>
      </div>
    </template>

    <!-- 游戏公告移动端 -->
    <template v-else-if="variant === 'notice-mb'">
      <div class="sk_mb_notice_head">
        <div class="sk_bar sk_w35"></div>
      </div>
      <div class="sk_mb_notice_body">
        <div v-for="i in 8" :key="i" class="sk_bar" :class="i % 4 === 0 ? 'sk_w50' : 'sk_w95'"></div>
        <div class="sk_mb_assets">
          <div v-for="i in 4" :key="i" class="sk_block sk_asset"></div>
        </div>
      </div>
    </template>

    <!-- 防具图鉴列表 -->
    <template v-else-if="variant === 'equip-list'">
      <div class="sk_equip_tabs">
        <div v-for="i in 6" :key="i" class="sk_bar sk_chip"></div>
      </div>
      <div class="sk_equip_grid">
        <div v-for="i in 12" :key="i" class="sk_equip_card">
          <div class="sk_block sk_equip_img"></div>
          <div class="sk_bar sk_w70 sk_center"></div>
          <div class="sk_bar sk_w40 sk_center"></div>
        </div>
      </div>
    </template>

    <!-- 装备预览（左栏角色设置 / 中间 3D 舞台 / 右栏装备列表） -->
    <template v-else>
      <div class="sk_preview_panes">
        <div class="sk_preview_side">
          <div class="sk_bar sk_w50"></div>
          <div v-for="i in 6" :key="i" class="sk_preview_slot">
            <div class="sk_block sk_sq xs"></div>
            <div class="sk_bar sk_w65"></div>
          </div>
        </div>
        <div class="sk_block sk_preview_stage"></div>
        <div class="sk_preview_side">
          <div class="sk_bar sk_w40"></div>
          <div class="sk_preview_search"></div>
          <div v-for="i in 10" :key="i" class="sk_preview_item">
            <div class="sk_block sk_sq xs"></div>
            <div class="sk_lines">
              <div class="sk_bar sk_w70"></div>
              <div class="sk_bar sk_w40"></div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
defineProps({
  // home-pc / home-mb / notice-pc / notice-mb / equip-list / equip-preview
  variant: { type: String, default: 'home-pc' }
})
</script>

<style scoped lang="scss">
.sk_page {
  box-sizing: border-box;
  padding: 20px 16px 40px;
}

/* 骨架元素统一微光动画 */
.sk_bar,
.sk_block {
  position: relative;
  overflow: hidden;
  background: #f0e3e8;
  border-radius: 8px;
}

.sk_bar {
  height: 14px;
  margin-bottom: 12px;
}

.sk_bar::after,
.sk_block::after,
.sk_preview_search::after {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent);
  transform: translateX(-100%);
  animation: sk_shine 1.25s infinite;
}

.sk_w25 { width: 25%; }
.sk_w30 { width: 30%; }
.sk_w35 { width: 35%; }
.sk_w40 { width: 40%; }
.sk_w45 { width: 45%; }
.sk_w50 { width: 50%; }
.sk_w55 { width: 55%; }
.sk_w60 { width: 60%; }
.sk_w65 { width: 65%; }
.sk_w70 { width: 70%; }
.sk_w75 { width: 75%; }
.sk_w80 { width: 80%; }
.sk_w95 { width: 95%; }
.sk_center { margin-right: auto; margin-left: auto; }

.sk_lines {
  flex: 1;
  min-width: 0;
}

.sk_sq {
  flex: none;
  width: 48px;
  height: 48px;

  &.sm { width: 40px; height: 40px; }
  &.xs { width: 26px; height: 40px; }
}

/* ---------- 首页 PC ---------- */
.sk_pc_wrap {
  display: flex;
  gap: 24px;
  width: 1100px;
  max-width: 100%;
  margin: 0 auto;
}

.sk_pc_left { flex: 0 0 520px; }
.sk_pc_right { flex: 1; }

.sk_pc_banner {
  width: 100%;
  height: 280px;
  margin-bottom: 16px;
  border-radius: 12px;
}

.sk_pc_daily {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 14px;
  margin-top: 20px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 12px;
}

.sk_pc_col {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px;
  margin-bottom: 10px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 12px;
}

.sk_pc_nav {
  width: 1100px;
  max-width: 100%;
  padding: 20px;
  margin: 28px auto 0;
  background: rgba(255, 255, 255, 0.55);
  border-radius: 14px;
}

.sk_pc_nav_grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 12px;
}

.sk_nav_cell { height: 70px; }

/* ---------- 首页移动端 ---------- */
.sk_mb_tabs {
  display: flex;
  gap: 20px;
  justify-content: center;
  padding: 10px 0 16px;
}

.sk_tab_bar {
  width: 46px;
  height: 16px;
  margin: 0;
}

.sk_mb_banner {
  width: 100%;
  height: 180px;
  margin-bottom: 16px;
  border-radius: 12px;
}

.sk_mb_body { padding: 0 4px; }

.sk_mb_rows {
  padding: 14px;
  margin-bottom: 16px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 12px;
}

.sk_mb_card {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 10px 12px;
  margin-bottom: 10px;
  background: rgba(255, 255, 255, 0.6);
  border-radius: 10px;
}

/* ---------- 游戏公告 ---------- */
.sk_notice_banner {
  width: 100%;
  max-width: 1200px;
  height: 120px;
  margin: 0 auto 20px;
  border-radius: 12px;
}

.sk_notice_body {
  display: flex;
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto;
}

.sk_notice_left {
  flex: 0 0 320px;
  padding: 18px;
  background: #fff;
  border-radius: 14px;
}

.sk_notice_right {
  flex: 1;
  padding: 22px;
  background: #fff;
  border-radius: 14px;
}

.sk_notice_row {
  padding: 10px 0;
  border-bottom: 1px solid #f6ecef;
}

.sk_notice_row .sk_bar { margin-bottom: 8px; }
.sk_notice_row .sk_bar:last-child { margin-bottom: 0; }

.sk_notice_assets,
.sk_mb_assets {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 18px;
}

.sk_asset {
  height: 110px;
  border-radius: 10px;
}

.sk_mb_notice_head {
  display: flex;
  justify-content: center;
  padding: 12px 0 16px;
}

.sk_mb_notice_body {
  padding: 16px;
  background: #fff;
  border-radius: 14px;
}

.sk_mb_assets { grid-template-columns: repeat(2, 1fr); }
.sk_mb_assets .sk_asset { height: 96px; }

/* ---------- 防具图鉴 ---------- */
.sk_equip_tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.sk_chip {
  width: 72px;
  height: 30px;
  margin: 0;
  border-radius: 999px;
}

.sk_equip_grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 18px;
}

.sk_equip_card {
  padding: 10px 10px 14px;
  background: #fff;
  border: 1px solid #f0e3e8;
  border-radius: 14px;
}

.sk_equip_img {
  width: 100%;
  aspect-ratio: 200 / 390;
  margin-bottom: 12px;
  border-radius: 10px;
}

/* ---------- 装备预览 ---------- */
.sk_preview_panes {
  display: flex;
  gap: 14px;
  height: 100%;
}

.sk_preview_side {
  flex: 0 0 260px;
  padding: 16px;
  background: #fff;
  border-radius: 14px;
}

.sk_preview_stage {
  flex: 1;
  min-height: 420px;
  border-radius: 14px;
}

.sk_preview_slot {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px;
  margin-bottom: 8px;
  background: #faf7f8;
  border-radius: 10px;
}

.sk_preview_search {
  height: 34px;
  margin-bottom: 14px;
  background: #f0e3e8;
  border-radius: 999px;
}

.sk_preview_item {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 8px 4px;
  border-bottom: 1px solid #f6ecef;
}

@media (max-width: 800px) {
  .sk_equip_grid {
    grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
    gap: 10px;
  }
}

@keyframes sk_shine {
  100% { transform: translateX(100%); }
}
</style>
