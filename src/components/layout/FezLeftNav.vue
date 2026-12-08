<template>
  <div
    class="left_scroll"
    :class="{ collapsed: menuCollapsed }"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <el-menu
      ref="menuRef"
      :default-active="route.path"
      :default-openeds="openedGroups"
      :collapse="menuCollapsed"
      :collapse-transition="false"
      class="fez-left-menu"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409EFF"
      @open="handleGroupOpen"
      @close="handleGroupClose"
      router
    >
      <el-menu-item index="/feztheme" class="fez-home-item">
        <el-icon><HomeFilled /></el-icon>
        <template #title><span class="fez-home-label">专题区首页</span></template>
      </el-menu-item>
      <el-sub-menu v-for="group in navGroups" :key="group.title" :index="group.title">
        <template #title>
          <el-icon><component :is="group.icon" /></el-icon>
          <span>{{ group.title }}</span>
        </template>
        <el-menu-item v-for="child in group.children" :key="child.path" :index="child.path">
          <el-icon><component :is="child.icon" /></el-icon>
          <template #title>{{ child.label }}</template>
        </el-menu-item>
      </el-sub-menu>
    </el-menu>
    <div class="collapse_btn" @click="toggleCollapse">
      <el-icon>
        <ArrowRight v-if="navCollapsed" />
        <ArrowLeft v-else />
      </el-icon>
    </div>
    <div class="nav_bottom">@Harlan-2023</div>
  </div>
</template>

<script setup>
import { computed, inject, markRaw, nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  Reading,
  Setting,
  Promotion,
  ShoppingCart,
  Suitcase,
  Microphone,
  Star,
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
  Trophy,
  ArrowLeft,
  ArrowRight,
  HomeFilled
} from '@element-plus/icons-vue'
import ClothesIcon from '@/components/icons/ClothesIcon.vue'
import PetsIcon from '@/components/icons/PetsIcon.vue'
import { loadSiteMenu, fezMenuGroups } from '@/config/siteMenu'

const route = useRoute()

// 收起状态由 FezLayout 提供，布局与内容偏移跟随其变化
const navCollapsed = inject('fezNavCollapsed', ref(false))
const navHovering = inject('fezNavHovering', ref(false))
// 收起后鼠标移入临时展开
const menuCollapsed = computed(() => navCollapsed.value && !navHovering.value)

const toggleCollapse = () => {
  // 按钮文案跟随真实收起状态：悬停临时展开时仍显示“展开”，点击即固定展开
  navCollapsed.value = !navCollapsed.value
  navHovering.value = false
}

const handleMouseEnter = () => {
  if (navCollapsed.value) navHovering.value = true
}

const handleMouseLeave = () => {
  if (!navCollapsed.value) return
  navHovering.value = false
}

