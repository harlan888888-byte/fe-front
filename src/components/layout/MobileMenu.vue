<template>
  <van-popup
    :show="modelValue"
    position="right"
    :style="{ width: '50%', height: '100%' }"
    :z-index="10001"
    :duration="0.2"
    :close-on-click-overlay="true"
    @update:show="(v) => emit('update:modelValue', v)"
  >
    <div class="menu_list_box">
      <div class="ml_top">
        <span class="ml_top_title">{{ greeting }}～</span>
        <span
          v-if="userStore.isLogin"
          class="ml_top_name"
          :title="nickname"
        >{{ nickname }}</span>
        <span v-else class="ml_top_name">FEer</span>
      </div>
      <div class="ml_list_box">
        <ul class="ml_list_item">
          <li
            v-for="item in menuList"
            :key="item.path"
            class="ml_li"
          >
            <router-link :to="item.path" @click="handleClose">
              {{ item.label }}
              <span
                v-if="item.path === '/messages' && chatStore.unreadTotal > 0"
                class="mobile_message_badge"
              >{{ chatStore.unreadTotal > 99 ? '99+' : chatStore.unreadTotal }}</span>
              <span
                v-if="item.path === '/log'"
                class="mobile_log_dot"
                v-show="logUpdate"
              ></span>
            </router-link>
          </li>
          <li class="ml_li">
            <a href="javascript:;" @click.prevent="restoreAiFab">AI 助手</a>
          </li>
        </ul>

        <div class="ml_login">
          <a v-if="!userStore.isLogin" href="javascript:;" class="ml_login_a" @click.prevent="openLogin">登录</a>
          <button v-else class="ml_logout_btn" @click="handleLogout">退出登录</button>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useChatStore } from '@/stores'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useLoginModal } from '@/composables/useLoginModal'
import { useLogNotification } from '@/composables/useLogNotification'

const props = defineProps({
  modelValue: Boolean
})
const emit = defineEmits(['update:modelValue'])

const router = useRouter()
const userStore = useUserStore()
const chatStore = useChatStore()
const { open: openLogin } = useLoginModal()
const { logUpdate, checkLogUpdate } = useLogNotification()

const menuList = [
  { label: '首页', path: '/tool' },
  { label: 'fe专题区', path: '/feztheme' },
  { label: '技能模拟器', path: '/index' },
  { label: '小镇公告', path: '/notice' },
  { label: '游戏公告', path: '/game_notice' },
  { label: '站内消息', path: '/messages' },
  { label: '小镇日志', path: '/log' },
  { label: '小镇活动', path: '/town_activities' },
  { label: '直播间', path: '/live' },
  { label: '联系校长', path: '/message' },
  { label: '热门问题', path: '/question_answer' }
]

// 昵称：优先昵称，其次用户名
const nickname = computed(() => userStore.nickname || userStore.username || '')

// 根据当前时间显示问候语
const greeting = computed(() => {
  const h = new Date().getHours()
  if (h < 5) return '夜深了'
  if (h < 9) return '早上好'
  if (h < 12) return '上午好'
  if (h < 14) return '中午好'
  if (h < 18) return '下午好'
  if (h < 23) return '晚上好'
  return '夜深了'
})

const handleClose = () => emit('update:modelValue', false)

// 找回被长按隐藏的 AI 悬浮按钮
const restoreAiFab = () => {
  try {
    window.localStorage.removeItem('ai_fab_hidden')
  } catch (e) {
    // 忽略存储异常
  }
  window.dispatchEvent(new Event('ai-fab-restore'))
  handleClose()
  ElMessage.success('AI 助手图标已重新显示')
}

// 每次打开移动端菜单时刷新一次日志红点状态
watch(
  () => props.modelValue,
  (open) => {
    if (open) checkLogUpdate()
  }
)

const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '退出',
      cancelButtonText: '取消',
      type: 'warning'
    })
  } catch (e) {
    // 取消则不处理
    return
  }
  handleClose()
  await userStore.logout()
  ElMessage.success('已退出登录')
}
</script>

<style lang="scss" scoped>
.menu_list_box {
  height: 100%;
  background: #fff;
  display: flex;
  flex-direction: column;
}
.ml_top {
  flex-shrink: 0;
  padding: 16px;
  background: var(--primary-color);
  color: #fff;
  display: flex;
  align-items: baseline;
  gap: 2px;
  min-width: 0;
  font-size: 15px;
  font-weight: bold;
}

.ml_top_title {
  flex-shrink: 0;
}

/* 问候语与昵称同一行、同字号同字重，昵称超出则省略 */
.ml_top_name {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ml_list_box {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 列表单独滚动，登录/退出固定在底部 */
.ml_list_item {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  list-style: none;
  padding: 0 12px 12px;
  margin: 0;
}

.ml_li {
  border-bottom: 1px solid #f0f0f0;

  a {
    display: flex;
    align-items: center;
    padding: 12px 8px;
    color: #333;
    text-decoration: none;
    font-size: 15px;
  }
}

/* 小镇日志红点：紧贴文字右外侧上方 */
.mobile_log_dot {
  position: relative;
  top: -5px;
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-left: 4px;
  vertical-align: middle;
  background: #ff4757;
  border-radius: 50%;
  animation: mobile-dot-pulse 1.5s infinite;
}

@keyframes mobile-dot-pulse {
  0%,
  100% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }
}

/* 站内信息未读角标：flex 居中，数字在圆心、整体与文字居中对齐 */
.mobile_message_badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  margin-left: 6px;
  padding: 0 4px;
  border-radius: 8px;
  background: #fb7299;
  color: #fff;
  font-size: 11px;
  line-height: 1;
  text-align: center;
  box-sizing: border-box;
}

.ml_login {
  flex-shrink: 0;
  padding: 12px;
  border-top: 1px solid #f0f0f0;
  background: #fff;
  text-align: center;

  .ml_login_a {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 8px 24px;
    background: var(--primary-color);
    color: #fff;
    border-radius: 20px;
    text-decoration: none;
  }

  .ml_logout_btn {
    display: block;
    width: 100%;
    box-sizing: border-box;
    padding: 8px 24px;
    font-size: 14px;
    color: var(--primary-color);
    background: #fff;
    border: 1px solid var(--primary-color);
    border-radius: 20px;
    cursor: pointer;
  }

  .ml_logout_btn:active {
    background: #fff0f5;
  }
}
</style>
