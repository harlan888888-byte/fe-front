<template>
  <!--
    图片预览组件（照搬 scroll 项目的实现方式）：
    用 Vant <van-image-preview> 组件（模板式、teleport 到 body），而不是 showImagePreview 函数调用。
    调整：
      1. 在屏幕顶部显示当前图片名称（cover 插槽 + 固定定位）。
      2. 打开时绑定返回键（useOverlayBack），按手机返回键只关闭预览，不离开页面。
  -->
  <!--
    注意：这里不能用 v-if="show"。
    Vant 内部 active 初值为 0，靠 mounted 后的 watch(show) 才把 startPosition 同步过去并派发 change；
    如果组件在 show=true 时才创建，这个 watch 不会触发，内部索引就停在 0，
    导致从第 2 张反向滑到第 1 张时 Vant 认为索引没变、不派发 change，标题不更新。
  -->
  <van-image-preview
    v-model:show="show"
    :images="imageUrls"
    :start-position="startPosition"
    teleport="body"
    show-indicators
    :show-index="false"
    :loop="false"
    :close-on-click-image="true"
    :close-on-click-overlay="true"
    @change="onChange"
  >
    <template #cover>
      <div v-if="currentName" class="ip-name-bar">
        <span class="ip-name-bar__text">{{ currentName }}</span>
      </div>
    </template>
  </van-image-preview>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useOverlayBack } from '@/composables/useOverlayBack'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  // 支持字符串数组，或 [{ url/src, name }] 数组
  images: { type: Array, default: () => [] },
  startPosition: { type: Number, default: 0 },
  // 可选：单独传入名称数组；不传则从 images 的 name 字段取
  names: { type: Array, default: () => [] }
})

const emit = defineEmits(['update:modelValue', 'change', 'close'])

// v-model:show 代理
const show = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})

// 归一化图片地址数组（Vant 只接收字符串）
const imageUrls = computed(() =>
  props.images
    .map((it) => (typeof it === 'string' ? it : it?.url || it?.src || ''))
    .filter(Boolean)
)

// 名称数组：优先用 props.names，否则取 images 里的 name / assets_name
const namesArr = computed(() => {
  if (props.names && props.names.length) return props.names
  return props.images.map((it) =>
    typeof it === 'object' && it ? it.name || it.assets_name || '' : ''
  )
})

const activeIndex = ref(props.startPosition)
const currentName = computed(
  () => namesArr.value[activeIndex.value] || ''
)

const onChange = (idx) => {
  activeIndex.value = idx
  emit('change', idx)
}

// ===== 返回键：打开预览时压入一条历史，返回手势/返回键只关闭预览，不离开页面 =====
useOverlayBack(show, () => { show.value = false })

watch(show, (v) => {
  if (v) activeIndex.value = props.startPosition
})
</script>

<!--
  全局样式（非 scoped）：
  <van-image-preview> teleport 到 body，scoped 样式命中不到，必须全局。
  以下规则照搬 scroll 项目 src/styles/vue-common.css 中图片预览相关部分，
  保证：swipe 宽度 = 屏宽、图片 flex 居中、深色背景、指示器换行、防浏览器手势冲突。
  .van-image-preview 仅在移动端预览打开时才渲染，不影响 PC 端。
-->
<style lang="scss">
.van-image-preview {
  touch-action: none;
  /* 高于 Element Plus 全局浮层层级（.el-overlay 为 99999998），避免被公告弹窗遮挡 */
  z-index: 2147483646 !important;
}
.van-image-preview .van-swipe,
.van-image-preview .van-swipe__track {
  touch-action: none;
}
.van-image-preview .van-swipe-item,
.van-image-preview__swipe-item {
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  background: #000;
}
.van-image-preview__image {
  touch-action: none;
}
/* 抵消 fe 全局移动端 `img { width: 100% }` 对预览图的潜在影响，回归 Vant 原生 contain 表现 */
.van-image-preview__image,
.van-image-preview__image img {
  max-width: 100%;
  max-height: 100%;
}
.van-image-preview .van-swipe__indicators {
  display: flex !important;
  flex-wrap: wrap !important;
  width: 90% !important;
  left: 5% !important;
  transform: none !important;
  bottom: 16px !important;
  row-gap: 6px;
  column-gap: 2px;
  justify-content: center;
}
/* cover 容器不阻挡图片点击 */
.van-image-preview__cover {
  pointer-events: none;
}
/* 图片名称条：固定在屏幕顶部（留刘海/状态栏安全距离） */
.ip-name-bar {
  position: fixed;
  top: calc(env(safe-area-inset-top, 0px) + 8px);
  left: 0;
  right: 0;
  z-index: 2147483647;
  pointer-events: none;
  text-align: center;
  padding: 0 16px;
  box-sizing: border-box;
}
.ip-name-bar__text {
  display: inline-block;
  max-width: 100%;
  padding: 4px 12px;
  color: #fff;
  font-size: 15px;
  line-height: 1.4;
  background: rgba(0, 0, 0, 0.45);
  border-radius: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
