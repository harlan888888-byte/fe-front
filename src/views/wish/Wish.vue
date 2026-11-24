﻿<template>
  <div class="index_div">
    <div class="logo_div">
      <img class="logo_img" src="/static/img/index/fe_logo1.ico" alt="返回首页" title="返回首页" @click="goHome">
    </div>

    <div class="main_div">
      <div class="message_top_text">
        <div class="wish_title">我的心愿单</div>
        <div class="wish_period" @click="openMyWishDialog">我的心愿记录</div>
      </div>

      <div
        ref="messageContentRef"
        class="message_content"
        contenteditable="true"
        @click="handleContentClick(0)"
        @keyup="handleContentKeyup"
      ></div>
      <div
        ref="messageContent2Ref"
        class="message_content2"
        contenteditable="true"
        @click="handleContentClick(1)"
      ></div>
      <div class="message_time" contenteditable="false" v-html="messageTimeText"></div>

      <div class="message_bottom">
        <div class="wish_wall_btn" @click="goWishWall">
          <div class="wish_wall_btn_text">前往心愿墙</div>
          <div class="m_wish_wall_btn_text">心愿墙</div>
        </div>
        <div class="send_btn" @click="handleSendWish">
          <div class="send_btn_text">发送心愿</div>
        </div>
        <div class="empty_btn" @click="emptyContent">
          <div class="empty_btn_text">清空内容</div>
          <div class="m_empty_btn_text">清空</div>
        </div>
      </div>
    </div>

    <el-dialog
      v-model="myWishVisible"
      title="我的心愿记录"
      width="580px"
      append-to-body
      class="my-wish-dialog"
    >
      <div class="my_wish_list">
        <div v-if="myWishLoading" class="my_wish_tip">加载中...</div>
        <template v-else>
          <div
            v-for="(item, idx) in myWishList"
            :key="item.wish_id || idx"
            class="my_wish_item"
          >
            <div class="my_wish_head">
              <span class="my_wish_period">第{{ item.wish_period }}期</span>
              <span class="my_wish_time">{{ item.send_time }}</span>
            </div>
            <div class="my_wish_label">心愿内容</div>
            <div class="my_wish_text" v-html="item.wish_text"></div>
            <template v-if="item.wish_prop">
              <div class="my_wish_label">心愿装备</div>
              <div class="my_wish_text" v-html="item.wish_prop"></div>
            </template>
            <div v-if="item.gift" class="my_wish_gift">中奖：{{ item.gift }}</div>
          </div>
          <div v-if="!myWishList.length" class="my_wish_tip">暂无心愿记录</div>
        </template>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { getAllMyWish, sendWish } from '@/api/wish'
import { getCurrentTime } from '@/utils/legacy'

const router = useRouter()
const userStore = useUserStore()
const { open: openLogin } = useLoginModal()

const messageContentRef = ref(null)
const messageContent2Ref = ref(null)
const messageTimeText = ref('')

const myWishVisible = ref(false)
const myWishLoading = ref(false)
const myWishList = ref([])

const initText = [
  '心愿精灵在环球旅行ing...',
  '有事请在Beeee一声后留言~'
]

const handleContentClick = (index) => {
  const el = index === 0 ? messageContentRef.value : messageContent2Ref.value
  if (el && el.innerText === initText[index]) {
    el.innerText = ''
  }
  const otherEl = index === 0 ? messageContent2Ref.value : messageContentRef.value
  if (otherEl && otherEl.innerText === '') {
    otherEl.innerText = initText[index === 0 ? 1 : 0]
  }
}

const handleContentKeyup = () => {
  const el = messageContentRef.value
  if (el && el.innerText.length > 2000) {
    ElMessage.warning('亲，最多只能输入2000个文字哦~')
    el.innerText = el.innerText.substring(0, 2000)
  }
}

const emptyContent = () => {
  if (messageContentRef.value) messageContentRef.value.innerText = initText[0]
  if (messageContent2Ref.value) messageContent2Ref.value.innerText = initText[1]
}

const goHome = () => router.push('/tool')
const goWishWall = () => router.push('/wish_wall')

const needLogin = () => {
  if (!userStore.isLogin) {
    openLogin({
      tip: '请先登录再发送心愿',
      onSuccess: () => handleSendWish()
    })
    return false
  }
  return true
}

