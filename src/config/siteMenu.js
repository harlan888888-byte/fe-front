import { reactive, ref } from 'vue'
import { get } from '@/utils/request'
import { resolveIcon } from './navIcons'
import { fezPageMeta as staticFezPageMeta } from './fezHomePages'

// 后台「热门与导航 → 菜单栏（移动端）」与「FE专题区」配置的运行时缓存
export const mobileMenuGroups = ref([])
export const fezMenuGroups = ref([])

// FE 专题区页面名称/图标的动态覆盖（key 为路由路径）
const fezPageOverrides = reactive({})

let loadPromise = null
let loaded = false

const normalizeGroups = (list) =>
  (list || []).map((group) => ({
    id: group.id,
    title: group.name || '',
    icon: resolveIcon(group.icon),
    items: (group.items || []).map((item) => ({
      name: item.name || '',
      href: item.href || '',
      icon: item.icon || '',
      iconComp: resolveIcon(item.icon)
    }))
  }))

// 全站只请求一次；失败时保留各页面的静态兜底配置
export function loadSiteMenu() {
  if (loaded) return Promise.resolve()
  if (loadPromise) return loadPromise
  loadPromise = get('/common/get_menu_config')
    .then((res) => {
      const body = res.data || {}
      if (body.code !== 0 || !body.data) return
      mobileMenuGroups.value = normalizeGroups(body.data.mobile)
      fezMenuGroups.value = normalizeGroups(body.data.fez)
      fezMenuGroups.value.forEach((group) => {
        group.items.forEach((item) => {
          if (!item.href) return
          fezPageOverrides[item.href] = { label: item.name, icon: item.icon }
        })
      })
      loaded = true
    })
    .catch(() => {
      // 接口异常时不影响页面，继续使用静态配置
    })
    .finally(() => {
      loadPromise = null
    })
  return loadPromise
}

// FE 专题区页面名称与图标：后台配置优先，静态配置兜底
export const fezPageMeta = (path, fallbackName) => {
  const dynamic = path ? fezPageOverrides[path] : null
  if (dynamic) {
    return {
      label: dynamic.label,
      icon: resolveIcon(dynamic.icon) || staticFezPageMeta(path, fallbackName).icon
    }
  }
  return staticFezPageMeta(path, fallbackName)
}
