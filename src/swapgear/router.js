import { createRouter, createWebHistory } from 'vue-router'

// 换装台独立路由：访问地址仍是 /swap_gear（history 模式，无 #）
// 入口挂在 /swap_gear 下，base 跟随实际访问路径，404 页面为 /swap_gear/404
const base = /^\/swap_gear(\/|$)/.test(window.location.pathname) ? '/swap_gear' : '/'
const routes = [
  {
    path: '/',
    name: 'SwapGear',
    component: () => import('./Gate.vue')
  },
  {
    path: '/404',
    name: 'SwapGearNotFound',
    component: () => import('@/views/swapgear/NotFound.vue')
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/404'
  }
]

export default createRouter({
  history: createWebHistory(base),
  routes
})
