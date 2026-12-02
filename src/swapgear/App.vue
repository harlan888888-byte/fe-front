<template>
  <el-config-provider :locale="zhCn" :message="messageConfig">
    <router-view />
    <!-- 全局登录弹窗单例：换装台独立入口不加载主站 App，需要自己挂一份 -->
    <LoginModal />
  </el-config-provider>
</template>

<script setup>
import { onMounted, reactive } from 'vue'
import { ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import LoginModal from '@/components/auth/LoginModal.vue'
import { useUserStore } from '@/stores'

const messageConfig = reactive({ offset: 80 })
const userStore = useUserStore()

onMounted(() => {
  // 用 HttpOnly Cookie 恢复登录态（access token 仅存内存）
  userStore.bootstrap()
})
</script>
