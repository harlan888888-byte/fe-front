<template>
  <div class="left_scroll">
    <el-menu
      :default-active="route.path"
      :default-openeds="openedGroups"
      class="fez-left-menu"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409EFF"
      router
    >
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
    <div class="nav_bottom">@FEZ-2023</div>
  </div>
</template>

<script setup>
import { computed, markRaw } from 'vue'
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
  Grid,
  Headset,
  Trophy
} from '@element-plus/icons-vue'

const route = useRoute()

const navGroups = [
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
      { path: '/map', label: '地图图鉴', icon: markRaw(MapLocation) },
      { path: '/npclocation', label: 'NPC分布', icon: markRaw(Location) },
      { path: '/synthesis', label: '道具合成', icon: markRaw(Connection) },
      { path: '/equipment', label: '装备掉落', icon: markRaw(Box) },
      { path: '/monster', label: '野怪分布', icon: markRaw(Aim) },
      { path: '/monster_atlas', label: '怪物图鉴', icon: markRaw(Collection) },
      { path: '/special_exchange', label: '特殊交换', icon: markRaw(Switch) }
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
    title: '直销系统',
    icon: markRaw(ShoppingCart),
    children: [
      { path: '/about_direct_selling', label: '关于直销', icon: markRaw(InfoFilled) },
      { path: '/direct_selling_commodity', label: '直销商品', icon: markRaw(Goods) }
    ]
  },
  {
    title: '装备专区',
    icon: markRaw(Suitcase),
    children: [{ path: '/equip', label: '装备图鉴', icon: markRaw(Grid) }]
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
  }
]

// 默认展开当前路由所在的父菜单（仅默认值，展开后不会自动收起其他分组）
const openedGroups = computed(() => {
  const group = navGroups.find((g) => g.children.some((c) => c.path === route.path))
  return group ? [group.title] : []
})
</script>

<style lang="scss" scoped>
.left_scroll {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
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

.nav_bottom {
  position: static;
  height: 40px;
  line-height: 40px;
  width: 100%;
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  background-color: #263445;
  font-size: 12px;
  flex-shrink: 0;
}
</style>
