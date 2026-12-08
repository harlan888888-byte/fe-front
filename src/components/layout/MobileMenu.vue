<template>
  <van-popup
    :show="modelValue"
    position="right"
    :style="{ width: '84%', maxWidth: '380px', height: '100%' }"
    :z-index="10001"
    :duration="0.2"
    :close-on-click-overlay="true"
    @update:show="(v) => emit('update:modelValue', v)"
  >
    <div class="menu_list_box">
      <div class="ml_top">
        <span class="ml_avatar" title="进入个人中心" @click="goProfile">
          <img v-if="avatarUrl" :src="avatarUrl" alt="头像" />
          <el-icon v-else><UserFilled /></el-icon>
        </span>
        <span class="ml_top_text">
          <span class="ml_greet">{{ greeting }}～</span>
          <span class="ml_top_name" :title="nickname">{{ userStore.isLogin ? nickname : 'FEer' }}</span>
        </span>
      </div>
      <div class="ml_list_box">
        <section v-for="group in menuGroups" :key="group.title" class="ml_group">
          <h4 class="ml_group_head">{{ group.title }}</h4>
          <ul class="ml_grid">
            <li
              v-for="item in group.items"
              :key="item.ai ? '__ai' : item.path"
              class="ml_cell"
            >
              <a v-if="item.ai" href="javascript:;" class="ml_item" @click.prevent="restoreAiFab">
                <span class="ml_icon"><el-icon><component :is="item.icon" /></el-icon></span>
                <span class="ml_label">{{ item.label }}</span>
              </a>
              <a
                v-else
                :href="router.resolve(item.path).href"
                class="ml_item"
                @click.prevent="goPath(item.path)"
              >
                <span class="ml_icon">
                  <el-icon><component :is="item.icon" /></el-icon>
                  <span
                    v-if="item.path === '/messages' && chatStore.unreadTotal > 0"
                    class="mobile_message_badge"
                  >{{ chatStore.unreadTotal > 99 ? '99+' : chatStore.unreadTotal }}</span>
                  <span
                    v-if="item.path === '/log'"
                    class="mobile_log_dot"
                    v-show="logUpdate"
                  ></span>
                </span>
                <span class="ml_label">{{ item.label }}</span>
              </a>
            </li>
          </ul>
        </section>
      </div>

      <div class="ml_login">
        <a v-if="!userStore.isLogin" href="javascript:;" class="ml_login_a" @click.prevent="openLogin">
          <el-icon><UserFilled /></el-icon>登录
        </a>
        <a
          v-else
          :href="router.resolve('/profile').href"
          class="ml_profile_btn"
          @click.prevent="goPath('/profile')"
        >
          <el-icon><UserFilled /></el-icon>个人中心
        </a>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
import { computed, markRaw, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore, useChatStore } from '@/stores'
import {
  HomeFilled,
  Compass,
  Cpu,
  MagicStick,
  Bell,
  Notification,
  Promotion,
  ChatDotRound,
  Notebook,
  Calendar,
  VideoCamera,
  Message,
  QuestionFilled,
  UserFilled,
  Link
} from '@element-plus/icons-vue'
import { FEZ_PAGE_META } from '@/config/fezHomePages'
import { loadSiteMenu, mobileMenuGroups } from '@/config/siteMenu'
import { resolveIcon } from '@/config/navIcons'
import { useLoginModal } from '@/composables/useLoginModal'
import { useLogNotification } from '@/composables/useLogNotification'
import { useOverlayBack } from '@/composables/useOverlayBack'

const props = defineProps({
  modelValue: Boolean
})
const emit = defineEmits(['update:modelValue'])

const router = useRouter()
const userStore = useUserStore()
const chatStore = useChatStore()
const { open: openLogin } = useLoginModal()
const { logUpdate, checkLogUpdate } = useLogNotification()

// 打开时压入一条历史记录：手机返回键/左滑返回只关闭侧边栏
const menuVisible = computed({
  get: () => props.modelValue,
  set: (v) => emit('update:modelValue', v)
})
const overlay = useOverlayBack(menuVisible)

// 点击页面入口：先出侧边栏的栈，再用 replace 让新页面顶替这条历史记录
const goPath = (path) => {
  // 点击的是当前页面入口：不做跳转，只关闭侧边栏（按返回键语义消费掉侧边栏那条历史）
  if (router.currentRoute.value.path === path) {
    emit('update:modelValue', false)
    return
  }
  overlay.closeForNavigate()
  emit('update:modelValue', false)
  router.replace(path)
}

// 专题区页面入口沿用专题区导航同一套图标，其余项使用下面声明的图标
const pageIcon = (path, fallback) => markRaw(FEZ_PAGE_META[path]?.icon || fallback)

// 静态兜底：后台菜单配置接口失败或尚未返回时使用
const fallbackGroups = [
  {
    title: '常用功能',
    items: [
      { label: '首页', path: '/tool', icon: pageIcon('/tool', HomeFilled) },
      { label: 'fe专题区', path: '/feztheme', icon: pageIcon('/feztheme', Compass) },
      { label: '技能模拟器', path: '/index', icon: pageIcon('/index', Cpu) },
      { label: '游戏公告', path: '/game_notice', icon: pageIcon('/game_notice', Notification) },
      { label: 'AI 助手', ai: true, icon: markRaw(MagicStick) }
    ]
  },
  {
    title: '公告资讯',
    items: [
      { label: '小镇公告', path: '/notice', icon: pageIcon('/notice', Bell) },
      { label: '公告订阅', path: '/game_notice_sub', icon: pageIcon('/game_notice_sub', Promotion) },
      { label: '小镇日志', path: '/log', icon: pageIcon('/log', Notebook) }
    ]
  },
  {
    title: '社区互动',
    items: [
      { label: '站内消息', path: '/messages', icon: pageIcon('/messages', ChatDotRound) },
      { label: '小镇活动', path: '/town_activities', icon: pageIcon('/town_activities', Calendar) },
      { label: '直播间', path: '/live', icon: pageIcon('/live', VideoCamera) },
      { label: '联系校长', path: '/message', icon: pageIcon('/message', Message) },
      { label: '热门问题', path: '/question_answer', icon: pageIcon('/question_answer', QuestionFilled) }
    ]
  }
]

