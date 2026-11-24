<template>
  <div class="main">
    <div class="top_img">
      <img src="/static/img/tool/index/tool_bg_230131.png" alt="">
    </div>

    <div class="sub_box">
      <div class="main_big_title">游戏公告订阅</div>
      <div class="main_title">订阅后，当官方游戏公告更新时会第一时间发送到您的邮箱 ~</div>
      <div class="main_need">（订阅的接收方式统一使用小镇的个人账号注册邮箱，所以订阅前请先登录并确保您的邮箱能正常接收！）<br /></div>
      <div class="sub_btn_box">
        <div
          class="sub_btn"
          :class="{ del: isSubscribed }"
          :title="isSubscribed ? '取消订阅' : '订阅'"
          @click="toggleSub"
        >
          <el-icon v-if="loading" class="is-loading"><Loading /></el-icon>
          <span v-else>{{ isSubscribed ? '我不想订阅了! > n <' : '给我安排上！= v =' }}</span>
        </div>
      </div>

      <div class="sub_error_tip">（订阅后，若游戏公告更新时您的邮箱正常无法接收，请联系校长）</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Loading } from '@element-plus/icons-vue'
import request from '@/utils/request'
import { useUserStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'

const userStore = useUserStore()
const { open: openLogin } = useLoginModal()
const isSubscribed = ref(false)
const loading = ref(true)

const query = async (type) => {
  try {
    const res = await request.post(
      '/game_notice/game_notice_sub',
      {
        ud: userStore.userId,
        un: userStore.username,
        type
      },
      // 未登录时不要强制跳转登录页，交给页面弹登录组件
      { skipAuthRedirect: true }
    )
    return res.data
  } catch (e) {
    return e?.response?.status === 401 ? 'not_login' : ''
  }
}

const init = async () => {
  loading.value = true
  try {
    const res = await query('query')
    if (res === 'not_login') {
      isSubscribed.value = false
      // 未登录不跳转登录页，直接在本页弹出登录组件
      openLogin({
        tip: '登录后才能订阅游戏公告',
        onSuccess: () => init()
      })
    } else {
      isSubscribed.value = res === 'sub'
    }
  } finally {
    loading.value = false
  }
}

const toggleSub = async () => {
  if (loading.value) return
  if (!userStore.isLogin) {
    openLogin({
      tip: '请先登录再订阅游戏公告',
      onSuccess: () => toggleSub()
    })
    return
  }
  loading.value = true
  const type = isSubscribed.value ? 'del' : 'add'
  const res = await query(type)
  if (res === 'true') {
    ElMessage.success(isSubscribed.value ? '已取消订阅' : '成功订阅！')
  } else {
    ElMessage.error('订阅失败...请稍后重试或联系校长 >_<')
  }
  await init()
}

onMounted(() => {
  init()
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/game_notice_sub.scss';
</style>
