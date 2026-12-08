import { markRaw, h } from 'vue'
// 按需具名引入，禁止整包引入，避免主包体积膨胀
import {
  HomeFilled,
  Compass,
  Cpu,
  Notification,
  Bell,
  Promotion,
  Notebook,
  ChatDotRound,
  Calendar,
  VideoCamera,
  Message,
  QuestionFilled,
  Link,
  Menu,
  Star,
  Setting,
  Document,
  Picture,
  Film,
  Headset,
  Goods,
  Trophy,
  Flag,
  Monitor,
  Box,
  Aim,
  MapLocation,
  Location,
  Connection,
  Switch,
  Position,
  MagicStick,
  InfoFilled,
  Operation,
  Mouse,
  Collection,
  UserFilled,
  Key,
  Reading,
  Suitcase,
  Microphone,
  ShoppingCart
} from '@element-plus/icons-vue'
import ClothesIcon from '@/components/icons/ClothesIcon.vue'
import PetsIcon from '@/components/icons/PetsIcon.vue'
import { FEZ_PAGE_META } from './fezHomePages'

// 站内导航可选的图标白名单：图标名（Element Plus 组件名）-> 组件
const ICON_MODULES = {
  HomeFilled,
  Compass,
  Cpu,
  Notification,
  Bell,
  Promotion,
  Notebook,
  ChatDotRound,
  Calendar,
  VideoCamera,
  Message,
  QuestionFilled,
  Link,
  Menu,
  Star,
  Setting,
  Document,
  Picture,
  Film,
  Headset,
  Goods,
  Trophy,
  Flag,
  Monitor,
  Box,
  Aim,
  MapLocation,
  Location,
  Connection,
  Switch,
  Position,
  MagicStick,
  InfoFilled,
  Operation,
  Mouse,
  Collection,
  UserFilled,
  Key,
  Reading,
  Suitcase,
  Microphone,
  ShoppingCart,
  // 自定义图标：专题区防具/宠物图鉴在用
  ClothesIcon,
  PetsIcon
}

export const NAV_ICONS = Object.fromEntries(
  Object.entries(ICON_MODULES).map(([name, icon]) => [name, markRaw(icon)])
)

export const NAV_ICON_NAMES = Object.keys(NAV_ICONS)

// ===== game-icons 图标（CC BY 3.0，https://game-icons.net）=====
// 以 'game:文件名' 的形式入库，前端用 <img> 引用 public 下的静态 SVG
export const GAME_ICON_PREFIX = 'game:'
// 图标文件统一放 fe/data/icons/game，线上由 nginx 以 /static 提供，前后台共用一份
export const GAME_ICON_BASE = '/static/icons/game/'

export const GAME_ICON_FILES = [
  // Tabler 线性图标（MIT），细线条，风格接近 Element Plus
  'swords', 'cat', 'sun', 'diamond', 'tent', 'clock', 'message-circle', 'device-gamepad', 'file-text', 'sword',
  'dog', 'moon', 'coins', 'map', 'hourglass', 'message-dots', 'device-mobile', 'folder', 'shield', 'fish',
  'cloud', 'cash', 'map-2', 'calendar', 'mail', 'device-desktop', 'archive', 'shield-half', 'bug', 'cloud-rain',
  'wallet', 'map-pin', 'bell', 'send', 'cpu', 'clipboard', 'shield-check', 'butterfly', 'wind', 'key',
  'compass', 'chart-bar', 'phone', 'server', 'edit', 'crown', 'spider', 'tornado', 'lock', 'route',
  'chart-pie', 'user', 'database', 'trash', 'axe', 'horse', 'wave-sine', 'lock-open', 'flag', 'presentation',
  'users', 'wifi', 'search', 'hammer', 'deer', 'mountain', 'book', 'flag-2', 'history', 'heart',
  'battery', 'settings', 'archery-arrow', 'paw', 'trees', 'books', 'anchor', 'alarm', 'star', 'power',
  'filter', 'target', 'bone', 'plant', 'notebook', 'ship', 'bookmark', 'device-laptop', 'plus', 'crosshair',
  'egg', 'seedling', 'gift', 'plane', 'tag', 'check', 'flame', 'feather', 'flower', 'package'
]