// 后台配置优先：移动端侧边菜单的板块名、入口名称与图标都可在后台维护
const menuGroups = computed(() => {
  const groups = mobileMenuGroups.value
  if (!groups.length) return fallbackGroups
  return groups.map((group) => ({
    title: group.title,
    items: group.items.map((item) => {
      const isAi = item.href === 'ai'
      return {
        label: item.name,
        path: isAi ? '' : item.href,
        ai: isAi,
        icon: item.iconComp || pageIcon(isAi ? '' : item.href, Link)
      }
    })
  }))
})

onMounted(() => {
  loadSiteMenu()
})

// 昵称：优先昵称，其次用户名
const nickname = computed(() => userStore.nickname || userStore.username || '')

// 头像：后台存的是相对路径（img/avatar/xxx.png）
const avatarUrl = computed(() => (userStore.headImage ? '/static/' + userStore.headImage : ''))

// 点击头像进入个人中心，未登录先唤起登录
const goProfile = () => {
  if (!userStore.isLogin) {
    openLogin()
    return
  }
  goPath('/profile')
}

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

// 找回 AI 悬浮按钮，并直接打开聊天窗口
const restoreAiFab = () => {
  try {
    window.localStorage.removeItem('ai_fab_hidden')
  } catch (e) {
    // 忽略存储异常
  }
  window.dispatchEvent(new Event('ai-fab-restore'))

  const depth = Number(window.history.state?.__overlayDepth) || 0
  if (depth > 0) {
    // 把侧边栏压入的那条历史记录直接改写成 AI 会话记录：
    // 返回键只关闭 AI 窗口，不会多退一页
    overlay.closeForNavigate()
    try {
      window.history.replaceState({ aiChat: true }, '', window.location.href)
    } catch (e) {
      // 忽略不支持的环境
    }
  }
  handleClose()
  window.dispatchEvent(new Event('ai-chat-open'))
}

// 每次打开移动端菜单时刷新一次日志红点状态
watch(
  () => props.modelValue,
  (open) => {
    if (open) checkLogUpdate()
  }
)
</script>

<style lang="scss" scoped>
.menu_list_box {
  height: 100%;
  background: #f4f5f8;
  display: flex;
  flex-direction: column;
}

/* 顶部用户信息 */
.ml_top {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 20px 14px;
  min-width: 0;
}

.ml_avatar {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  cursor: pointer;
  background: linear-gradient(135deg, #ff9ec7, #ef6aa2);
  color: #fff;
  font-size: 22px;
  box-shadow: 0 6px 16px rgba(239, 106, 162, 0.35);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
}

.ml_top_text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ml_greet {
  font-size: 12px;
  color: #8a8a99;
}

.ml_top_name {
  font-size: 17px;
  font-weight: 600;
  color: #26262f;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 分组卡片区域单独滚动，登录按钮固定在底部 */
.ml_list_box {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 4px 14px 8px;
}

.ml_group {
  background: #fff;
  border-radius: 18px;
  padding: 14px 10px 6px;
  margin-bottom: 12px;
  box-shadow: 0 6px 18px rgba(31, 35, 51, 0.06);
}

.ml_group_head {
  margin: 0 8px 8px;
  font-size: 13px;
  font-weight: 600;
  color: #3a3a46;
  letter-spacing: 0.5px;
}

.ml_grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.ml_cell {
  min-width: 0;
}

/* 图标在上、文字在下；点击不做跳转反馈外的额外样式 */
.ml_item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 10px 2px 12px;
  border-radius: 12px;
  color: #333;
  text-decoration: none;

  &:active {
    background: #f6f6f9;
  }
}

.ml_icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 23px;
  color: #34343f;
  line-height: 1;
}

.ml_label {
  font-size: 12px;
  color: #45454f;
  text-align: center;
  line-height: 1.2;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* 小镇日志红点：图标右上角 */
.mobile_log_dot {
  position: absolute;
  top: -2px;
  right: -4px;
  width: 7px;
  height: 7px;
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

/* 站内信息未读角标：图标右上角 */
.mobile_message_badge {
  position: absolute;
  top: -6px;
  right: -12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 8px;
  background: #fb7299;
  color: #fff;
  font-size: 10px;
  line-height: 1;
  text-align: center;
  box-sizing: border-box;
}

.ml_login {
  flex-shrink: 0;
  padding: 10px 16px calc(14px + env(safe-area-inset-bottom));
  text-align: center;

  .ml_login_a,
  .ml_profile_btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    box-sizing: border-box;
    height: 46px;
    font-size: 15px;
    color: #fff;
    background: linear-gradient(135deg, #ff9ec7, #ef6aa2);
    border-radius: 14px;
    text-decoration: none;
    box-shadow: 0 8px 20px rgba(239, 106, 162, 0.32);
  }

  .ml_login_a:active,
  .ml_profile_btn:active {
    background: linear-gradient(135deg, #f78ab8, #e2538b);
  }

  .el-icon {
    font-size: 17px;
  }
}
</style>
