<template>
  <div class="pet3d_page">
    <div class="pet3d_app">
      <aside class="pet3d_side">
        <h1 class="pet3d_title">宠物列表</h1>
        <div class="pet3d_list">
          <button
            v-for="(p, i) in pets"
            :key="p.pet_id"
            class="pet3d_pet"
            :class="{ on: i === cur }"
            :disabled="loading"
            @click="show(i)"
          >{{ p.pet_name }}</button>
        </div>
        <button
          class="pet3d_toggle"
          :class="{ on: optsOpen }"
          @click="optsOpen = !optsOpen"
        >{{ optsOpen ? '收起设置' : '显示设置' }}</button>
        <div class="pet3d_opts" :class="{ 'is-open': optsOpen }">
          <label><input v-model="rotOn" type="checkbox"> 自动旋转</label>
          <div v-show="rotOn" class="pet3d_rotopts">
            <div class="pet3d_row">
              <span>方向</span>
              <select v-model.number="rotDir">
                <option :value="1">顺时针</option>
                <option :value="-1">逆时针</option>
              </select>
            </div>
            <div class="pet3d_row">
              <span>倍速</span>
              <input v-model.number="rotSpd" type="range" min="0.2" max="3" step="0.1">
              <span class="pet3d_val">{{ rotSpd.toFixed(1) }}x</span>
            </div>
          </div>
          <label><input v-model="wire" type="checkbox"> 线框模式</label>
          <div class="pet3d_sub">背景色</div>
          <div class="pet3d_bgs">
            <button
              v-for="c in BG_COLORS"
              :key="c"
              :style="{ background: c }"
              :title="c"
              @click="setBg(c)"
            ></button>
          </div>
          <button class="pet3d_btn" @click="saveImage">保存为图片</button>
        </div>
      </aside>
      <div class="pet3d_view">
        <canvas ref="canvasRef" class="pet3d_canvas"></canvas>
        <div v-if="loading" class="pet3d_status">模型加载中…</div>
        <div v-else-if="errorMsg" class="pet3d_status is_error">{{ errorMsg }}</div>
        <div class="pet3d_hint">
          <span class="hint_pc">拖动旋转・滚轮缩放・右键拖动平移</span>
          <span class="hint_mb">单指拖动旋转・双指缩放/平移</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { getPet3dList, getPet3dModel, getPet3dTex } from '@/api/pet3d'

const BG_COLORS = ['#3a3d45', '#ffffff', '#b9d3e8', '#000000', '#00b140', '#fb7299']
const CFG_KEY = 'fez_pet3d_cfg'

// 读取本地持久化的配置
const readCfg = () => {
  try {
    return JSON.parse(localStorage.getItem(CFG_KEY)) || {}
  } catch (e) {
    return {}
  }
}
const cfg = readCfg()

const canvasRef = ref(null)
const pets = ref([])
const cur = ref(-1)
const loading = ref(false)
const errorMsg = ref('')
const rotOn = ref(typeof cfg.rot === 'boolean' ? cfg.rot : true)
const rotDir = ref(cfg.dir === -1 ? -1 : 1)
const rotSpd = ref(cfg.spd || 1)
const wire = ref(typeof cfg.wire === 'boolean' ? cfg.wire : false)
// 移动端设置面板折叠状态（桌面端始终展开）
const optsOpen = ref(false)

let renderer = null
let scene = null
let camera = null
let controls = null
let group = null
let materials = []
let bg = cfg.bg || BG_COLORS[0]
let rafId = 0
let resizeObserver = null
// 贴图的对象地址，切换宠物时释放
let objUrls = []
// 防止快速切换时旧请求覆盖新模型
let loadSeq = 0

const saveCfg = () => {
  try {
    const pet = pets.value[cur.value]
    localStorage.setItem(CFG_KEY, JSON.stringify({
      rot: rotOn.value,
      dir: rotDir.value,
      spd: rotSpd.value,
      wire: wire.value,
      bg,
      petId: pet ? pet.pet_id : 0
    }))
  } catch (e) {
    /* ignore */
  }
}

