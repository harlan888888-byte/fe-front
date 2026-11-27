<template>
  <!-- 移动端顶部栏 -->
  <div class="m_top_bar" v-if="isMobile">
    <div class="logo_nav" @click="goHome">
      <img src="/static/img/tool/index/logo.png" alt="">
    </div>
    <div class="menu_logo_nav" @click="emit('open-mobile')">
      <img src="/static/img/common/menu.svg" alt="">
    </div>
  </div>

  <!-- PC端顶部导航 -->
  <template v-else>
    <div class="logo_nav" title="樱花小镇首页" @click="goHome">
      <img src="/static/img/tool/index/logo.png" alt="">
    </div>
    <ul class="top_menu">
      <li class="tool" :class="{ active: isNavActive(['/tool']) }">
        <router-link to="/tool">首页</router-link>
      </li>

      <li class="login" @mouseenter="showLoginMenu = true" @mouseleave="showLoginMenu = false">
        <a v-if="!userStore.isLogin" href="javascript:;" class="login_a" @click.prevent="openLogin">登录</a>
        <a v-else href="javascript:;" class="login_a islogin">{{ userStore.nickname || userStore.username }}</a>
        <img class="login_arrow" v-if="userStore.isLogin" src="/static/img/tool/index/navicon.png">
        <div class="login_nav" v-show="showLoginMenu && userStore.isLogin">
          <img class="login_nav_head" src="/static/img/index/username.png">
          <div class="login_nav_a open_box">
            <a class="user_manage" @click="ElMessage('账号管理模块正在开发ing，请持续关注~')">账号管理</a>
            <div class="nav_split"></div>
            <a class="user_exit" @click="handleLogout">退出</a>
          </div>
        </div>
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
        <router-link to="/question_answer">小镇管家</router-link>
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
        <router-link to="/messages">站内信息</router-link>
        <span class="message_badge" v-if="chatStore.unreadTotal > 0">{{ chatStore.unreadTotal > 99 ? '99+' : chatStore.unreadTotal }}</span>
      </li>

      <li class="log" :class="{ active: isNavActive(['/log']) }">
        <router-link to="/log">小镇日志</router-link>
        <span class="log_notification" id="log_notification" v-show="logUpdate">●</span>
      </li>
    </ul>
  </template>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore, useChatStore } from '@/stores'
import { useLoginModal } from '@/composables/useLoginModal'
import { useLogNotification } from '@/composables/useLogNotification'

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

const handleLogout = async () => {
  await userStore.logout()
  ElMessage.success('已退出登录')
}

onMounted(() => {
  checkLogUpdate()
})
</script>