const fallbackNavGroups = [
  {
    title: '游戏介绍',
    icon: markRaw(Reading),
    children: [
      { path: '/country', label: '国家介绍', icon: markRaw(Flag) },
      { path: '/conf', label: '游戏配置', icon: markRaw(Monitor) }
    ]
  },
  {
    title: '游戏系统',
    icon: markRaw(Setting),
    children: [
      { path: '/operation', label: '基本操作', icon: markRaw(Mouse) },
      { path: '/key', label: '键位修改', icon: markRaw(Operation) },
      { path: '/npclocation', label: 'NPC分布', icon: markRaw(Location) },
      { path: '/synthesis', label: '道具合成', icon: markRaw(Connection) },
      { path: '/equipment', label: '装备掉落', icon: markRaw(Box) },
      { path: '/monster', label: '野怪分布', icon: markRaw(Aim) }
    ]
  },
  {
    title: '战场系统',
    icon: markRaw(Promotion),
    children: [
      { path: '/battlefield_jump', label: '战场跳点', icon: markRaw(Position) },
      { path: '/skill_bonus', label: '技能伤害加成', icon: markRaw(MagicStick) }
    ]
  },
  {
    title: '图鉴大全',
    icon: markRaw(Suitcase),
    children: [
      { path: '/equip', label: '防具图鉴', icon: markRaw(ClothesIcon) },
      { path: '/equip_preview', label: '装备预览(国服)', icon: markRaw(Box) },
      { path: '/equip_preview_jp', label: '装备预览(日服)', icon: markRaw(Box) },
      { path: '/pet_preview', label: '宠物预览', icon: markRaw(PetsIcon) },
      { path: '/map', label: '地图图鉴', icon: markRaw(MapLocation) },
      { path: '/monster_atlas', label: '怪物图鉴', icon: markRaw(Collection) },
      { path: '/special_exchange', label: '特殊交换', icon: markRaw(Switch) }
    ]
  },
  {
    title: 'CV专区',
    icon: markRaw(Microphone),
    children: [{ path: '/cv', label: '声音试听', icon: markRaw(Headset) }]
  },
  {
    title: '游戏活动',
    icon: markRaw(Star),
    children: [{ path: '/activity', label: '主要活动', icon: markRaw(Trophy) }]
  },
  {
    title: '直销系统',
    icon: markRaw(ShoppingCart),
    children: [
      { path: '/about_direct_selling', label: '关于直销', icon: markRaw(InfoFilled) },
      { path: '/direct_selling_commodity', label: '直销商品', icon: markRaw(Goods) }
    ]
  }
]

// 后台配置优先：板块名/图标、页面名称/图标均可在后台「FE专题区」维护
const navGroups = computed(() => {
  const groups = fezMenuGroups.value
  if (!groups.length) return fallbackNavGroups
  return groups.map((group) => ({
    title: group.title,
    icon: group.icon || markRaw(Reading),
    children: group.items
      .filter((item) => item.href)
      .map((item) => ({
        path: item.href,
        label: item.name,
        icon: item.iconComp || markRaw(Box)
      }))
  }))
})

onMounted(() => {
  loadSiteMenu()
})

// el-menu 在收起时会清空内部展开状态，展开后需要按记录回填
const menuRef = ref(null)

// 记录已展开的分组：初始为当前路由所在分组，之后由用户的展开/收起操作维护，
// 收起再展开（含悬停临时展开）时保持用户打开过的分组
const openedGroups = ref(
  navGroups.value
    .filter((g) => g.children.some((c) => c.path === route.path))
    .map((g) => g.title)
)

const handleGroupOpen = (index) => {
  // 收起状态下悬停图标弹出的浮层也会触发 open，不记录，避免覆盖用户设置
  if (menuCollapsed.value) return
  if (!openedGroups.value.includes(index)) openedGroups.value = [...openedGroups.value, index]
}

const handleGroupClose = (index) => {
  if (menuCollapsed.value) return
  openedGroups.value = openedGroups.value.filter((title) => title !== index)
}

// 路由切换到其他分组时展开该分组，但不关闭其它已展开的分组
watch(
  () => route.path,
  (path) => {
    const group = navGroups.value.find((g) => g.children.some((c) => c.path === path))
    if (group && !openedGroups.value.includes(group.title)) {
      openedGroups.value = [...openedGroups.value, group.title]
    }
  }
)

// 后台配置返回后，展开当前页面所在分组
watch(fezMenuGroups, () => {
  const group = navGroups.value.find((g) => g.children.some((c) => c.path === route.path))
  if (group && !openedGroups.value.includes(group.title)) {
    openedGroups.value = [...openedGroups.value, group.title]
  }
})

// 从收起恢复为展开时回填分组：
// 悬停临时展开只打开当前页面所在分组（其他收起），点击展开则恢复用户之前打开的分组
watch(menuCollapsed, async (collapsed) => {
  if (collapsed) return
  await nextTick()
  if (navHovering.value) {
    const group = navGroups.value.find((g) => g.children.some((c) => c.path === route.path))
    if (group) menuRef.value?.open(group.title)
    return
  }
  openedGroups.value.forEach((title) => menuRef.value?.open(title))
})
</script>

