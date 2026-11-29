import { createRouter, createWebHistory } from 'vue-router'
import { loadPageNameMap, syncPageNeedLogin, isPageDisabledName } from '@/utils/pageVisit'

const routes = [
  {
    path: '/',
    redirect: '/tool'
  },
  // 首页
  {
    path: '/tool',
    name: 'Tool',
    component: () => import('@/views/tool/Tool.vue'),
    meta: { layout: 'default', bodyClass: 'tool_index_body no_bg' }
  },
  // 登录注册
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { layout: 'blank', bodyClass: 'auth_body' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { layout: 'blank', bodyClass: 'auth_body' }
  },
  {
    path: '/forget_password',
    name: 'ForgetPassword',
    component: () => import('@/views/auth/ForgetPassword.vue'),
    meta: { layout: 'blank', bodyClass: 'auth_body' }
  },
  {
    path: '/forget_username',
    name: 'ForgetUsername',
    component: () => import('@/views/auth/ForgetUsername.vue'),
    meta: { layout: 'blank', bodyClass: 'auth_body' }
  },
  // 公告
  {
    path: '/notice',
    name: 'Notice',
    component: () => import('@/views/notice/Notice.vue'),
    meta: { layout: 'default', bodyClass: 'index_body notice_body' }
  },
  {
    path: '/game_notice',
    name: 'GameNotice',
    component: () => import('@/views/notice/GameNotice.vue'),
    meta: { layout: 'default', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/game_notice_sub',
    name: 'GameNoticeSub',
    component: () => import('@/views/notice/GameNoticeSub.vue'),
    meta: { layout: 'default', bodyClass: 'tool_index_body no_bg' }
  },
  // 活动
  {
    path: '/town_activities',
    name: 'TownActivities',
    component: () => import('@/views/activity/TownActivities.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/sign_up',
    name: 'SignUp',
    component: () => import('@/views/activity/SignUp.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/activity',
    name: 'Activity',
    component: () => import('@/views/feztheme/Activity.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  // 小镇管家
  {
    path: '/question_answer',
    name: 'QuestionAnswer',
    component: () => import('@/views/service/QuestionAnswer.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/message',
    name: 'Message',
    component: () => import('@/views/service/Message.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  // 站内信消息中心（需登录）
  {
    path: '/messages',
    name: 'Messages',
    component: () => import('@/views/message/Messages.vue'),
    meta: { layout: 'default', bodyClass: 'index_body', requiresAuth: true }
  },
  // 个人中心（需登录）
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('@/views/account/Profile.vue'),
    meta: { title: '个人中心', layout: 'default', bodyClass: 'index_body', requiresAuth: true }
  },
  // 游戏圈
  {
    path: '/live',
    name: 'Live',
    component: () => import('@/views/community/Live.vue'),
    meta: { layout: 'default', bodyClass: 'index_body live_body' }
  },
  {
    path: '/player',
    name: 'Player',
    component: () => import('@/views/community/Player.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/community',
    name: 'Community',
    component: () => import('@/views/community/Community.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  // 日志
  {
    path: '/log',
    name: 'Log',
    component: () => import('@/views/log/Log.vue'),
    meta: { layout: 'default', bodyClass: 'index_body log_body' }
  },
  // FE专题区
  {
    path: '/feztheme',
    name: 'FezTheme',
    component: () => import('@/views/feztheme/FezTheme.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/country',
    name: 'Country',
    component: () => import('@/views/feztheme/Country.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/conf',
    name: 'Conf',
    component: () => import('@/views/feztheme/Conf.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/npclocation',
    name: 'NpcLocation',
    component: () => import('@/views/feztheme/NpcLocation.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/operation',
    name: 'Operation',
    component: () => import('@/views/feztheme/Operation.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/equipment',
    name: 'Equipment',
    component: () => import('@/views/feztheme/Equipment.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/monster',
    name: 'Monster',
    component: () => import('@/views/feztheme/Monster.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/monster_atlas',
    name: 'MonsterAtlas',
    component: () => import('@/views/feztheme/MonsterAtlas.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/pet_preview',
    name: 'PetPreview',
    component: () => import('@/views/feztheme/PetPreview.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg pet_preview_body', fluid: true, requiresAuth: true }
  },
  {
    path: '/battlefield_jump',
    name: 'BattlefieldJump',
    component: () => import('@/views/feztheme/BattlefieldJump.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/about_direct_selling',
    name: 'AboutDirectSelling',
    component: () => import('@/views/feztheme/AboutDirectSelling.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/direct_selling_commodity',
    name: 'DirectSellingCommodity',
    component: () => import('@/views/feztheme/DirectSellingCommodity.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/special_exchange',
    name: 'SpecialExchange',
    component: () => import('@/views/feztheme/SpecialExchange.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/equip',
    name: 'Equip',
    component: () => import('@/views/feztheme/Equip.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg', requiresAuth: true }
  },
  {
    path: '/equip_preview',
    name: 'EquipPreview',
    component: () => import('@/views/feztheme/EquipPreview.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg equip_preview_body', fluid: true, requiresAuth: true }
  },
  {
    path: '/equip_preview_jp',
    name: 'EquipPreviewJp',
    component: () => import('@/views/feztheme/EquipPreviewJp.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg equip_preview_body', fluid: true, requiresAuth: true }
  },
  {
    path: '/skill_bonus',
    name: 'SkillBonus',
    component: () => import('@/views/feztheme/SkillBonus.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/map',
    name: 'Map',
    component: () => import('@/views/feztheme/Map.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/key',
    name: 'Key',
    component: () => import('@/views/feztheme/Key.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/synthesis',
    name: 'Synthesis',
    component: () => import('@/views/feztheme/Synthesis.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/cv',
    name: 'Cv',
    component: () => import('@/views/feztheme/Cv.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  // 心愿
  {
    path: '/wish',
    name: 'Wish',
    component: () => import('@/views/wish/Wish.vue'),
    meta: { layout: 'default', bodyClass: 'index_body wish_body' }
  },
  {
    path: '/wish_wall',
    name: 'WishWall',
    component: () => import('@/views/wish/WishWall.vue'),
    meta: { layout: 'default', bodyClass: 'index_body wish_wall_body' }
  },
  {
    path: '/luck_draw',
    name: 'LuckDraw',
    component: () => import('@/views/wish/LuckDraw.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  // 其他
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/other/Contact.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/camera',
    name: 'Camera',
    component: () => import('@/views/other/Camera.vue'),
    meta: { layout: 'blank', bodyClass: 'index_body' }
  },
  {
    path: '/dvptip',
    name: 'DvpTip',
    component: () => import('@/views/other/DvpTip.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/sentence',
    name: 'Sentence',
    component: () => import('@/views/other/Sentence.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/troops',
    name: 'Troops',
    component: () => import('@/views/other/Troops.vue'),
    meta: { layout: 'fez', bodyClass: 'tool_index_body no_bg' }
  },
  {
    path: '/anniversary/anniversary2024',
    name: 'Anniversary2024',
    component: () => import('@/views/anniversary/Anniversary.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/anniversary/anniversary2025',
    name: 'Anniversary2025',
    component: () => import('@/views/anniversary/Anniversary2025.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  {
    path: '/anniversary',
    name: 'Anniversary',
    component: () => import('@/views/anniversary/Anniversary.vue'),
    meta: { layout: 'default', bodyClass: 'index_body' }
  },
  // 技能模拟器
  {
    path: '/skill',
    name: 'SkillSimulator',
    component: () => import('@/views/skill/SkillSimulator.vue'),
    meta: { layout: 'skill', bodyClass: 'index_body skill_body' }
  },
  // 旧职业路径重定向到新的 /skill?job=xxx
  {
    path: '/index',
    redirect: '/skill'
  },
  {
    path: '/warrior',
    redirect: '/skill?job=warrior'
  },
  {
    path: '/ranger',
    redirect: '/skill?job=ranger'
  },
  {
    path: '/master',
    redirect: '/skill?job=master'
  },
  {
    path: '/swordsman',
    redirect: '/skill?job=swordsman'
  },
  {
    path: '/boxer',
    redirect: '/skill?job=boxer'
  },
  {
    path: '/grouping',
    name: 'Grouping',
    component: () => import('@/views/skill/Grouping.vue'),
    meta: { layout: 'blank' }
  },
  // 兼容旧版 .html 链接（后端导航数据、外部收藏等）
  {
    path: '/:pathMatch(.*)\\.html',
    redirect: (to) => '/' + to.params.pathMatch
  },
  // 404（含后台停用的页面）
  {
    path: '/404',
    name: 'NotFound',
    component: () => import('@/views/error/NotFound.vue'),
    meta: { layout: 'blank' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

// 后台停用的前台页面：站内跳转也走 404（直接访问/刷新由服务端 spa_entry.php 返回真 404）
router.beforeEach(async (to) => {
  if (to.path === '/404') return true
  await loadPageNameMap()
  await syncPageNeedLogin()
  if (isPageDisabledName(to.name)) {
    return { path: '/404', replace: true }
  }
  return true
})

export default router
