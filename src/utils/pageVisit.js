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
  SkillSimulator: '技能模拟器'
}

// 技能模拟器职业 id -> 中文名（页面访问记录为「技能模拟器-职业名」）
const SKILL_JOB_NAMES = {
  warrior: '战士',
  ranger: '游侠',
  master: '法师',
  swordsman: '剑士',
  boxer: '拳师'
}

// 后台维护的前台页面名称表（按路由 name 映射），本地缓存一天
const PAGE_MAP_CACHE_KEY = 'fe_page_name_map'
const PAGE_MAP_CACHE_TTL = 24 * 60 * 60 * 1000
// 发现未登记的路由时静默刷新映射，最短间隔 5 分钟，避免频繁请求
const PAGE_MAP_REFRESH_THROTTLE = 5 * 60 * 1000
let remotePageNames = null
// 后台「前台页面」配置的登录要求：route_name -> 1/0
let remoteNeedLogin = null
// 后台停用（is_show = 0）的页面路由 name 集合
let remoteHidden = null
let remoteLoading = null
let lastRefreshAt = 0
// 页面配置最近一次同步时间（用于登录要求及时生效）
let pageMapAt = 0

const readPageMapCache = () => {
  try {
    const raw = localStorage.getItem(PAGE_MAP_CACHE_KEY)
    if (!raw) return null
    const obj = JSON.parse(raw)
    if (!obj || !obj.map || !obj.login || !obj.hidden || Date.now() - (obj.time || 0) > PAGE_MAP_CACHE_TTL) return null
    return obj
  } catch (e) {
    return null
  }
}

const writePageMapCache = (map, login, hidden) => {
  try {
    localStorage.setItem(PAGE_MAP_CACHE_KEY, JSON.stringify({ time: Date.now(), map, login, hidden }))
  } catch (e) {
    // 缓存失败不影响埋点
  }
}

const fetchPageNameMap = () => {
  return fetch('/api/page_visit/pages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{}'
  })
    .then((res) => res.json())
    .then((body) => {
      if (body && body.code === 0 && Array.isArray(body.data)) {
        const map = {}
        const login = {}
        body.data.forEach((item) => {
          if (!item.route_name) return
          if (item.page_name) map[item.route_name] = item.page_name
          login[item.route_name] = Number(item.need_login) === 1 ? 1 : 0
        })
        remotePageNames = map
        remoteNeedLogin = login
        remoteHidden = Array.isArray(body.hidden) ? body.hidden.slice() : []
        pageMapAt = Date.now()
        writePageMapCache(map, login, remoteHidden)
      }
      return remotePageNames || {}
    })
    .catch(() => remotePageNames || {})
}

/**
 * 拉取后台维护的页面名称表（失败时静默回退到内置名称）
 */
export const loadPageNameMap = () => {
  if (remotePageNames) return Promise.resolve(remotePageNames)
  if (remoteLoading) return remoteLoading
  const cached = readPageMapCache()
  if (cached) {
    remotePageNames = cached.map
    remoteNeedLogin = cached.login
    remoteHidden = Array.isArray(cached.hidden) ? cached.hidden : []
    pageMapAt = cached.time || 0
    return Promise.resolve(remotePageNames)
  }
  remoteLoading = fetchPageNameMap().finally(() => {
    remoteLoading = null
  })
  return remoteLoading
}

/**
 * 静默刷新：忽略本地缓存强制拉取最新映射，用于后台新增/改名后无需等缓存过期
 */
const refreshPageNameMap = (force = false) => {
  if (remoteLoading) return remoteLoading
  const now = Date.now()
  if (!force && now - lastRefreshAt < PAGE_MAP_REFRESH_THROTTLE) {
    return Promise.resolve(remotePageNames || {})
  }
  lastRefreshAt = now
  remoteLoading = fetchPageNameMap().finally(() => {
    remoteLoading = null
  })
  return remoteLoading
}

/**
 * 同步后台的登录要求配置：距上次同步超过 maxAge 时强制拉取一次
 * 让后台修改「需要登录」后，访客在一分钟内就能按新配置放行/拦截
 */
export const syncPageNeedLogin = (maxAge = 60 * 1000) => {
  if (remoteNeedLogin && pageMapAt && Date.now() - pageMapAt <= maxAge) {
    return Promise.resolve()
  }
  return refreshPageNameMap(true)
}

loadPageNameMap()

/**
 * 判断页面是否需要登录：以后台「前台页面」的配置为准，未登记时回退到路由 meta
 */
export const isPageNeedLogin = (route) => {
  if (!route) return false
  const name = route.name
  if (name && remoteNeedLogin && Object.prototype.hasOwnProperty.call(remoteNeedLogin, name)) {
    return Number(remoteNeedLogin[name]) === 1
  }
  if (name && remoteNeedLogin) refreshPageNameMap()
  return !!route.meta?.requiresAuth
}

/**
 * 页面是否已在后台停用（停用页面由前端守卫转到 404，服务端另返回真 404）
 */