// base64 → TypedArray
const dec = (b, T) => {
  const s = atob(b)
  const u = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i)
  return new T(u.buffer)
}

const loader = new THREE.TextureLoader()

// 资源内存缓存：pet_id -> { meshes, texBlobs }，同一页面内切换/重复查看不再重新请求
const dataCache = new Map()

async function fetchPetData(pet) {
  const cached = dataCache.get(pet.pet_id)
  if (cached) return cached
  const [modelRes, ...texRes] = await Promise.all([
    getPet3dModel(pet.model_url),
    ...pet.tex_urls.map((u) => getPet3dTex(u))
  ])
  const data = {
    meshes: (modelRes.data && modelRes.data.meshes) || [],
    texBlobs: texRes.map((r) => r.data)
  }
  dataCache.set(pet.pet_id, data)
  return data
}

const clearGroup = () => {
  if (group) {
    scene.remove(group)
    group.traverse((o) => {
      if (o.geometry) o.geometry.dispose()
      if (o.material && o.material.map) o.material.map.dispose()
      if (o.material) o.material.dispose()
    })
    group = null
  }
  materials = []
  objUrls.forEach((u) => URL.revokeObjectURL(u))
  objUrls = []
}

async function show(k) {
  const pet = pets.value[k]
  if (!pet) return
  const seq = ++loadSeq
  loading.value = true
  errorMsg.value = ''
  try {
    const data = await fetchPetData(pet)
    if (seq !== loadSeq) return

    const meshes = data.meshes
    // 必须先清掉旧的（含 revoke 旧 blob URL），再创建新 URL，
    // 否则 clearGroup 会把刚创建、尚未加载完的贴图 URL 一并撤销，导致贴图加载失败、模型变黑
    clearGroup()
    const tex = data.texBlobs.map((blob) => {
      const u = URL.createObjectURL(blob)
      objUrls.push(u)
      const t = loader.load(u)
      t.encoding = THREE.sRGBEncoding
      t.flipY = false
      return t
    })

    group = new THREE.Group()
    materials = []
    for (const m of meshes) {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.BufferAttribute(dec(m.p, Float32Array), 3))
      g.setAttribute('normal', new THREE.BufferAttribute(dec(m.n, Float32Array), 3))
      g.setAttribute('uv', new THREE.BufferAttribute(dec(m.u, Float32Array), 2))
      g.setIndex(new THREE.BufferAttribute(dec(m.i, Uint16Array), 1))
      const mt = new THREE.MeshLambertMaterial({
        map: tex[m.tex] || tex[0],
        side: THREE.DoubleSide,
        alphaTest: m.alpha ? 0.4 : 0,
        transparent: false,
        wireframe: wire.value
      })
      materials.push(mt)
      group.add(new THREE.Mesh(g, mt))
    }
    group.scale.z = -1
    scene.add(group)

    const box = new THREE.Box3().setFromObject(group)
    const c = box.getCenter(new THREE.Vector3())
    const s = box.getSize(new THREE.Vector3()).length()
    controls.target.copy(c)
    camera.position.set(c.x + s * 0.2, c.y + s * 0.25, c.z + s * 1.35)
    camera.near = s / 100
    camera.far = s * 20
    camera.updateProjectionMatrix()
    controls.update()
    cur.value = k
    saveCfg()
  } catch (e) {
    if (seq === loadSeq) {
      errorMsg.value = '模型加载失败，请刷新页面重试'
    }
  } finally {
    if (seq === loadSeq) loading.value = false
  }
}

const loadList = async () => {
  loading.value = true
  errorMsg.value = ''
  try {
    const res = await getPet3dList()
    pets.value = Array.isArray(res.data) ? res.data : []
    if (pets.value.length === 0) {
      errorMsg.value = '暂无宠物数据'
      return
    }
    const savedId = Number(cfg.petId)
    let idx = pets.value.findIndex((p) => p.pet_id === savedId)
    if (idx < 0) idx = 0
    await show(idx)
  } catch (e) {
    errorMsg.value = '宠物数据加载失败，请刷新页面重试'
  } finally {
    loading.value = false
  }
}

