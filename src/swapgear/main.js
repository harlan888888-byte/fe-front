import { createApp } from 'vue'
// 换装台独立入口：与主站共用源码与依赖，但打包成独立 HTML/入口 chunk，
// 便于服务端只对换装台的入口和 chunk 做鉴权，主站 bundle 不含换装台代码。
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/message-box/style/css'
import 'element-plus/es/components/image-viewer/style/css'
import pinia from '@/stores'
import App from './App.vue'
import router from './router'
import '@/styles/vue-common.scss'
import '@/styles/index.scss'
import '@/styles/legacy/common.scss'
import '@/styles/legacy/tool-global.scss'

// 与主站换装台时期保持一致的 body 样式（原路由 meta.bodyClass）
document.body.className = 'tool_index_body no_bg'

const app = createApp(App)
app.use(pinia)
app.use(router)
app.mount('#app')
