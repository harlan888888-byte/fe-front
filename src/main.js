import { createApp } from 'vue'
// Element Plus 按需引入：组件与样式由 vite 插件 unplugin-vue-components / unplugin-auto-import 自动处理。
// 函数式组件（ElMessage / ElMessageBox）是直接调用而非模板标签，需显式引入样式。
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/message-box/style/css'
// PC 端图片预览（el-image-viewer）为模板组件，按需插件可能不注入样式，这里显式引入
import 'element-plus/es/components/image-viewer/style/css'
// Element Plus 暗色变量（html.dark 时生效），配合站点白天/黑夜切换
import 'element-plus/theme-chalk/dark/css-vars.css'
// Vant 全量样式：移动端图片预览(showImagePreview)等函数式组件 teleport 到 body，
// 需全局样式才能生效（按需引入的 resolver 对函数调用不一定注入样式，这里直接引全量最稳妥）
import 'vant/lib/index.css'
import pinia from './stores'
import App from './App.vue'
import router from './router'
import './styles/vue-common.scss'
import './styles/index.scss'
import './styles/legacy/common.scss'
import './styles/legacy/nav.scss'
import './styles/legacy/tool-global.scss'
// 技能模拟器职业样式（作用于共享的 SkillSimulatorBase 组件，需全局引入）
import './styles/legacy/warrior.scss'
import './styles/legacy/swordsman.scss'
import './styles/legacy/ranger.scss'
import './styles/legacy/boxer.scss'
import './styles/legacy/master.scss'
// 夜间模式覆盖样式：必须放在所有站点样式之后，才能压过硬编码浅色
import './styles/theme-dark.scss'
import { trackPageVisit } from './utils/pageVisit'
import { captureError, initMonitor } from './utils/monitor'
import { initTheme } from './composables/useTheme'

// 挂载前先应用本地保存的主题，避免首屏闪烁
initTheme()

// 全局错误上报：JS 运行时错误 / 未捕获 Promise / 资源加载失败
initMonitor()

const app = createApp(App)

// Vue 组件内错误统一交给监控上报，避免只停留在控制台
app.config.errorHandler = (err, instance, info) => {
  captureError(err, info)
  if (import.meta.env.DEV) console.error(err, info)
}

app.use(pinia)
app.use(router)

// 前台页面访问埋点：每次路由切换记录页面路径与中文名称
router.afterEach((to, from) => {
  trackPageVisit(to, from)
})

app.mount('#app')