const setBg = (c) => {
  bg = c
  scene.background = new THREE.Color(c)
  saveCfg()
}

const saveImage = () => {
  const pet = pets.value[cur.value]
  renderer.render(scene, camera)
  const a = document.createElement('a')
  a.href = canvasRef.value.toDataURL('image/png')
  a.download = (pet ? pet.pet_name : '宠物') + '.png'
  a.click()
}

watch(wire, (v) => {
  materials.forEach((m) => { m.wireframe = v })
  saveCfg()
})
watch([rotOn, rotDir, rotSpd], saveCfg)

const resize = () => {
  const cv = canvasRef.value
  if (!cv || !renderer) return
  const w = cv.clientWidth
  const h = cv.clientHeight
  if (!w || !h) return
  renderer.setSize(w, h, false)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
}

onMounted(() => {
  const cv = canvasRef.value
  renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.outputEncoding = THREE.sRGBEncoding

  scene = new THREE.Scene()
  scene.background = new THREE.Color(bg)
  camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100)
  controls = new OrbitControls(camera, cv)
  controls.enableDamping = true

  scene.add(new THREE.HemisphereLight(0xffffff, 0x555566, 0.85))
  const dl = new THREE.DirectionalLight(0xffffff, 0.6)
  dl.position.set(2, 3, -2)
  scene.add(dl)

  // 容器尺寸变化（窗口缩放、侧边栏收起/展开）都要同步渲染尺寸
  resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(cv)
  resize()

  const loop = () => {
    rafId = requestAnimationFrame(loop)
    if (rotOn.value && group) group.rotation.y -= 0.006 * rotSpd.value * rotDir.value
    controls.update()
    renderer.render(scene, camera)
  }
  loop()

  loadList()
})

onBeforeUnmount(() => {
  loadSeq++
  cancelAnimationFrame(rafId)
  if (resizeObserver) resizeObserver.disconnect()
  clearGroup()
  if (controls) controls.dispose()
  if (renderer) renderer.dispose()
})
</script>

<style lang="scss" scoped>
.pet3d_page {
  --pet3d-bg: #1b1c20;
  --pet3d-panel: #26282e;
  --pet3d-fg: #ececee;
  --pet3d-mut: #9a9ca4;
  --pet3d-acc: #fb7299;
  --pet3d-line: #383a42;

  position: fixed;
  top: 60px;
  right: 0;
  bottom: 0;
  left: var(--fez-nav-width, 200px);
  z-index: 2;
  background: var(--pet3d-bg);
  color: var(--pet3d-fg);
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
    Arial, sans-serif;
  font-size: 14px;
  line-height: 1.5;
  transition: left 0.3s ease;

  * {
    box-sizing: border-box;
  }
}

.pet3d_app {
  display: flex;
  height: 100%;
}

.pet3d_side {
  width: 240px;
  flex: none;
  background: var(--pet3d-panel);
  border-right: 1px solid var(--pet3d-line);
  padding: 14px;
  overflow: auto;
}

.pet3d_title {
  font-size: 16px;
  margin: 0 0 12px;
}

.pet3d_pet {
  display: block;
  width: 100%;
  text-align: left;
  background: none;
  border: 1px solid var(--pet3d-line);
  color: var(--pet3d-fg);
  border-radius: 8px;
  padding: 8px 10px;
  margin: 6px 0;
  cursor: pointer;
  font: inherit;

  &:hover {
    border-color: var(--pet3d-mut);
  }

  &:disabled {
    cursor: progress;
    opacity: 0.7;
  }

  &.on {
    border-color: var(--pet3d-acc);
    background: #2f3138;
  }
}

.pet3d_toggle {
  display: none;
}

.pet3d_opts {
  margin-top: 14px;
  font-size: 13px;

  label {
    display: block;
    margin: 6px 0;
    cursor: pointer;

    input[type='checkbox'] {
      accent-color: var(--pet3d-acc);
    }
  }
}

.pet3d_rotopts {
  margin: 2px 0 6px 22px;
}

