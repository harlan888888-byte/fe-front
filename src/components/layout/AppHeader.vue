<template>
  <!-- 移动端顶部栏 -->
  <div class="m_top_bar" v-if="isMobile">
    <div class="logo_nav" @click="goHome">
      <img src="/static/img/tool/index/logo.png" alt="">
    </div>
    <div class="m_top_right">
      <ThemeToggle v-if="route.path !== '/tool'" class="m_theme_toggle" />
      <div class="m_avatar" :class="{ has_image: !!userStore.headImage }" title="个人中心" @click="goProfile">
        <img v-if="userStore.headImage" :src="'/static/' + userStore.headImage" alt="个人中心">
        <span v-else-if="userStore.isLogin" class="m_avatar_text">{{ avatarInitial }}</span>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <circle cx="12" cy="8.5" r="3.6" />
          <path d="M4.5 20c0-3.6 3.4-5.8 7.5-5.8s7.5 2.2 7.5 5.8" />
        </svg>
      </div>
      <div class="menu_logo_nav" @click="emit('open-mobile')">
        <img src="/static/img/common/menu.svg" alt="">
      </div>
    </div>
  </div>

  <!-- PC端顶部导航 -->
  <template v-else>
    <div class="logo_nav" title="樱花小镇首页" @click="goHome">
      <img src="/static/img/tool/index/logo.png" alt="">
    </div>
    <ul class="top_menu">
      <li class="login" @mouseenter="showLoginMenu = true" @mouseleave="showLoginMenu = false">
        <a v-if="!userStore.isLogin" href="javascript:;" class="login_a" @click.prevent="openLogin">登录</a>
        <template v-else>
          <div class="login_avatar" :class="{ has_image: !!userStore.headImage }" title="个人中心" @click="goProfile(); showLoginMenu = false">
            <img v-if="userStore.headImage" :src="'/static/' + userStore.headImage" alt="头像">
            <span v-else class="login_avatar_text">{{ avatarInitial }}</span>
          </div>
          <!-- 面板内任意点击都收起 -->
          <div class="login_nav" v-show="showLoginMenu" @click="showLoginMenu = false">
            <img
              v-if="userStore.headImage"
              class="login_menu_head"
              :src="'/static/' + userStore.headImage"
              alt="头像"
              @click="goProfile"
            >
            <span v-else class="login_menu_head login_menu_head_text" @click="goProfile">{{ avatarInitial }}</span>
            <div class="login_menu_name" @click="goProfile">
              {{ userStore.nickname || userStore.username }}
            </div>
            <div class="login_menu_links">
              <router-link class="login_menu_link" to="/profile">个人中心</router-link>
              <span class="login_menu_split"></span>
              <a class="login_menu_link" @click="handleLogout">退出</a>
            </div>
          </div>
        </template>
      </li>

      <li class="tool" :class="{ active: isNavActive(['/tool']) }">
        <router-link to="/tool">首页</router-link>
      </li>

      <li class="feztheme" :class="{ active: isFezTheme }">
        <router-link to="/feztheme">fe专题区</router-link>
      </li>

      <li class="skill" :class="{ active: isNavActive(['/index', '/skill']) }">
        <router-link to="/index">技能模拟器</router-link>
      </li>

      <li class="notice" :class="{ active: isNavActive(['/game_notice', '/game_notice_sub']) }" @mouseenter="showNoticeMenu = true" @mouseleave="showNoticeMenu = false">
        <router-link to="/game_notice">游戏公告</router-link>
        <img class="login_arrow" src="/static/img/tool/index/navicon.png">
        <div class="notice_nav open_box" v-show="showNoticeMenu">
          <ul>
            <li><router-link to="/game_notice">游戏公告</router-link></li>
            <li><router-link to="/game_notice_sub">订阅游戏公告</router-link></li>
          </ul>
        </div>
      </li>

      <li class="town_activities" :class="{ active: isNavActive(['/town_activities', '/sign_up']) }" @mouseenter="showActivityMenu = true" @mouseleave="showActivityMenu = false">
        <router-link to="/town_activities?name=activity1">活动</router-link>
        <img class="login_arrow" src="/static/img/tool/index/navicon.png">
        <div class="activity_nav open_box" v-show="showActivityMenu">
          <ul>
            <li><router-link to="/town_activities?name=activity1">活动介绍</router-link></li>
            <li><router-link to="/sign_up">活动报名</router-link></li>
          </ul>
        </div>
      </li>

      <li class="web_service" :class="{ active: isNavActive(['/notice', '/question_answer', '/message']) }" @mouseenter="showServiceMenu = true" @mouseleave="showServiceMenu = false">
        <router-link to="/notice">小镇管家</router-link>
        <img class="login_arrow" src="/static/img/tool/index/navicon.png">
        <div class="web_service_nav open_box" v-show="showServiceMenu">
          <ul>
            <li><router-link to="/notice">小镇公告</router-link></li>
            <li><router-link to="/question_answer">猜你想问</router-link></li>
            <li><router-link to="/message">联系校长</router-link></li>
            <li><a href="https://space.bilibili.com/356109761" target="_blank">小镇bilibili</a></li>
          </ul>
        </div>
      </li>

      <li class="game_community" :class="{ active: isNavActive(['/live', '/player']) }" @mouseenter="showCommunityMenu = true" @mouseleave="showCommunityMenu = false">
        <router-link to="/live">游戏圈</router-link>
        <img class="login_arrow" src="/static/img/tool/index/navicon.png">
        <div class="game_community_nav open_box" v-show="showCommunityMenu">
          <ul>
            <li><router-link to="/live">直播间</router-link></li>
            <li><router-link to="/player">玩家相册</router-link></li>
          </ul>
        </div>
      </li>

      <li class="site_message" :class="{ active: isNavActive(['/messages']) }">
        <router-link to="/messages">站内消息</router-link>
        <span class="message_badge" v-if="chatStore.unreadTotal > 0">{{ chatStore.unreadTotal > 99 ? '99+' : chatStore.unreadTotal }}</span>
      </li>

      <li class="log" :class="{ active: isNavActive(['/log']) }">
        <router-link to="/log">小镇日志</router-link>
        <span class="log_notification" id="log_notification" v-show="logUpdate">●</span>
      </li>
    </ul>

    <!-- 白天/黑夜切换：固定在标题栏最右侧 -->
    <ThemeToggle class="theme_toggle_fixed" />
  </template>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore, useChatStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { useLogNotification } from '@/composables/useLogNotification'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'