export const isPageDisabledName = (name) => {
  if (!name || !remoteHidden) return false
  return remoteHidden.indexOf(name) !== -1
}

export const getPageName = (route) => {
  if (route?.meta?.title) return route.meta.title
  if (route?.name === 'SkillSimulator') {
    const jobName = SKILL_JOB_NAMES[String(route.query?.job || '').toLowerCase()]
    return jobName ? `技能模拟器-${jobName}` : '技能模拟器'
  }
  if (route?.name && remotePageNames) {
    if (remotePageNames[route.name]) return remotePageNames[route.name]
    // 映射里没有该路由：可能是后台刚新增的页面，静默刷新一次
    refreshPageNameMap()
  }
  if (route?.name && PAGE_NAMES[route.name]) return PAGE_NAMES[route.name]
  return route?.name || '其他页面'
}

/**
 * 设备信息（UA + 屏幕尺寸），同一次会话内只需解析一次
 */
let deviceCache = null
export const getDevice = () => {
  if (deviceCache) return deviceCache
  const ua = navigator.userAgent || ''
  let os = '其他系统'
  if (/Windows NT 10/.test(ua)) os = 'Windows 10/11'
  else if (/Windows/.test(ua)) os = 'Windows'
  else if (/Android/.test(ua)) os = 'Android'
  else if (/iPhone|iPad|iPod/.test(ua)) os = 'iOS'
  else if (/Mac OS X/.test(ua)) os = 'macOS'
  else if (/Linux/.test(ua)) os = 'Linux'

  let browser = '其他浏览器'
  if (/MicroMessenger/.test(ua)) browser = '微信'
  else if (/Edg\//.test(ua)) browser = 'Edge'
  else if (/OPR\//.test(ua)) browser = 'Opera'
  else if (/Firefox\//.test(ua)) browser = 'Firefox'
  else if (/Chrome\//.test(ua)) browser = 'Chrome'
  else if (/Safari\//.test(ua)) browser = 'Safari'

  const sw = (window.screen && window.screen.width) || 0
  const sh = (window.screen && window.screen.height) || 0
  const width = window.innerWidth || sw
  const isTablet = /iPad|Tablet/i.test(ua) || (Math.min(width, sw) >= 768 && /Android/i.test(ua))
  const isMobile = !isTablet && (/Mobi|Android|iPhone/i.test(ua) || width < 768)

  deviceCache = {
    deviceType: isTablet ? 'tablet' : isMobile ? 'mobile' : 'pc',
    deviceInfo: os + ' / ' + browser,
    screen: sw && sh ? sw + 'x' + sh : ''
  }
  return deviceCache
}

/**
 * 来源渠道：直接访问 / 站内跳转 / 搜索引擎 / 外部链接
 */
const getSourceChannel = () => {
  const ref = document.referrer || ''
  if (!ref) return '直接访问'
  try {
    const host = new URL(ref).host
    if (host && host === location.host) return '站内跳转'
    if (/(baidu|google|bing|sogou|so\.com|sm\.cn|yahoo|duckduckgo|yandex)\./i.test(host)) return '搜索引擎'
  } catch (e) {
    return '外部链接'
  }
  return '外部链接'
}

const postRecord = (payload) => {
  const body = JSON.stringify(payload)
  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/page_visit/record', new Blob([body], { type: 'application/json' }))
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

/**
 * 上报页面访问（路由切换时调用，失败不影响页面）
 */
export const trackPageVisit = (route, from) => {
  if (!route || !route.path) return

  // 技能模拟器加点只改 fp 参数，不视为新的页面访问
  if (from && route.name === 'SkillSimulator' && from.name === 'SkillSimulator') {
    if (route.query?.job === from.query?.job) return
  }

  flushPageStay()

  const device = getDevice()
  const asId = storage.ensureVisitId()
  const payload = {
    page_name: getPageName(route),
    route_name: route.name || '',
    route_path: route.path,
    full_path: route.fullPath || route.path,
    as_id: asId,
    username: storage.getUsername() || '',
    event: 'enter',
    referrer: (document.referrer || '').slice(0, 255),
    source_channel: getSourceChannel(),
    device_type: device.deviceType,
    device_info: device.deviceInfo,
    screen: device.screen
  }
  postRecord(payload)

  // 记录当前页面进入时间，离开时回填停留时长
  currentPage = { routePath: payload.route_path, asId, startAt: Date.now() }
}

/**
 * 离开当前页面：上报停留时长（秒），失败静默
 */
const flushPageStay = () => {
  const page = currentPage
  if (!page) return
  currentPage = null
  const seconds = Math.round((Date.now() - page.startAt) / 1000)
  if (seconds < 1) return
  postRecord({
    route_path: page.routePath,
    as_id: page.asId,
    event: 'leave',
    stay_seconds: Math.min(seconds, 86400)
  })
}

let currentPage = null

// 页面隐藏 / 关闭时回填停留时长（触发一次后清空，避免重复上报）
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPageStay()
  })
  window.addEventListener('pagehide', flushPageStay)
}