.pet3d_row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 6px 0;

  > span:first-child {
    flex: none;
    color: var(--pet3d-mut);
  }

  select {
    flex: none;
    background: #2f3138;
    color: var(--pet3d-fg);
    border: 1px solid var(--pet3d-line);
    border-radius: 6px;
    padding: 3px 6px;
    font: inherit;
  }

  input[type='range'] {
    flex: 1;
    min-width: 0;
    accent-color: var(--pet3d-acc);

    &::-webkit-slider-thumb {
      background: var(--pet3d-acc);
    }

    &::-moz-range-thumb {
      background: var(--pet3d-acc);
      border: none;
    }
  }
}

.pet3d_val {
  flex: none;
  width: 34px;
  text-align: right;
  color: var(--pet3d-mut);
  font-size: 12px;
}

.pet3d_sub {
  margin-top: 8px;
  color: var(--pet3d-mut);
  font-size: 12px;
}

.pet3d_bgs {
  display: flex;
  gap: 6px;
  margin-top: 6px;

  button {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    border: 1px solid var(--pet3d-line);
    cursor: pointer;
  }
}

.pet3d_btn {
  margin-top: 10px;
  width: 100%;
  padding: 8px;
  border-radius: 8px;
  border: 1px solid var(--pet3d-acc);
  background: none;
  color: var(--pet3d-acc);
  font: inherit;
  cursor: pointer;
}

.pet3d_view {
  flex: 1;
  position: relative;
  min-width: 0;
}

.pet3d_canvas {
  display: block;
  width: 100%;
  height: 100%;
  touch-action: none;
}

.pet3d_status {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 8px 14px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.55);
  color: var(--pet3d-fg);
  font-size: 13px;
  pointer-events: none;

  &.is_error {
    color: #ff8a8a;
  }
}

.pet3d_hint {
  position: absolute;
  left: 12px;
  bottom: 10px;
  font-size: 12px;
  color: var(--pet3d-mut);
  pointer-events: none;
}

.hint_mb {
  display: none;
}

@media screen and (max-width: 800px) {
  /* 移动端隐藏左侧菜单栏与右侧 QQ 组件，避免遮挡 3D 视图 */
  :global(.pet_preview_body .left_nav_bar),
  :global(.pet_preview_body .rb-qq-btn),
  :global(.pet_preview_body .rb-qqcode) {
    display: none !important;
  }

  /* 小屏幕隐藏左侧导航，让查看器占满可用宽度 */
  .pet3d_page {
    top: 3rem;
    left: 0;
    z-index: 1000;
    font-size: 13px;
  }

  .pet3d_app {
    flex-direction: column;
  }

  /* 宠物选择改为横向滚动条，设置项默认折叠，给 3D 视图留出高度 */
  .pet3d_side {
    width: 100%;
    height: auto;
    max-height: none;
    flex: none;
    padding: 10px 12px 12px;
    border-right: none;
    border-bottom: 1px solid var(--pet3d-line);
    overflow: visible;
  }

  .pet3d_title {
    display: none;
  }

  .pet3d_list {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding-bottom: 2px;
    overscroll-behavior-x: contain;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  .pet3d_pet {
    flex: none;
    width: auto;
    margin: 0;
    padding: 7px 12px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .pet3d_toggle {
    display: block;
    width: 100%;
    margin-top: 8px;
    padding: 7px;
    border-radius: 8px;
    border: 1px solid var(--pet3d-line);
    background: none;
    color: var(--pet3d-mut);
    font: inherit;
    cursor: pointer;

    &.on {
      color: var(--pet3d-acc);
      border-color: var(--pet3d-acc);
    }
  }

  .pet3d_opts {
    display: none;
    margin-top: 8px;
    max-height: 32vh;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior: contain;

    &.is-open {
      display: block;
    }
  }

  .pet3d_rotopts {
    margin-left: 0;
  }

  .pet3d_bgs button {
    width: 32px;
    height: 32px;
  }

  .pet3d_btn {
    padding: 9px;
  }

  .pet3d_view {
    flex: 1;
    min-height: 0;
  }

  .pet3d_hint {
    left: 10px;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    font-size: 11px;
  }

  .hint_pc {
    display: none;
  }

  .hint_mb {
    display: inline;
  }
}
</style>