const handleSendWish = async () => {
  if (!needLogin()) return

  const content = messageContentRef.value?.innerText || ''
  const content2 = messageContent2Ref.value?.innerText || ''

  if (content.length < 10) {
    ElMessage.warning('亲，太短啦！至少要输入10个文字哦~')
    return
  }
  if (content.length > 2000 || content2.length > 2000) {
    ElMessage.warning('亲，太长啦！最多只能输入2000个文字哦~')
    if (messageContentRef.value) messageContentRef.value.innerText = content.substring(0, 2000)
    if (messageContent2Ref.value) messageContent2Ref.value.innerText = content2.substring(0, 2000)
    return
  }
  if (content === initText[0] || content === '' || content2 === initText[1] || content2 === '') {
    ElMessage.warning('亲，您还没输入心愿内容或心愿装备哦~')
    return
  }

  ElMessage.info('心愿精灵出了个差，暂时还无法许愿噢 >-< 回归后会第一时间在群里通知你~')

  // 原始代码中发送逻辑被注释，保留接口引入以便后续启用
  // try {
  //   await sendWish({
  //     username: userStore.username,
  //     wish_text: content,
  //     wish_prop: content2,
  //     send_time: getCurrentTime()
  //   })
  //   ElMessage.success('心愿发送成功，祝您所得皆所愿，所遇皆所求~')
  // } catch (e) {
  //   ElMessage.error('服务器出了点差~请重新上传心愿或联系校长！')
  // }
}

// 页面无需登录也能进入（未登录时弹登录窗，而非跳转登录页）
const loadWishInfo = () => {
  messageTimeText.value = '心愿精灵出差啦，回归后会第一时间在群里通知大家 ~~ 非常感谢大家一路以来的支持，希望在2025年里大家许下的心愿都能一一实现。祝愿所有FEer所愿皆所得，所念皆所愿，所期皆所念，所念皆星河！'
}

const openMyWishDialog = async () => {
  if (!userStore.isLogin) {
    openLogin({ tip: '请先登录查看心愿记录' })
    return
  }
  myWishVisible.value = true
  myWishLoading.value = true
  try {
    const res = await getAllMyWish()
    myWishList.value = Array.isArray(res.data) ? res.data : []
  } catch (e) {
    myWishList.value = []
  } finally {
    myWishLoading.value = false
  }
}

const handleDocumentClick = (e) => {
  const target = e.target
  if (
    messageContentRef.value?.contains(target) ||
    messageContent2Ref.value?.contains(target) ||
    target.closest('.empty_btn')
  ) {
    return
  }
  if (messageContentRef.value && messageContentRef.value.innerText === '') {
    messageContentRef.value.innerText = initText[0]
  }
  if (messageContent2Ref.value && messageContent2Ref.value.innerText === '') {
    messageContent2Ref.value.innerText = initText[1]
  }
}

onMounted(async () => {
  await nextTick()
  if (messageContentRef.value) messageContentRef.value.innerText = initText[0]
  if (messageContent2Ref.value) messageContent2Ref.value.innerText = initText[1]
  loadWishInfo()
  // 未登录进入写心愿页时，直接弹出登录窗口，不跳转登录页
  if (!userStore.isLogin) {
    openLogin({ tip: '请先登录再许下心愿' })
  }
  document.addEventListener('click', handleDocumentClick)
})

onUnmounted(() => {
  document.removeEventListener('click', handleDocumentClick)
})
</script>

<style scoped lang="scss">
@import '@/styles/legacy/wish.scss';
</style>

<!-- 弹窗会 teleport 到 body，scoped 样式命中不到，弹窗外壳样式写在这里 -->
<style lang="scss">
.el-overlay .my-wish-dialog {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.18) !important;
}

.el-overlay .my-wish-dialog .el-dialog__header {
  padding: 22px 26px 16px;
  margin-right: 0;
  background: linear-gradient(135deg, #fff1f7 0%, #fdf6fb 100%);
  border-bottom: 1px solid rgba(244, 156, 195, 0.18);
}

.el-overlay .my-wish-dialog .el-dialog__title {
  font-size: 18px;
  font-weight: 600;
  color: #e8558f;
  letter-spacing: 1px;
}

.el-overlay .my-wish-dialog .el-dialog__body {
  padding: 18px 22px 22px;
}

@media screen and (max-width: 800px) {
  .el-overlay .my-wish-dialog {
    width: 92% !important;
    margin-top: 4vh !important;
  }

  .el-overlay .my-wish-dialog .el-dialog__header {
    padding: 14px 18px 10px;
  }

  .el-overlay .my-wish-dialog .el-dialog__body {
    padding: 12px 14px 16px;
    max-height: 74vh;
    overflow-y: auto;
  }
}
</style>
