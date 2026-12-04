import { computed, onMounted, ref, watch } from 'vue'

const STORAGE_KEY = 'fe_site_theme'

function readStoredTheme() {
  return localStorage.getItem(STORAGE_KEY) === 'dark' ? 'dark' : 'light'
}

const currentTheme = ref(readStoredTheme())

function applyTheme(theme) {
  const dark = theme === 'dark'
  const root = document.documentElement
  // Element Plus 的暗色变量挂在 html.dark 上；站点自定义样式挂在 html[data-theme='dark'] 上
  root.classList.toggle('dark', dark)
  if (dark) {
    root.setAttribute('data-theme', 'dark')
  } else {
    root.removeAttribute('data-theme')
  }
  root.style.colorScheme = dark ? 'dark' : 'light'
  // 通知需要跟随主题重绘的组件（如 echarts）
  window.dispatchEvent(new CustomEvent('fe-theme-change', { detail: { dark } }))
}

export function initTheme() {
  currentTheme.value = readStoredTheme()
  applyTheme(currentTheme.value)
}

export function syncTheme() {
  applyTheme(currentTheme.value)
}

export function useTheme() {
  onMounted(initTheme)

  watch(currentTheme, (val) => {
    localStorage.setItem(STORAGE_KEY, val)
    applyTheme(val)
  })

  const isDark = computed(() => currentTheme.value === 'dark')

  function toggleTheme() {
    currentTheme.value = currentTheme.value === 'dark' ? 'light' : 'dark'
  }

  return { currentTheme, isDark, toggleTheme, syncTheme }
}
