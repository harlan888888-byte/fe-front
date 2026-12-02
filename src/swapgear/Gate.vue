<template>
  <AccessGate v-if="!granted" @granted="onGranted" />
  <component :is="workComp" v-else-if="workComp" />
</template>

<script setup>
import { ref, shallowRef } from 'vue'
import AccessGate from '@/views/swapgear/AccessGate.vue'

// 权限校验通过后才动态加载换装台本体：未授权用户不会下载换装台代码
const granted = ref(false)
const workComp = shallowRef(null)

const onGranted = async () => {
  if (granted.value && workComp.value) {
    return
  }
  granted.value = true
  try {
    const mod = await import('@/views/swapgear/Index.vue')
    workComp.value = mod.default
  } catch (e) {
    granted.value = false
    ElMessage.error('换装台加载失败，请刷新页面重试')
  }
}
</script>