// 下拉框展示用的中文名
export const GAME_ICON_LABELS = {
  swords: '双剑', cat: '猫', sun: '太阳', diamond: '宝石', tent: '帐篷', clock: '时钟',
  'message-circle': '消息', 'device-gamepad': '手柄', 'file-text': '文档', sword: '剑',
  dog: '狗', moon: '月亮', coins: '金币', map: '地图', hourglass: '沙漏',
  'message-dots': '对话', 'device-mobile': '手机', folder: '文件夹', shield: '盾牌', fish: '鱼',
  cloud: '云', cash: '钱袋', 'map-2': '藏宝图', calendar: '日历', mail: '邮件',
  'device-desktop': '电脑', archive: '归档', 'shield-half': '半盾', bug: '甲虫', 'cloud-rain': '雨云',
  wallet: '钱包', 'map-pin': '定位', bell: '铃铛', send: '发送', cpu: '处理器', clipboard: '清单',
  'shield-check': '守护盾', butterfly: '蝴蝶', wind: '疾风', key: '钥匙',
  compass: '罗盘', 'chart-bar': '柱状图', phone: '电话', server: '服务器', edit: '编辑', crown: '王冠',
  spider: '蜘蛛', tornado: '龙卷风', lock: '锁', route: '路线',
  'chart-pie': '饼图', user: '用户', database: '数据库', trash: '删除', axe: '战斧', horse: '马',
  'wave-sine': '波浪', 'lock-open': '解锁', flag: '旗帜', presentation: '演示',
  users: '群组', wifi: '无线', search: '搜索', hammer: '战锤', deer: '鹿', mountain: '山脉',
  book: '书', 'flag-2': '小旗', history: '历史', heart: '爱心',
  battery: '电池', settings: '设置', 'archery-arrow': '箭矢', paw: '爪印', trees: '树林', books: '书堆',
  anchor: '船锚', alarm: '闹钟', star: '星星', power: '电源',
  filter: '筛选', target: '靶心', bone: '骨头', plant: '植物', notebook: '笔记', ship: '航船',
  bookmark: '书签', 'device-laptop': '笔记本', plus: '新增', crosshair: '准星',
  egg: '蛋', seedling: '幼苗', gift: '礼盒', plane: '飞机', tag: '标签', check: '完成',
  flame: '火焰', feather: '羽毛', flower: '花朵', package: '包裹'
}

const GAME_ICON_SET = new Set(GAME_ICON_FILES)
const gameIconCache = new Map()

const createGameIcon = (file) => {
  if (!gameIconCache.has(file)) {
    const url = `${GAME_ICON_BASE}${file}.svg`
    gameIconCache.set(
      file,
      markRaw({
        name: 'GameIcon_' + file.replace(/[^a-zA-Z0-9]/g, '_'),
        // 用 mask 把 SVG 当形状、颜色取 currentColor：
        // 这样和 el-icon 一样跟随文字色，hover 变粉、夜间随卡片深浅，不必用 filter 反相
        render: () =>
          h('span', {
            class: 'game_icon_img',
            style: {
              display: 'block',
              width: '1em',
              height: '1em',
              backgroundColor: 'currentColor',
              WebkitMaskImage: `url(${url})`,
              maskImage: `url(${url})`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain'
            }
          })
      })
    )
  }
  return gameIconCache.get(file)
}

// 站内路径归一化：兼容 'notice'、'/notice'、'/notice.html'、
// 'http://fe.ntotl.cn/notice.html'、'/notice?x=1' 等写法
const normalizePath = (href) => {
  if (!href) return ''
  let path = String(href).trim()
  if (path === '') return ''
  // 绝对地址取 pathname，站内老页面都是 xxx.html 形式
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname
    } catch (e) {
      return ''
    }
  }
  path = path.split('#')[0].split('?')[0]
  if (path === '') return ''
  if (!path.startsWith('/')) path = '/' + path
  path = path.replace(/\.html?$/i, '')
  return path.replace(/\/+$/, '') || '/'
}

// 侧边栏/功能页已有的图标口径：路径 -> 图标（专题区之外的页面）
const PATH_ICON = {
  '/tool': HomeFilled,
  '/feztheme': Compass,
  '/index': Cpu,
  '/notice': Bell,
  '/game_notice': Notification,
  '/game_notice_sub': Promotion,
  '/log': Notebook,
  '/messages': ChatDotRound,
  '/live': VideoCamera,
  '/message': Message,
  '/town_activities': Calendar,
  '/sign_up': Promotion,
  '/question_answer': QuestionFilled,
  '/contact': ChatDotRound,
  '/community': ChatDotRound,
  '/sentence': Notebook,
  '/wish': Star,
  '/wish_wall': Star,
  '/login': UserFilled,
  '/register': UserFilled,
  '/forget_username': Key,
  '/forget_password': Key,
  '/about': InfoFilled,
  '/about/src/index': InfoFilled,
  '/player': Picture,
  '/warrior': Aim,
  '/ranger': Position,
  '/master': MagicStick,
  '/swordsman': Operation,
  '/boxer': Mouse
}

// 通用图标解析：既支持 Element 图标名，也支持 game: 图标
export const resolveIcon = (name) => {
  const raw = name ? String(name).trim() : ''
  if (!raw) return null
  if (raw.startsWith(GAME_ICON_PREFIX)) {
    const file = raw.slice(GAME_ICON_PREFIX.length)
    return GAME_ICON_SET.has(file) ? createGameIcon(file) : null
  }
  return NAV_ICONS[raw] || null
}

// 解析导航图标：后台配置的图标名 > 专题区/功能页既有图标 > 兜底 Link
export const resolveNavIcon = (name, href) => {
  const raw = name ? String(name).trim() : ''
  // game-icons 图标：game:文件名
  if (raw.startsWith(GAME_ICON_PREFIX)) {
    const file = raw.slice(GAME_ICON_PREFIX.length)
    if (GAME_ICON_SET.has(file)) return createGameIcon(file)
    return NAV_ICONS.Link
  }
  const byName = raw ? NAV_ICONS[raw] : null
  if (byName) return byName
  const path = normalizePath(href)
  const meta = FEZ_PAGE_META[path]
  if (meta && meta.icon) return markRaw(meta.icon)
  const byPath = PATH_ICON[path]
  if (byPath) return markRaw(byPath)
  return NAV_ICONS.Link
}
