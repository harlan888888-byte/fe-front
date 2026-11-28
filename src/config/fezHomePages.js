import { markRaw } from 'vue'
import {
  Flag,
  Monitor,
  Mouse,
  Operation,
  MapLocation,
  Location,
  Connection,
  Box,
  Aim,
  Collection,
  Switch,
  Position,
  MagicStick,
  InfoFilled,
  Goods,
  Headset,
  Trophy
} from '@element-plus/icons-vue'
import ClothesIcon from '@/components/icons/ClothesIcon.vue'
import PetsIcon from '@/components/icons/PetsIcon.vue'

// 专题区页面：路径 -> 名称与图标（与左侧导航保持一致）
export const FEZ_PAGE_META = {
  '/country': { label: '国家介绍', icon: markRaw(Flag) },
  '/conf': { label: '游戏配置', icon: markRaw(Monitor) },
  '/operation': { label: '基本操作', icon: markRaw(Mouse) },
  '/key': { label: '键位修改', icon: markRaw(Operation) },
  '/map': { label: '地图图鉴', icon: markRaw(MapLocation) },
  '/npclocation': { label: 'NPC分布', icon: markRaw(Location) },
  '/synthesis': { label: '道具合成', icon: markRaw(Connection) },
  '/equipment': { label: '装备掉落', icon: markRaw(Box) },
  '/monster': { label: '野怪分布', icon: markRaw(Aim) },
  '/monster_atlas': { label: '怪物图鉴', icon: markRaw(Collection) },
  '/special_exchange': { label: '特殊交换', icon: markRaw(Switch) },
  '/battlefield_jump': { label: '战场跳点', icon: markRaw(Position) },
  '/skill_bonus': { label: '技能伤害加成', icon: markRaw(MagicStick) },
  '/equip': { label: '防具图鉴', icon: markRaw(ClothesIcon) },
  '/equip_preview': { label: '装备预览(国服)', icon: markRaw(Box) },
  '/equip_preview_jp': { label: '装备预览(日服)', icon: markRaw(Box) },
  '/pet_preview': { label: '宠物预览', icon: markRaw(PetsIcon) },
  '/cv': { label: '声音试听', icon: markRaw(Headset) },
  '/activity': { label: '主要活动', icon: markRaw(Trophy) },
  '/about_direct_selling': { label: '关于直销', icon: markRaw(InfoFilled) },
  '/direct_selling_commodity': { label: '直销商品', icon: markRaw(Goods) }
}

// 取页面的名称与图标；未登记的路径回退到埋点里的页面名
export const fezPageMeta = (path, fallbackName) => {
  const meta = FEZ_PAGE_META[path]
  if (meta) return meta
  return { label: fallbackName || path || '未知页面', icon: markRaw(Box) }
}
