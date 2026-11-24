<template>
  <div class="auth_page">
    <div class="logo_nav" @click="goHome">
      <img src="/static/img/tool/index/logo.png" alt="" title="樱花小镇首页" />
    </div>
    <div class="auth_card">
      <LoginForm :embedded="false" />
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import LoginForm from '@/components/auth/LoginForm.vue'

const router = useRouter()
const goHome = () => router.push('/tool')
</script>

<style scoped lang="scss">
@import '@/styles/auth.scss';
</style>
