import { storage } from '@/utils/legacy'

// 路由 name -> 中文页面名称
const PAGE_NAMES = {
  Tool: '首页',
  Login: '登录',
  Register: '注册',
  ForgetPassword: '找回密码',
  ForgetUsername: '找回账号',
  Notice: '公告栏',
  GameNotice: '游戏公告',
  GameNoticeSub: '游戏公告详情',
  TownActivities: '小镇活动',
  SignUp: '活动报名',
  Activity: 'FE活动',
  QuestionAnswer: '小镇管家',
  Message: '留言板',
  Live: '直播间',
  Player: '角色数据',
  Community: '游戏圈',
  Log: '小镇日志',
  FezTheme: '专题区首页',
  Country: '国家介绍',
  Conf: '配置说明',
  NpcLocation: 'NPC位置',
  Operation: '操作说明',
  Equipment: '装备介绍',
  Monster: '怪物分布',
  MonsterAtlas: '怪物图鉴',
  PetPreview: '宠物预览',
  BattlefieldJump: '战场跳点',
  AboutDirectSelling: '直销说明',
  DirectSellingCommodity: '直销商品',
  SpecialExchange: '特殊兑换',
  Equip: '防具图鉴',
  EquipPreview: '装备预览',
  SkillBonus: '技能加成',
  Map: '地图',
  Key: '键位修改',
  Synthesis: '合成',
  Cv: '声音试听',
  Wish: '心愿',
  WishWall: '心愿墙',
  LuckDraw: '幸运抽奖',
  Contact: '联系我们',
  Camera: '拍照',
  DvpTip: '开发提示',
  Sentence: '每日语录',
  Troops: '部队',
  Anniversary2024: '周年庆2024',
  Anniversary2025: '周年庆2025',
  Anniversary: '周年庆',
  SkillSimulator: '技能模拟器',
  Grouping: '分组'
}

// 技能模拟器职业 id -> 中文名（页面访问记录为「技能模拟器-职业名」）
const SKILL_JOB_NAMES = {
  warrior: '战士',
  ranger: '游侠',
  master: '法师',
  swordsman: '剑士',
  boxer: '拳师'
}

export const getPageName = (route) => {
  if (route?.meta?.title) return route.meta.title
  if (route?.name === 'SkillSimulator') {
    const jobName = SKILL_JOB_NAMES[String(route.query?.job || '').toLowerCase()]
    return jobName ? `技能模拟器-${jobName}` : '技能模拟器'
  }
  if (route?.name && PAGE_NAMES[route.name]) return PAGE_NAMES[route.name]
  return route?.name || '其他页面'
}

/**
 * 上报页面访问（路由切换时调用，失败不影响页面）
 */
export const trackPageVisit = (route, from) => {
  if (!route || !route.path) return

  // 技能模拟器加点只改 fp 参数，不视为新的页面访问
  if (from && route.name === 'SkillSimulator' && from.name === 'SkillSimulator') {
    if (route.query?.job === from.query?.job) return
  }

  const payload = {
    page_name: getPageName(route),
    route_path: route.path,
    full_path: route.fullPath || route.path,
    as_id: storage.ensureVisitId(),
    username: storage.getUsername() || ''
  }
  const body = JSON.stringify(payload)

  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(
        '/api/page_visit/record',
        new Blob([body], { type: 'application/json' })
      )
      return
    }
    fetch('/api/page_visit/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true
    }).catch(() => {})
  } catch (e) {
    // 埋点失败静默处理
  }
}