const props = defineProps({
  isMobile: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['open-mobile'])

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const chatStore = useChatStore()
const { open: openLogin } = useLoginModal()

const showLoginMenu = ref(false)
const showNoticeMenu = ref(false)
const showActivityMenu = ref(false)
const showServiceMenu = ref(false)
const showCommunityMenu = ref(false)
const { logUpdate, checkLogUpdate } = useLogNotification()

// FE 专题区的所有页面（layout 为 fez）都高亮「fe专题区」
const isFezTheme = computed(() => route.meta.layout === 'fez' || route.path.startsWith('/feztheme'))

// 判断导航项是否激活（按路径段匹配，避免 /skill 误命中 /skill_bonus 这类专题页）
const isNavActive = (paths) => {
  return paths.some(p => route.path === p || route.path.startsWith(p + '/'))
}

const goHome = () => {
  router.push('/tool')
}

// 移动端右上角头像：点击进入个人中心
const goProfile = () => {
  // 未登录时直接弹登录窗，不跳个人中心，避免关掉弹窗后被守卫带到登录页
  if (!userStore.isLogin) {
    openLogin()
    return
  }
  router.push('/profile')
}

const avatarInitial = computed(() => {
  const name = userStore.nickname || userStore.username || ''
  return name ? name.charAt(0).toUpperCase() : '?'
})

const handleLogout = async () => {
  await userStore.logout()
  ElMessage.success('已退出登录')
}

onMounted(() => {
  checkLogUpdate()
})
</script>

<style scoped lang="scss">
.m_top_right {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* 容器高度跟随内部图标，避免行内图片产生基线空隙 */
.menu_logo_nav {
  display: flex;
  align-items: center;

  img {
    display: block;
    width: 100%;
    height: auto;
  }
}

.m_avatar {
  width: 32px;
  height: 32px;
  flex: 0 0 32px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-dark);
  background: var(--primary-light);
  cursor: pointer;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  svg {
    width: 20px;
    height: 20px;
  }

  &.has_image {
    background: #fff;
  }
}

.m_avatar_text {
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

/* PC端导航：登录后以头像作为账号入口 */
.login {
  display: flex;
  align-items: center;
}

/* 下拉面板固定在导航项正下方（li 变 flex 后静态位置会跑到中间），并水平居中于按钮 */
.login_nav {
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: auto;
  padding: 16px 0 14px;
  line-height: normal;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  border-radius: 0 0 12px 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}

.login_avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  vertical-align: middle;
  border-radius: 50%;
  overflow: hidden;
  color: #fff;
  background: var(--bg-gradient);
  box-shadow: 0 4px 10px rgba(212, 122, 168, 0.35);
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 6px 14px rgba(212, 122, 168, 0.5);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* 有头像时底色改白，避免透明 png/webp 透出粉色渐变 */
  &.has_image {
    background: #fff;
  }
}

.login_avatar_text {
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

/* 面板顶部头像（无头像时显示昵称首字母） */
.login_menu_head {
  position: static;
  display: block;
  width: 56px;
  height: 56px;
  margin: 0;
  border-radius: 50%;
  object-fit: cover;
  background: #fff;
  cursor: pointer;
}

.login_menu_head_text {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  font-weight: 600;
  color: #fff;
  background: var(--bg-gradient);
}

.login_menu_name {
  max-width: 160px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.2s ease;

  &:hover {
    color: var(--primary);
  }
}

/* 个人中心 | 退出 左右并排 */
.login_menu_links {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 2px;
}

.login_menu_link {
  font-size: 13px;
  color: #666 !important;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: var(--primary) !important;
  }
}

.login_menu_split {
  width: 1px;
  height: 12px;
  background: #dcdcdc;
}

/* 白天/黑夜切换：PC 端固定在标题栏最右侧，移动端放在右上角 */
.theme_toggle_fixed {
  position: fixed;
  top: 14px;
  right: 24px;
  z-index: 10000;
  line-height: 1;
}

.m_theme_toggle {
  transform: scale(0.78);
  transform-origin: center;
}
</style>
