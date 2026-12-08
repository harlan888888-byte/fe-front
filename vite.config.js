import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import { VantResolver } from '@vant/auto-import-resolver'
import path from 'path'
import viteCompression from 'vite-plugin-compression'

// 本地联调后端地址：可通过 fe/front/.env 里的 VITE_BACKEND 覆盖
const BACKEND = process.env.VITE_BACKEND || 'http://192.168.0.183:61'

// Vant 图标字体默认回退到阿里 CDN，CSP 只允许同源字体：构建时改为本地文件
const localVantIconFont = () => ({
  name: 'local-vant-icon-font',
  enforce: 'pre',
  transform(code, id) {
    if (id.includes('vant') && id.includes('.css') && code.includes('at.alicdn.com')) {
      return {
        code: code.replace(/\/\/at\.alicdn\.com\/t\/c\/font_2553510_[^)'"]+/g, '/fonts/vant-icon.woff'),
        map: null
      }
    }
    return null
  }
})

// 换装台独立入口：开发环境把 /swap_gear 映射到 swapgear.html（线上由 nginx 做同样映射并加鉴权）
const swapGearEntry = () => ({
  name: 'swap-gear-entry',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = req.url || ''
      if (url === '/swap_gear' || url.startsWith('/swap_gear/') || url.startsWith('/swap_gear?')) {
        const query = url.includes('?') ? url.slice(url.indexOf('?')) : ''
        req.url = '/swapgear.html' + query
      }
      next()
    })
  }
})

// 换装台专属 chunk 单独放 sg/ 目录，方便服务端只对该目录做鉴权
const isSwapGearChunk = (info) => {
  const name = info.name || ''
  const id = info.facadeModuleId || ''
  return (
    name === 'swapgear' ||
    name.toLowerCase().includes('swapgear') ||
    id.includes('/src/swapgear/') ||
    id.includes('/views/swapgear/')
  )
}

// fe/data 是线上 /static 的源目录：本地开发时共享图标直接读本地，其余 /static 仍走后端
function serveSharedIcons() {
  const dataRoot = fileURLToPath(new URL('./data/', import.meta.url))
  return {
    name: 'serve-fe-data-icons',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = (req.url || '').split('?')[0]
        if (!url.startsWith('/static/icons/')) return next()
        const file = path.join(dataRoot, decodeURIComponent(url.slice('/static/'.length)))
        if (!file.startsWith(dataRoot) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return next()
        res.setHeader('Content-Type', 'image/svg+xml')
        res.setHeader('Cache-Control', 'no-cache')
        fs.createReadStream(file).pipe(res)
      })
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        // 全站沿用了旧的 @import 写法，Sass 3.0 前仅作弃用提示，屏蔽该警告保持构建日志干净
        silenceDeprecations: ['import'],
        additionalData: `@use "@/styles/_variables.scss" as *;`
      }
    }
  },
  plugins: [
    localVantIconFont(),
    swapGearEntry(),
    // 图片统一放在 data/img 由 nginx 提供，不参与打包
    vue({ template: { transformAssetUrls: false } }),
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia'],
      dts: 'src/types/auto-imports.d.ts',
      include: [/\.vue$/, /\.vue\?vue/, /\.ts$/, /\.tsx$/],
      resolvers: [ElementPlusResolver(), VantResolver()]
    }),
    Components({
      dirs: ['src/components'],
      extensions: ['vue'],
      deep: true,
      resolvers: [ElementPlusResolver(), VantResolver()],
      dts: 'src/types/components.d.ts'
    }),
    viteCompression({
      algorithm: 'gzip',
      threshold: 10240,
      deleteOriginFile: false,
      compress: true,
      verbose: true
    })
  ],
  base: '/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    chunkSizeWarningLimit: 1500,
    reportCompressedSize: false,
    rollupOptions: {
      // 主站与换装台两个入口，产物都在同一个 dist
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        swapgear: fileURLToPath(new URL('./swapgear.html', import.meta.url))
      },
      // /static 下的资源由 nginx 提供（指向 fe/data），标记为外部依赖，构建时不再尝试解析
      external: [/^\/static\//],
      onwarn(warning, warn) {
        if (warning.message && warning.message.includes('#__PURE__')) return
        warn(warning)
      },
      output: {
        assetFileNames: (assetInfo) => {
          const extname = path.extname(assetInfo.name).toLowerCase()
          if (/\.(png|jpe?g|gif|svg|webp|ico)$/.test(extname)) {
            return 'images/[name]-[hash][extname]'
          } else if (/\.(woff2?|eot|ttf|otf)$/.test(extname)) {
            return 'fonts/[name]-[hash][extname]'
          } else if (/\.(css|less|scss|sass|styl)$/.test(extname)) {
            return 'style/[name]-[hash][extname]'
          }
          return 'others/[name]-[hash][extname]'
        },
        chunkFileNames: (info) =>
          isSwapGearChunk(info) ? 'sg/[name]-[hash].js' : 'js/[name]-[hash].js',
        entryFileNames: (info) =>
          isSwapGearChunk(info) ? 'sg/[name]-[hash].js' : 'js/[name]-[hash].js',
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          utils: ['axios'],
          vant: ['vant']
        }
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: 3500,
    open: true,
    proxy: {
      '/api': {
        target: BACKEND,
        changeOrigin: true
      },
      '/static': {
        target: BACKEND,
        changeOrigin: true
      },
      // 同一域名下的其他静态子项目，暂时继续由旧项目提供
      '/mc': { target: BACKEND, changeOrigin: true },
      '/l4d2': { target: BACKEND, changeOrigin: true },
      '/toolroom': { target: BACKEND, changeOrigin: true },
      '/admin': { target: BACKEND, changeOrigin: true },
      '/ch': { target: BACKEND, changeOrigin: true },
      '/ny': { target: BACKEND, changeOrigin: true },
      // 分组工具（旧版独立静态页，含 /grouping.html 与 /grouping/ 下的资源）
      '/grouping': { target: BACKEND, changeOrigin: true },
      // 站内信息 WebSocket：转发到本机 ws 服务，局域网其他设备也能直连开发服务器
      '/ws': {
        target: 'ws://127.0.0.1:9502',
        ws: true,
        changeOrigin: true
      }
    }
  }
})
