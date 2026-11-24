<template>
  <div v-if="loading || !hasMore" class="load_more_tip">
    <template v-if="loading">
      <span class="lm_spinner"></span>
      <span>{{ loadingText }}</span>
    </template>
    <template v-else>
      <span class="lm_end_line"></span>
      <span>{{ endText }}</span>
      <span class="lm_end_line"></span>
    </template>
  </div>
</template>

<script setup>
defineProps({
  loading: { type: Boolean, default: false },
  hasMore: { type: Boolean, default: true },
  loadingText: { type: String, default: '加载中...' },
  endText: { type: String, default: '没有更多了' }
})
</script>

<style scoped>
.load_more_tip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  flex-basis: 100%;
  grid-column: 1 / -1;
  padding: 14px 0 18px;
  color: #909399;
  font-size: 13px;
  line-height: 18px;
}
.lm_spinner {
  width: 14px;
  height: 14px;
  border: 2px solid #dcdfe6;
  border-top-color: #409eff;
  border-radius: 50%;
  animation: lm_rotate 0.7s linear infinite;
}
.lm_end_line {
  width: 28px;
  height: 1px;
  background: #dcdfe6;
}
@keyframes lm_rotate {
  to {
    transform: rotate(360deg);
  }
}
</style>