<style lang="scss" scoped>
.left_scroll {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  /* 底部栏（版权 + 收起按钮）的高度，避免菜单末项被遮挡 */
  padding-bottom: 80px;
}

.left_scroll::-webkit-scrollbar {
  width: 6px;
}

.left_scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
}

.left_scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.4);
}

.left_scroll::-webkit-scrollbar-track {
  background: transparent;
}

/* 底部收起按钮：悬浮在导航栏最底部，箭头居中 */
.collapse_btn {
  position: fixed;
  left: 0;
  bottom: 0;
  z-index: 1000;
  width: var(--fez-nav-width, 200px);
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 14px;
  color: #bfcbd9;
  background-color: #263445;
  border-top: 1px solid #1f2d3d;
  transition: width 0.3s ease;
}

.collapse_btn:hover {
  color: #409eff;
}

/* 版权文字悬浮在按钮上方：毛玻璃背景 */
.left_scroll .nav_bottom {
  position: fixed;
  left: 0;
  bottom: 40px;
  z-index: 1000;
  width: var(--fez-nav-width, 200px);
  height: 28px;
  line-height: 28px;
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  background-color: rgba(48, 65, 86, 0.55);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  transition: width 0.3s ease;
}

/* 收起时隐藏版权文字 */
.left_scroll.collapsed .nav_bottom {
  font-size: 0;
  color: transparent;
}

/* 收起状态：图标居中，隐藏文字与展开箭头 */
.left_scroll.collapsed :deep(.el-menu-item) {
  padding-left: 0 !important;
  justify-content: center;
}

.left_scroll.collapsed :deep(.el-menu-item > .el-icon),
.left_scroll.collapsed :deep(.el-sub-menu__title > .el-icon:not(.el-sub-menu__icon-arrow)) {
  margin-right: 0;
}

.left_scroll.collapsed :deep(.el-sub-menu__title) {
  justify-content: center;
}

.left_scroll.collapsed :deep(.el-sub-menu__icon-arrow) {
  display: none;
}

.fez-left-menu {
  border-right: none;
  width: 100%;
  flex: 1;
}

/* 图标尺寸与 ERP（Element Plus 默认）一致，展开箭头单独保持默认 */
.fez-left-menu :deep(.el-sub-menu__title > .el-icon:not(.el-sub-menu__icon-arrow)),
.fez-left-menu :deep(.el-menu-item > .el-icon) {
  width: 24px;
  margin-right: 5px;
  font-size: 18px;
  text-align: center;
  vertical-align: middle;
}

/* 父菜单 */
.fez-left-menu :deep(.el-sub-menu__title) {
  height: 56px;
  line-height: 56px;
  font-size: 14px;
  background-color: #263445;
  justify-content: flex-start;
  text-align: left;
}

/* 子菜单 */
.fez-left-menu :deep(.el-menu-item) {
  height: 50px;
  line-height: 50px;
  font-size: 14px;
  background-color: #304156;
  justify-content: flex-start;
  text-align: left;
  padding-left: 40px !important;
}

/* 一级菜单（专题区首页）：排版与父菜单（el-sub-menu__title）完全一致 */
.fez-left-menu :deep(.fez-home-item) {
  height: 56px;
  line-height: 56px;
  font-size: 14px;
  font-weight: 400;
  background-color: #263445;
  padding-left: 20px !important;
}

.fez-left-menu :deep(.fez-home-label) {
  font-size: 14px;
  font-weight: 400;
  line-height: 56px;
  position: relative;
  top: 1px;
}

/* 展开箭头与 Element Plus / ERP 默认一致 */
.fez-left-menu :deep(.el-sub-menu__icon-arrow) {
  width: auto;
  margin-right: 0;
  font-size: 12px;
  right: 20px;
}

.fez-left-menu :deep(.el-menu-item.is-active) {
  color: #409eff !important;
  background-color: #263445 !important;
}

.fez-left-menu :deep(.el-menu-item:hover),
.fez-left-menu :deep(.el-sub-menu__title:hover) {
  background-color: #263445 !important;
}
</style>
