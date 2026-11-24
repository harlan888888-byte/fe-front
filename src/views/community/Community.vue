<template>
  <div class="index_div">
    <div class="logo_div">
      <img class="logo_img" src="/static/img/index/fe_logo.ico" alt="" title="返回首页" @click="goHome">
    </div>
    <div class="development_tip_text_div">
      <p class="development_tip_text">：作者在马不停蹄地开发ing~~敬请期待<br></p>
      <p class="finish_btn" @click="goHome">-_-| 好的朕知道了！搞快点！（返回首页）</p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const goHome = () => router.push('/tool')
</script>

<style scoped lang="scss">
@import '@/styles/legacy/community.scss';
</style>
