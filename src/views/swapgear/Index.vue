<template>
  <div class="swap_gear_page">
    <header>
      <img class="logo" :src="LOGO" alt="魔方空间" />
      <h1>魔方空间</h1>
      <span class="pill">国服FEZ</span>
      <button class="primary" :disabled="cnBusy" @click="pickDir('cn')">
        ① 国服 Data（写入目标）
      </button>
      <button class="primary" :disabled="jpBusy" @click="pickDir('jp')">
        ② 日服 DATA（外观来源）
      </button>
      <button
        class="gray"
        title="清空搜索、筛选条件和图标位移"
        @click="resetUI"
      >
        恢复默认
      </button>
      <button v-if="reuseReady" class="primary" @click="reuseDirs">
        使用上次的文件夹
      </button>
      <span class="status">
        <span :class="cnOk ? 'ok' : 'off'">{{ cnLabel }}</span>
        <span :class="jpOk ? 'ok' : 'off'">{{ jpLabel }}</span>
        <span v-if="scanText" class="scan">{{ scanText }}</span>
      </span>
      <button class="add" :disabled="!canAdd" @click="openAddDlg">
        加入方案
      </button>
      <button class="primary apply" :disabled="!canApply" @click="onApply">
        执行替换
      </button>
    </header>
    <div v-if="connErr" class="banner">{{ connErr }}</div>

    <main>
      <section class="col">
        <h2>左栏 · 国服装备 <small>（要替换掉的那件）</small></h2>
        <div class="filters">
          <el-popover
            v-model:visible="filterPop.L"
            placement="bottom-start"
            :width="250"
            trigger="click"
            popper-class="sg-filter-pop"
          >
            <template #reference>
              <div class="sg-filter-trigger">{{ filterText(left) }}</div>
            </template>
            <div class="sg-filter-panels">
              <div class="sg-filter-col">
                <div class="sg-filter-title">部位</div>
                <div class="sg-filter-list">
                  <div
                    class="sg-filter-item"
                    :class="{ on: left.slot === 'all' }"
                    @click="pickSlot('L', 'all')"
                  >
                    全部
                  </div>
                  <div
                    v-for="s in SLOT_OPTS"
                    :key="s.value"
                    class="sg-filter-item"
                    :class="{ on: left.slot === s.value }"
                    @click="pickSlot('L', s.value)"
                  >
                    {{ s.label }}
                  </div>
                </div>
              </div>
              <div class="sg-filter-col">
                <div class="sg-filter-title">性别</div>
                <div class="sg-filter-list">
                  <div
                    class="sg-filter-item"
                    :class="{ on: left.sex === 'all' }"
                    @click="pickSex('L', 'all')"
                  >
                    不限
                  </div>
                  <div
                    class="sg-filter-item"
                    :class="{ on: left.sex === 'm' }"
                    @click="pickSex('L', 'm')"
                  >
                    男
                  </div>
                  <div
                    class="sg-filter-item"
                    :class="{ on: left.sex === 'w' }"
                    @click="pickSex('L', 'w')"
                  >
                    女
                  </div>
                </div>
              </div>
            </div>
          </el-popover>
          <el-input
            v-model="left.keyword"
            placeholder="搜装备名"
            clearable
            @input="onKeyword('L')"
            @clear="onKeyword('L')"
          />
        </div>
        <div ref="listL" class="list" @scroll="onScroll('L')">
          <div
            v-for="it in left.items"
            :key="it.id"
            class="row"
            :class="{ sel: leftSel && leftSel.id === it.id }"
            @click="selectItem('L', it)"
          >
            <span class="ico" :style="icoStyle(it, left.sex)"></span>
            <span class="info"
              ><span class="nm">{{ it.name }}</span></span
            >
            <span v-if="slotLabel(it.slot)" class="tag">{{
              slotLabel(it.slot)
            }}</span>
          </div>
          <div v-if="left.loading" class="empty">加载中…</div>
          <div v-else-if="!left.more && left.items.length" class="empty">
            已经到底
          </div>
          <div v-else-if="!left.items.length" class="empty">没有匹配项</div>
        </div>
        <div class="foot">
          <span class="pick">{{
            leftSel ? '已选：' + leftSel.name : '未选择'
          }}</span>
        </div>
      </section>

      <section class="col">
        <h2>右栏 · 日服外观 <small>（要换成的样子）</small></h2>
        <div class="filters">
          <el-popover
            v-model:visible="filterPop.R"
            placement="bottom-start"
            :width="250"
            trigger="click"
            popper-class="sg-filter-pop"
          >
            <template #reference>
              <div class="sg-filter-trigger">{{ filterText(right) }}</div>
            </template>
            <div class="sg-filter-panels">
              <div class="sg-filter-col">
                <div class="sg-filter-title">部位</div>
                <div class="sg-filter-list">
                  <div
                    class="sg-filter-item"
                    :class="{ on: right.slot === 'all' }"
                    @click="pickSlot('R', 'all')"
                  >
                    全部
                  </div>
                  <div
                    v-for="s in SLOT_OPTS"
                    :key="s.value"
                    class="sg-filter-item"
                    :class="{ on: right.slot === s.value }"
                    @click="pickSlot('R', s.value)"
                  >
                    {{ s.label }}
                  </div>
                </div>
              </div>
              <div class="sg-filter-col">
                <div class="sg-filter-title">性别</div>
                <div class="sg-filter-list">
                  <div
                    class="sg-filter-item"
                    :class="{ on: right.sex === 'all' }"
                    @click="pickSex('R', 'all')"
                  >
                    不限
                  </div>
                  <div
                    class="sg-filter-item"
                    :class="{ on: right.sex === 'm' }"
                    @click="pickSex('R', 'm')"
                  >
                    男
                  </div>
                  <div
                    class="sg-filter-item"
                    :class="{ on: right.sex === 'w' }"
                    @click="pickSex('R', 'w')"
                  >
                    女
                  </div>
                </div>
              </div>
            </div>
          </el-popover>
          <el-input
            v-model="right.keyword"
            placeholder="搜装备名"
            clearable
            @input="onKeyword('R')"
            @clear="onKeyword('R')"
          />
        </div>
        <div ref="listR" class="list" @scroll="onScroll('R')">
          <div
            v-for="it in right.items"
            :key="it.id"
            class="row"
            :class="{ sel: rightSel && rightSel.id === it.id }"
            @click="selectItem('R', it)"
          >
            <span class="ico" :style="icoStyle(it, right.sex)"></span>
            <span class="info">
              <span class="nm">{{ it.name || it.ja }}</span>
              <span v-if="it.name && it.ja" class="meta">{{ it.ja }}</span>
            </span>
            <span v-if="slotLabel(it.slot)" class="tag">{{
              slotLabel(it.slot)
            }}</span>
          </div>
          <div v-if="right.loading" class="empty">加载中…</div>
          <div v-else-if="!right.more && right.items.length" class="empty">
            已经到底
          </div>
          <div v-else-if="!right.items.length" class="empty">没有匹配项</div>
        </div>
        <div class="foot">
          <span class="pick">{{
            rightSel ? '已选：' + (rightSel.name || rightSel.ja) : '未选择'
          }}</span>
        </div>
      </section>

      <section class="col logcol">
        <div class="half">
          <h2 class="h2row">
            <span>替换方案</span>
            <span class="planops">
              <el-input
                v-model="entryKeyword"
                class="plan-search"
                placeholder="搜索条目"
                clearable
                autocomplete="off"
                @input="onEntryKeyword"
                @clear="onEntryKeyword"
              />
              <el-select
                v-model="planFilter"
                class="plan-sel"
                @change="loadEntries"
              >
                <el-option
                  :value="0"
                  :label="'全部（' + allCount + ' 条）'"
                />
                <el-option
                  v-for="p in planOptions"
                  :key="p.plan_id"
                  :value="p.plan_id"
                  :label="planLabel(p)"
                />
              </el-select>
              <button @click="openNewPlan">新增方案</button>
              <button @click="openEditPlans">编辑方案</button>
            </span>
          </h2>
          <div class="planbar">
            <label class="chkall">
              <input
                type="checkbox"
                :checked="allChecked"
                :indeterminate="someChecked"
                @change="toggleAll($event.target.checked)"
              />
              全选
            </label>
            <button :disabled="!checked.size" @click="openCopyDlg">
              复制到
            </button>
            <button class="danger" :disabled="!checked.size" @click="deleteChecked">
              批量删除
            </button>
            <button :disabled="!checkedRestorable" @click="restoreChecked">
              批量恢复
            </button>
            <span class="cnt">共 {{ entries.length }} 条</span>
            <button class="danger" @click="restoreAllEntries">恢复全部</button>
          </div>
          <div class="swaplist">
            <div
              v-for="e in entries"
              :key="e.entry_id"
              class="it"
              :class="stateCls(e.state)"
            >
              <input
                class="cb"
                type="checkbox"
                :checked="checked.has(e.entry_id)"
                @change="toggleOne(e.entry_id, $event.target.checked)"
              />
              <span class="info2">
                <span class="nm2">{{ e.cn_name }} → {{ e.jp_name }}</span>
              </span>
              <span v-if="showPlanTag" class="pl2">{{ e.plan_name }}</span>
              <span class="st2">{{ STATE_TEXT[e.state] }}</span>
              <span class="ops">
                <button v-if="e.state === 1" @click="restoreOne(e)">
                  恢复
                </button>
                <button v-else class="danger" @click="deleteEntry(e)">
                  删除
                </button>
              </span>
            </div>
            <div v-if="!entries.length" class="empty">还没有替换条目</div>
          </div>
        </div>
        <div class="half loghalf">
          <div class="logwrap">
            <button class="log-title" type="button" title="消息台">消息台</button>
            <div ref="logBox" class="log">
              <div v-for="(l, i) in logs" :key="i" :class="l.cls">
                [{{ l.t }}] {{ l.text }}
              </div>
              <div v-if="progText" class="warn">
                {{ progText }}… {{ progSecs }} 秒
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    <div class="hintbar">
      <span class="speaker" title="提示" aria-label="提示">
        <svg viewBox="0 0 1024 1024" width="18" height="18" aria-hidden="true">
          <path
            fill="currentColor"
            d="M512 64a64 64 0 0 1 64 64v64H448v-64a64 64 0 0 1 64-64"
          />
          <path
            fill="currentColor"
            d="M256 768h512V448a256 256 0 1 0-512 0zm256-640a320 320 0 0 1 320 320v384H192V448a320 320 0 0 1 320-320"
          />
          <path
            fill="currentColor"
            d="M96 768h832q32 0 32 32t-32 32H96q-32 0-32-32t32-32m352 128h128a64 64 0 0 1-128 0"
          />
        </svg>
      </span>
      <div class="hint">
        日服DATA文件可进QQ群160573232下载。点击「执行替换」后，等消息台提示「换装成功」，再完全退出并重启客户端才生效。<br />
        使用换装台期间请勿开启代理、加速器或 VPN，否则可能被限制访问。
      </div>
    </div>

    <el-dialog
      v-model="addDlg.open"
      append-to-body
      class="sg-dialog"
      title="选择要加入的方案"
      width="380px"
    >
      <el-radio-group v-model="addDlg.planId" class="planpick">
        <el-radio v-for="p in planOptions" :key="p.plan_id" :value="p.plan_id">
          {{ planLabel(p) }}
        </el-radio>
      </el-radio-group>
      <template #footer>
        <el-button @click="addDlg.open = false">取消</el-button>
        <el-button
          type="primary"
          :loading="addDlg.saving"
          @click="confirmAddEntry"
          >加入</el-button
        >
      </template>
    </el-dialog>

    <el-dialog
      v-model="newDlg.open"
      append-to-body
      class="sg-dialog"
      title="新增方案"
      width="380px"
      @opened="focusNewName"
    >
      <el-input
        ref="newNameInput"
        v-model="newDlg.name"
        maxlength="50"
        show-word-limit
        clearable
        placeholder="例如：夏日套装"
        @keyup.enter="submitNewPlan"
      />
      <template #footer>
        <el-button @click="newDlg.open = false">取消</el-button>
        <el-button
          type="primary"
          :loading="newDlg.saving"
          @click="submitNewPlan"
          >确定</el-button
        >
      </template>
    </el-dialog>

    <el-dialog
      v-model="copyDlg.open"
      append-to-body
      class="sg-dialog"
      title="复制到方案"
      width="400px"
    >
      <p class="copy_tip">已选 {{ checked.size }} 条，复制到：</p>
      <el-radio-group v-model="copyDlg.planId" class="planpick">
        <el-radio v-for="p in planOptions" :key="p.plan_id" :value="p.plan_id">
          {{ p.name }} {{ p.entry_count }} 条<span v-if="p.is_default"> ·默认</span>
        </el-radio>
      </el-radio-group>
      <p class="copy_tip">
        目标方案里已存在的同款条目会自动跳过，并在消息台列出。
      </p>
      <template #footer>
        <el-button @click="copyDlg.open = false">取消</el-button>
        <el-button
          type="primary"
          :loading="copyDlg.saving"
          :disabled="!copyDlg.planId"
          @click="submitCopy"
          >复制</el-button
        >
      </template>
    </el-dialog>

    <el-dialog
      v-model="editDlg.open"
      append-to-body
      class="sg-dialog"
      title="编辑方案"
      width="460px"
      @opened="focusEditName"
    >
      <div v-for="(p, idx) in editDlg.list" :key="p.plan_id" class="planrow">
        <el-input
          :ref="(el) => setEditInput(el, idx)"
          v-model="p.name"
          maxlength="50"
          @keyup.enter="saveEditPlans"
        />
        <span class="cnt">{{ p.entry_count }} 条</span>
        <el-radio
          :model-value="p.is_default"
          :value="true"
          @change="setEditDefault(p.plan_id)"
          >默认</el-radio
        >
        <el-button
          size="small"
          type="danger"
          plain
          @click="deletePlanFromEdit(p)"
          >删除</el-button
        >
      </div>
      <div v-if="!editDlg.list.length" class="empty">还没有方案</div>
      <template #footer>
        <el-button @click="editDlg.open = false">取消</el-button>
        <el-button
          type="primary"
          :loading="editDlg.saving"
          @click="saveEditPlans"
          >保存</el-button
        >
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  reactive,
  ref,
  shallowRef,
  watch
} from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import CryptoJS from 'crypto-js'
import request from '@/utils/request'
import LOGO from './logo'
import {
  PAK,
  TEXW,
  baseOf,
  extOf,
  kindOf,
  gzipB64,
  gunzipB64,
  readEntry,
  readWholePak,
  writeFile,
  pakHandleOf,
  scanModelPaks,
  origCacheGet,
  origCacheSet
} from './engine'

const SLOTS = {
  0: '其他',
  1: '盾',
  2: '单手武器',
  3: '头',
  4: '身体',
  5: '手',
  6: '腿',
  7: '脚',
  8: '饰品',
  9: '弓',
  10: '双手武器'
}
const SLOT_OPTS = ['1', '2', '10', '9', '3', '4', '5', '6', '7', '8', '0'].map(
  (k) => ({ value: k, label: SLOTS[k] })
)
const STATE_TEXT = { 0: '未执行', 1: '已替换', 2: '已恢复' }
const CN_PAK = /^model_pc_.*\.pak$/i
const PAGE_SIZE = 60
const IDB_NAME = 'fez_swap_gear_v1'

const unwrap = (res) => {
  const body = (res && res.data) || {}
  if (body.code === undefined) {
    return body
  }
  if (body.code === 0) {
    return body.data || {}
  }
  const err = new Error(body.message || '请求失败')
  err.code = body.code
  throw err
}
const apiGet = async (url, params) => unwrap(await request.get(url, { params }))
const apiPost = async (url, data) => unwrap(await request.post(url, data))

const logs = ref([])
const logBox = ref(null)
function log(text, cls) {
  const t = new Date().toTimeString().slice(0, 8)
  logs.value.push({ t, text, cls: cls || '' })
  if (logs.value.length > 300) {
    logs.value.splice(0, logs.value.length - 300)
  }
  nextTick(() => {
    const el = logBox.value
    if (el) {
      el.scrollTop = el.scrollHeight
    }
  })
}

const cnDir = ref(null)
const jpDir = ref(null)
const cnIndex = shallowRef(new Map())
const jpCat = shallowRef(null)
const cnBusy = ref(false)
const jpBusy = ref(false)
const busy = ref(false)
const scanText = ref('')
const connErr = ref('')
const reuseReady = ref(false)
let pendingDirs = []
const cnOk = computed(() => !!cnDir.value && cnIndex.value.size > 0)
const jpOk = computed(() => !!jpDir.value)

// 索引里有多少个带模型（mdl）的条目，用来判断目录选得对不对
const countMdl = (index) => {
  let n = 0
  index.forEach((rec) => {
    if (rec && rec.mdl) n++
  })
  return n
}

// 日服模型是否存在，以内置日服目录为准（日服 pak 索引浏览器里读不出来）
const jpStemIndex = { has: (s) => !!(jpCat.value && s && jpCat.value.m[s]) }

// 在所选目录及其下 1~2 层子目录里找「含模型」的目录（模型 pak 索引里有 mdl 条目）
async function autoFindModelDir(handle, matcher) {
  const queue = [{ handle, depth: 0 }]
  let best = null
  while (queue.length) {
    const cur = queue.shift()
    const index = await scanModelPaks(cur.handle, scanProgress, matcher)
    const n = countMdl(index)
    if (n > 0 && (!best || n > best.n)) {
      best = { dir: cur.handle, index, n }
      if (n >= 1000) {
        break
      }
    }
    if (cur.depth >= 2 || n >= 1000) {
      continue
    }
    try {
      for await (const [name, h] of cur.handle.entries()) {
        if (h.kind === 'directory' && !/^(\$|\.)/.test(name)) {
          queue.push({ handle: h, depth: cur.depth + 1 })
        }
      }
    } catch (_) {}
  }
  return best
}

// 目录名大小写不固定（Data / DATA / data）
async function findSubDataDir(handle) {
  try {
    for await (const [name, h] of handle.entries()) {
      if (h.kind === 'directory' && /^data$/i.test(name)) {
        return h
      }
    }
  } catch (_) {}
  return null
}
const cnLabel = computed(() => (cnOk.value ? '国服 ✓' : '国服'))
const jpLabel = computed(() => (jpOk.value ? '日服 ✓' : '日服'))

let connBatch = 0
let connTimer = null
let lastConnMsg = ''
function logConnState() {
  if (connBatch > 0) {
    return
  }
  clearTimeout(connTimer)
  connTimer = setTimeout(() => {
    const a = cnOk.value
    const b = jpOk.value
    const msg =
      a && b
        ? '国服、日服目录已连接'
        : a
          ? '国服目录已连接'
          : b
            ? '日服目录已连接'
            : ''
    if (!msg || msg === lastConnMsg) {
      return
    }
    lastConnMsg = msg
    log(msg, 'ok')
  }, 120)
}

const idbOpen = () =>
  new Promise((resolve, reject) => {
    const r = indexedDB.open(IDB_NAME, 1)
    r.onupgradeneeded = () => r.result.createObjectStore('handles')
    r.onsuccess = () => resolve(r.result)
    r.onerror = () => reject(r.error)
  })
const idbGet = async (key) => {
  const db = await idbOpen()
  return new Promise((resolve, reject) => {
    const req = db
      .transaction('handles', 'readonly')
      .objectStore('handles')
      .get(key)
    req.onsuccess = () => resolve(req.result || null)
    req.onerror = () => reject(req.error)
  })
}
const idbSet = async (key, val) => {
  const db = await idbOpen()
  return new Promise((resolve, reject) => {
    const req = db
      .transaction('handles', 'readwrite')
      .objectStore('handles')
      .put(val, key)
    req.onsuccess = () => resolve()
    req.onerror = () => reject(req.error)
  })
}

const scanProgress = (i, n) => {
  scanText.value = '读取 pak 索引 ' + i + '/' + n
}

async function connectCn(handle) {
  cnBusy.value = true
  connErr.value = ''
  try {
    let index = await scanModelPaks(handle, scanProgress, CN_PAK)
    let dir = handle
    if (countMdl(index) < 100) {
      const found = await autoFindModelDir(handle, CN_PAK)
      if (found) {
        dir = found.dir
        index = found.index
        log('已在子目录「' + found.dir.name + '」找到模型数据（' + found.n + ' 个）', 'ok')
      }
    }
    cnDir.value = dir
    cnIndex.value = index
    if (!index.size) {
      connErr.value = '国服：所选文件夹没有目标数据，请选 幻想大陆\\Data 文件夹'
      log(connErr.value, 'err')
    } else if (!countMdl(index)) {
      connErr.value = '国服：所选文件夹里没有模型数据，请选 幻想大陆\\Data 文件夹'
      log(connErr.value, 'err')
    } else {
      logConnState()
    }
  } catch (e) {
    connErr.value = '国服：读取失败（' + (e.message || '未知错误') + '）'
    log(connErr.value, 'err')
  } finally {
    scanText.value = ''
    cnBusy.value = false
  }
}

async function connectJp(handle) {
  jpBusy.value = true
  connErr.value = ''
  try {
    // 日服只按内置目录里的 pak + 偏移读模型，不依赖浏览器解析日服 pak 索引
    const cat = await loadJpCatalog()
    if (!cat) {
      connErr.value = '日服：内置目录加载失败，请刷新页面重试'
      log(connErr.value, 'err')
      return
    }
    let dir = handle
    let ok = await jpProbe(dir, cat)
    if (!ok) {
      const sub = await findSubDataDir(dir)
      if (sub && (await jpProbe(sub, cat))) {
        dir = sub
        ok = true
        log('你选的是日服游戏根目录，已自动切到 ' + sub.name, 'ok')
      }
    }
    if (!ok) {
      jpDir.value = null
      connErr.value = '日服：所选文件夹里没有日服模型 pak，请选 日服\\DATA 文件夹'
      log(connErr.value, 'err')
      return
    }
    jpDir.value = dir
    logConnState()
  } catch (e) {
    connErr.value = '日服：读取失败（' + (e.message || '未知错误') + '）'
    log(connErr.value, 'err')
  } finally {
    scanText.value = ''
    jpBusy.value = false
  }
}

// 用内置目录里前几个模型所属的 pak 名做探测，能打开说明目录选对了
async function jpProbe(dir, cat) {
  const stems = Object.keys(cat.m).slice(0, 3)
  for (const s of stems) {
    try {
      await dir.getFileHandle(cat.m[s][0])
      return true
    } catch (_) {}
  }
  return false
}

async function resume() {
  connBatch++
  const pend = []
  for (const k of ['cn', 'jp']) {
    let h = null
    try {
      h = await idbGet(k)
    } catch (_) {
      break
    }
    if (!h) {
      continue
    }
    try {
      const p = await h.queryPermission({
        mode: k === 'cn' ? 'readwrite' : 'read'
      })
      if (p === 'granted') {
        await (k === 'cn' ? connectCn(h) : connectJp(h))
      } else {
        pend.push([k, h])
      }
    } catch (_) {}
  }
  connBatch--
  logConnState()
  if (pend.length) {
    pendingDirs = pend
    reuseReady.value = true
    log('上次的目录还在，点「使用上次的文件夹」即可继续', 'warn')
  }
}

async function reuseDirs() {
  reuseReady.value = false
  connBatch++
  for (const [k, h] of pendingDirs) {
    const label = k === 'cn' ? '国服' : '日服'
    try {
      const p = await h.requestPermission({
        mode: k === 'cn' ? 'readwrite' : 'read'
      })
      if (p === 'granted') {
        await (k === 'cn' ? connectCn(h) : connectJp(h))
      } else {
        log(label + '：未授权，请点对应按钮重新选择文件夹', 'warn')
      }
    } catch (e) {
      log(
        label + '：恢复失败（' + (e.message || '') + '），请重新选择文件夹',
        'err'
      )
    }
  }
  connBatch--
  logConnState()
}

async function pickDir(kind) {
  if (typeof window.showDirectoryPicker !== 'function') {
    if (!window.isSecureContext) {
      ElMessage.warning({
        message:
          '浏览器安全限制：http 页面（' +
          location.origin +
          '）不允许读取本地文件夹。可把该地址加入 chrome://flags/#unsafely-treat-insecure-origin-as-secure 并重启浏览器，或给本站配置 HTTPS',
        duration: 10000,
        showClose: true
      })
      log(
        '当前地址 ' +
          location.origin +
          ' 不是安全上下文，Chrome 禁用了文件夹读取；请在 chrome://flags/#unsafely-treat-insecure-origin-as-secure 中填入该地址并重启 Chrome，或改用 https 访问',
        'err'
      )
    } else if (/chrome|edg\//i.test(navigator.userAgent)) {
      ElMessage.error(
        '当前浏览器版本不支持读取本地文件夹，请升级到最新版 Chrome 或 Edge'
      )
    } else {
      ElMessage.error('当前浏览器不支持读取本地文件夹，请使用 Chrome 或 Edge')
    }
    return
  }
  try {
    const h = await window.showDirectoryPicker({
      id: 'fez_swap_' + kind,
      mode: kind === 'cn' ? 'readwrite' : 'read'
    })
    if (kind === 'cn') {
      await connectCn(h)
    } else {
      await connectJp(h)
    }
    try {
      await idbSet(kind, h)
    } catch (_) {}
  } catch (e) {
    if (e && e.name === 'AbortError') {
      return
    }
    if (e && e.name === 'NotAllowedError') {
      log('未获得文件夹访问授权，请重试并在弹窗中点击「允许」', 'err')
      return
    }
    if (e && e.name === 'SecurityError') {
      log('当前页面环境禁止读取本地文件夹（可能被权限策略拦截）', 'err')
      return
    }
    log('选择目录失败：' + (e.message || ''), 'err')
  }
}

const UI_KEY = 'fez_swap_gear_ui_v1'
const readUi = () => {
  try {
    const v = JSON.parse(localStorage.getItem(UI_KEY) || '{}')
    return v && typeof v === 'object' ? v : {}
  } catch (_) {
    return {}
  }
}
const savedUi = readUi()
const pickSide = (key, defSex) => {
  const v = savedUi[key] || {}
  const slot = typeof v.slot === 'string' ? v.slot : 'all'
  const sex = typeof v.sex === 'string' ? v.sex : defSex
  return {
    slot:
      slot === 'all' || SLOT_OPTS.some((s) => s.value === slot) ? slot : 'all',
    sex: ['all', 'w', 'm'].indexOf(sex) >= 0 ? sex : defSex
  }
}

const newSide = (sex) =>
  reactive({
    keyword: '',
    slot: 'all',
    sex,
    items: [],
    page: 0,
    total: 0,
    more: true,
    loading: false
  })
const leftInit = pickSide('left', 'all')
const rightInit = pickSide('right', 'all')
const left = newSide(leftInit.sex)
left.slot = leftInit.slot
const right = newSide(rightInit.sex)
right.slot = rightInit.slot
const leftSel = ref(null)
const rightSel = ref(null)
const listL = ref(null)
const listR = ref(null)
const keywordTimers = { L: null, R: null }

// 部位 / 性别双列下拉：两列各自独立选择、独立滚动，选中后收起面板
const filterPop = reactive({ L: false, R: false })
const pickSlot = (side, v) => {
  const st = side === 'L' ? left : right
  st.slot = v
  filterPop[side] = false
  resetList(side)
}
const pickSex = (side, v) => {
  const st = side === 'L' ? left : right
  st.sex = v
  filterPop[side] = false
  resetList(side)
}
const filterText = (st) => {
  const hasSlot = st.slot !== 'all'
  const hasSex = st.sex !== 'all'
  if (!hasSlot && !hasSex) {
    return '全部'
  }
  const parts = []
  if (hasSlot) {
    parts.push(slotLabel(st.slot))
  }
  if (hasSex) {
    parts.push(st.sex === 'm' ? '男' : '女')
  }
  return parts.join('-')
}

async function loadList(side, reset) {
  const st = side === 'L' ? left : right
  if (st.loading) {
    return
  }
  if (!reset && !st.more) {
    return
  }
  st.loading = true
  const page = reset ? 1 : st.page + 1
  try {
    const url = side === 'L' ? '/equip_preview/list' : '/equip_preview_jp/list'
    const d = await apiGet(url, {
      page,
      page_size: PAGE_SIZE,
      keyword: st.keyword,
      slot: st.slot === 'all' ? '' : st.slot,
      sex: st.sex === 'all' ? '' : st.sex
    })
    const items = d.items || []
    st.items = reset ? items : st.items.concat(items)
    st.page = page
    st.total = d.total || 0
    st.more =
      d.has_more === undefined ? items.length >= PAGE_SIZE : !!d.has_more
  } catch (e) {
    st.more = false
    log('读取装备列表失败：' + (e.message || ''), 'err')
  } finally {
    st.loading = false
  }
}

function resetList(side) {
  if (side === 'L') {
    leftSel.value = null
  } else {
    rightSel.value = null
  }
  loadList(side, true)
}

function onKeyword(side) {
  clearTimeout(keywordTimers[side])
  keywordTimers[side] = setTimeout(() => resetList(side), 200)
}

function onScroll(side) {
  const el = (side === 'L' ? listL : listR).value
  if (!el) {
    return
  }
  if (el.scrollTop + el.clientHeight < el.scrollHeight - 80) {
    return
  }
  loadList(side, false)
}

function selectItem(side, it) {
  if (side === 'L') {
    leftSel.value = leftSel.value && leftSel.value.id === it.id ? null : it
  } else {
    rightSel.value = rightSel.value && rightSel.value.id === it.id ? null : it
  }
}

function resetUI() {
  left.keyword = ''
  left.slot = 'all'
  left.sex = 'all'
  right.keyword = ''
  right.slot = 'all'
  right.sex = 'all'
  leftSel.value = null
  rightSel.value = null
  resetList('L')
  resetList('R')
  log('已恢复默认：搜索、筛选条件都已重置', 'ok')
}

const MODEL_KEY = CryptoJS.enc.Utf8.parse('fez-equip-model-2026-key-32bytes')
const modelCache = new Map()
function decryptModel(v) {
  if (!v) {
    return ''
  }
  if (modelCache.has(v)) {
    return modelCache.get(v)
  }
  let out = ''
  try {
    const bin = CryptoJS.enc.Base64.parse(v)
    const iv = CryptoJS.lib.WordArray.create(bin.words.slice(0, 4), 16)
    const cipher = CryptoJS.lib.WordArray.create(
      bin.words.slice(4),
      Math.max(0, bin.sigBytes - 16)
    )
    const plain = CryptoJS.AES.decrypt({ ciphertext: cipher }, MODEL_KEY, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    })
    out = plain.toString(CryptoJS.enc.Utf8)
  } catch (_) {
    out = ''
  }
  modelCache.set(v, out)
  return out
}

const stemFromPath = (p) => (p ? baseOf(p) : '')

function pickStem(it, sex, index) {
  if (!it) {
    return { stem: '', sex: '' }
  }
  const m = stemFromPath(decryptModel(it.m))
  const w = stemFromPath(decryptModel(it.w))
  const ok = (s) => !!s && (!index || index.has(s))
  const order = sex === 'm' ? [m, w] : [w, m]
  for (const s of order) {
    if (ok(s)) {
      return { stem: s, sex: s === m ? 'm' : 'w' }
    }
  }
  return { stem: '', sex: '' }
}

const iconOf = (it, sex) => {
  if (!it) {
    return ''
  }
  return sex === 'm'
    ? it.icon_m || it.icon_w || ''
    : it.icon_w || it.icon_m || ''
}

const icoStyle = (it, sex) => {
  const u = iconOf(it, sex)
  return u ? { backgroundImage: 'url("' + u + '")' } : null
}

const slotLabel = (v) => SLOTS[v] || ''

const plans = ref([])
const entries = ref([])
const entryKeyword = ref('')
const planFilter = ref(
  typeof savedUi.plan === 'number' && savedUi.plan > 0 ? savedUi.plan : 0
)
const checked = ref(new Set())
let entryTimer = null

// 下拉框（部位 / 性别 / 当前方案）本地持久化
const saveUi = () => {
  try {
    localStorage.setItem(
      UI_KEY,
      JSON.stringify({
        left: { slot: left.slot, sex: left.sex },
        right: { slot: right.slot, sex: right.sex },
        plan: planFilter.value,
        addPlan: Number(savedUi.addPlan) || 0
      })
    )
  } catch (_) {}
}
watch(
  () => [left.slot, left.sex, right.slot, right.sex, planFilter.value],
  saveUi
)

const planOptions = computed(() => {
  const def = plans.value.filter((p) => p.is_default)
  return def.concat(plans.value.filter((p) => !p.is_default))
})
const planLabel = (p) =>
  p.name + ' ' + (p.entry_count || 0) + '条' + (p.is_default ? ' · 默认' : '')
const allCount = computed(() =>
  plans.value.reduce((a, p) => a + (p.entry_count || 0), 0)
)
const showPlanTag = computed(
  () => planFilter.value === 0 || !!entryKeyword.value.trim()
)
const allChecked = computed(
  () =>
    entries.value.length > 0 &&
    entries.value.every((e) => checked.value.has(e.entry_id))
)
const someChecked = computed(
  () =>
    !allChecked.value &&
    entries.value.some((e) => checked.value.has(e.entry_id))
)
const checkedRestorable = computed(() =>
  entries.value.some((e) => checked.value.has(e.entry_id) && e.state === 1)
)
const canAdd = computed(
  () => cnOk.value && !!leftSel.value && !!rightSel.value && !busy.value
)
const canApply = computed(
  () =>
    cnOk.value &&
    !busy.value &&
    (checked.value.size > 0 || (!!leftSel.value && !!rightSel.value))
)
const stateCls = (s) => (s === 2 ? 'restored' : s === 1 ? '' : 'pending')

function toggleOne(id, on) {
  const s = new Set(checked.value)
  if (on) {
    s.add(id)
  } else {
    s.delete(id)
  }
  checked.value = s
}

function toggleAll(on) {
  checked.value = on ? new Set(entries.value.map((e) => e.entry_id)) : new Set()
}

function onEntryKeyword() {
  clearTimeout(entryTimer)
  entryTimer = setTimeout(() => loadEntries(), 200)
}

async function loadPlans() {
  try {
    const d = await apiGet('/swap_gear/plan_list')
    plans.value = d.items || []
    if (
      planFilter.value > 0 &&
      !plans.value.some((p) => p.plan_id === planFilter.value)
    ) {
      planFilter.value = 0
    }
  } catch (e) {
    log('读取方案失败：' + (e.message || ''), 'err')
  }
}

async function loadEntries() {
  try {
    const d = await apiGet('/swap_gear/entry_list', {
      plan_id: entryKeyword.value.trim() ? 0 : planFilter.value,
      keyword: entryKeyword.value
    })
    const list = d.items || []
    entries.value = list
    const ids = new Set(list.map((e) => e.entry_id))
    const kept = new Set()
    checked.value.forEach((id) => {
      if (ids.has(id)) {
        kept.add(id)
      }
    })
    checked.value = kept
  } catch (e) {
    log('读取条目失败：' + (e.message || ''), 'err')
  }
}

const progText = ref('')
const progSecs = ref(0)
let progT0 = 0
let progTimer = null
function progBegin() {
  progT0 = Date.now()
  progSecs.value = 0
  progText.value = ''
  clearInterval(progTimer)
  progTimer = setInterval(() => {
    progSecs.value = Math.round((Date.now() - progT0) / 1000)
  }, 200)
}
const progSet = (t) => {
  progText.value = t
}
function progEnd() {
  clearInterval(progTimer)
  progTimer = null
  progText.value = ''
  return Math.round((Date.now() - progT0) / 1000)
}

// 日服内置目录：stem => [pak, off, size]，直接从 pak 里按偏移取字节。
// 日服 pak 索引在浏览器里解析不出来（都是 dat_*.pak），所以必须用这份目录
let jpCatalogPromise = null
function loadJpCatalog() {
  if (!jpCatalogPromise) {
    jpCatalogPromise = new Promise((resolve) => {
      const parse = async () => {
        const b64 = String(window.__SWAPGEAR_JP_CATALOG__ || '').trim()
        if (!b64) {
          resolve(null)
          return
        }
        try {
          const json = await gunzipB64(b64)
          const obj = JSON.parse(new TextDecoder().decode(json))
          const cat = { m: obj.m || {}, t: obj.t || {} }
          jpCat.value = cat
          resolve(cat)
        } catch (_) {
          resolve(null)
        }
      }
      if (window.__SWAPGEAR_JP_CATALOG__) {
        parse()
        return
      }
      const s = document.createElement('script')
      s.src = '/swapgear-jp-catalog.js'
      s.onload = parse
      s.onerror = () => resolve(null)
      document.head.appendChild(s)
    })
  }
  return jpCatalogPromise
}

async function readJpPak(pak, off, size) {
  const h = await pakHandleOf(jpDir.value, pak)
  if (!h) {
    return null
  }
  const f = await h.getFile()
  return new Uint8Array(await f.slice(off, off + size).arrayBuffer())
}

async function jpMdl(stem) {
  const cat = await loadJpCatalog()
  const c = cat && cat.m[stem]
  if (!c) {
    return null
  }
  const b = await readJpPak(c[0], c[1], c[2])
  if (!b) {
    return null
  }
  if (PAK.latin1Decode(b, 0, 8) === 'FE00EN00') {
    throw new Error('这个模型在加密 pak 里（' + c[0] + '），读不了')
  }
  if (PAK.latin1Decode(b, 0, 4) !== 'HED0') {
    throw new Error('模型格式不对：' + PAK.latin1Decode(b, 0, 4))
  }
  return b
}

function jpTexCands(stem) {
  const out = []
  const add = (s) => {
    if (s && out.indexOf(s) < 0) {
      out.push(s)
    }
  }
  const seeds = [stem]
  if (stem.slice(0, 2) === 'm_' || stem.slice(0, 2) === 'w_') {
    const rest = stem.slice(2)
    seeds.push(rest, (stem.charAt(0) === 'm' ? 'w_' : 'm_') + rest)
  }
  let t = stem
  for (let n = 0; n < 3; n++) {
    const mt = t.match(/^(.*?)(_[a-z]{1,3}|_\d{1,3})$/)
    if (!mt) {
      break
    }
    t = mt[1]
    seeds.push(t)
    if (t.slice(0, 2) === 'm_' || t.slice(0, 2) === 'w_') {
      seeds.push(t.slice(2))
    }
  }
  for (let si = 0; si < seeds.length; si++) {
    const v = seeds[si]
    const bases = [v]
    const k = kindOf(v)
    if (k) {
      const i2 = v.indexOf('_' + k)
      if (i2 > 0) {
        bases.push(v.slice(0, i2 + k.length + 1))
      }
    }
    for (let bi = 0; bi < bases.length; bi++) {
      const b = bases[bi]
      add(b)
      add(b.replace('_w_', '_x_'))
      add(b.replace('_m_', '_x_'))
      add(b.replace('_w_', '_m_'))
      add(b.replace('_m_', '_w_'))
    }
  }
  const base = out.slice()
  for (let q = 0; q < base.length; q++) {
    add(base[q] + 'a')
    add(base[q] + 'b')
    add(base[q] + 'c')
    add(base[q] + 'd')
    add(base[q] + 'e')
    add(base[q] + 'f')
    add(base[q] + '_a')
  }
  return out
}

async function jpDds(stem) {
  const cands = jpTexCands(stem)
  let cat = null
  for (const c of cands) {
    if (cat === null) {
      cat = (await loadJpCatalog()) || { m: {}, t: {} }
    }
    const t = cat.t[c]
    if (!t) {
      continue
    }
    const b = await readJpPak(t[0], t[1], t[2])
    if (!b || PAK.latin1Decode(b, 0, 4) !== 'DDS ') {
      continue
    }
    return b
  }
  return null
}

async function applyToPak(item, srcMdl, srcTex) {
  const handle = await pakHandleOf(cnDir.value, item.pak)
  if (!handle) {
    throw new Error('找不到对应的 pak 文件（可能换过目录）')
  }
  const whole = await readWholePak(handle)
  const parsed = PAK.parseIndex(whole)
  let oMdl = null
  let oTex = null
  let n = 0
  const parts = parsed.ents.map((e) => {
    const st = baseOf(e.name)
    const ex = extOf(e.name)
    const raw = whole.subarray(e.off, e.off + e.size)
    if (st !== item.dst_stem) {
      return { name: e.name, bytes: raw }
    }
    if (ex === 'mdl') {
      // 用 slice 复制出独立副本：subarray 是视图，会让整个 pak 无法被回收
      oMdl = whole.slice(e.off, e.off + e.size)
      n++
      return { name: e.name, bytes: srcMdl }
    }
    if (ex === 'tex') {
      oTex = whole.slice(e.off, e.off + e.size)
      if (srcTex) {
        n++
        return { name: e.name, bytes: srcTex }
      }
    }
    return { name: e.name, bytes: raw }
  })
  if (!oMdl) {
    throw new Error('国服客户端里找不到这件装备的模型')
  }
  if (!n) {
    throw new Error('pak 里没有这件装备的模型')
  }
  await writeFile(handle, PAK.buildPak(parts, whole.length))
  return { oMdl, oTex }
}

async function applyOne(item) {
  const mdl = await jpMdl(item.src_stem)
  if (!mdl) {
    throw new Error(
      '日服内置目录里没有模型 ' + item.src_stem + '，请重新加入这条换装'
    )
  }
  let tex = null
  const dds = await jpDds(item.src_stem)
  if (dds) {
    tex = TEXW.wrap(dds, item.dst_stem + '.dds')
  } else {
    log('日服没有对应贴图，只替换模型（颜色会沿用国服）', 'warn')
  }
  const { oMdl, oTex } = await applyToPak(item, mdl, tex)
  if (!item.entry_id) {
    return
  }
  const payload = { entry_id: item.entry_id, state: 1 }
  if (!item.has_orig) {
    await origCacheSet(item.entry_id, { mdl: oMdl, tex: oTex })
    payload.orig_mdl = await gzipB64(oMdl)
    if (oTex) {
      payload.orig_tex = await gzipB64(oTex)
    }
  }
  await apiPost('/swap_gear/entry_update', payload)
  item.has_orig = true
  item.state = 1
}

async function origOf(item) {
  const hit = await origCacheGet(item.entry_id)
  if (hit) {
    return hit
  }
  const d = await apiGet('/swap_gear/entry_orig', { entry_id: item.entry_id })
  const out = { mdl: null, tex: null }
  if (d.orig_mdl) {
    out.mdl = await gunzipB64(d.orig_mdl)
  }
  if (d.orig_tex) {
    out.tex = await gunzipB64(d.orig_tex)
  }
  await origCacheSet(item.entry_id, out)
  return out
}

async function revertPak(pak, list) {
  const handle = await pakHandleOf(cnDir.value, pak)
  if (!handle) {
    throw new Error('找不到对应的 pak 文件（可能换过目录）')
  }
  const whole = await readWholePak(handle)
  const parsed = PAK.parseIndex(whole)
  const stems = new Set(parsed.ents.map((e) => baseOf(e.name)))
  const map = new Map()
  for (const item of list) {
    const o = await origOf(item)
    if (o && o.mdl && stems.has(item.dst_stem)) {
      map.set(item.dst_stem, o)
    }
  }
  if (!map.size) {
    throw new Error('pak 里找不到这些条目的模型')
  }
  const parts = parsed.ents.map((e) => {
    const st = baseOf(e.name)
    const ex = extOf(e.name)
    const raw = whole.subarray(e.off, e.off + e.size)
    const o = map.get(st)
    if (!o) {
      return { name: e.name, bytes: raw }
    }
    if (ex === 'mdl') {
      return { name: e.name, bytes: o.mdl }
    }
    if (ex === 'tex' && o.tex) {
      return { name: e.name, bytes: o.tex }
    }
    return { name: e.name, bytes: raw }
  })
  await writeFile(handle, PAK.buildPak(parts, whole.length))
  return map
}

async function markRestored(list) {
  for (const item of list) {
    if (!item.entry_id) {
      continue
    }
    await apiPost('/swap_gear/entry_update', {
      entry_id: item.entry_id,
      state: 2
    })
    item.state = 2
  }
}

async function runApply(raw) {
  if (busy.value) {
    return
  }
  if (!cnOk.value) {
    log('先连接国服 Data', 'err')
    return
  }
  if (!jpOk.value) {
    log('先连接日服 DATA', 'err')
    return
  }
  busy.value = true
  const sorted = raw.slice().sort((a, b) => b.entry_id - a.entry_id)
  const win = new Map()
  const list = []
  const skip = []
  sorted.forEach((e) => {
    const k = e.pak + '|' + e.dst_stem
    if (win.has(k)) {
      skip.push([e, win.get(k)])
      return
    }
    win.set(k, e)
    list.push(e)
  })
  log(
    '开始替换 ' +
      list.length +
      ' 条…' +
      (skip.length ? '（另有 ' + skip.length + ' 条冲突被跳过）' : '')
  )
  progBegin()
  let ok = 0
  let fail = 0
  try {
    for (let i = 0; i < list.length; i++) {
      const item = list[i]
      progSet('正在替换（' + (i + 1) + '/' + list.length + '）')
      try {
        await applyOne(item)
        ok++
        log('✔ ' + item.cn_name + ' → ' + item.jp_name, 'ok')
      } catch (e) {
        fail++
        log('✘ ' + item.cn_name + '：' + (e.message || '替换失败'), 'err')
      }
    }
  } finally {
    const secs = progEnd()
    log(
      '换装成功：完成 ' +
        ok +
        ' 条' +
        (fail ? '，失败 ' + fail + ' 条' : '') +
        (skip.length ? '，跳过冲突 ' + skip.length + ' 条' : '') +
        '（用时 ' +
        secs +
        ' 秒）',
      fail ? 'warn' : 'ok'
    )
    skip.forEach(([a, b]) =>
      log(
        '跳过冲突条目：' +
          a.cn_name +
          ' → ' +
          a.jp_name +
          '（同一装备以更新的条目「' +
          b.jp_name +
          '」为准）',
        'warn'
      )
    )
    if (ok) {
      log('>>> 完全重启客户端后生效！ <<<', 'ok')
    }
    busy.value = false
    // 替换结束自动取消勾选
    checked.value = new Set()
    await loadPlans()
    await loadEntries()
  }
}

async function applyPair() {
  const cn = pickStem(leftSel.value, left.sex, cnIndex.value)
  const jp = pickStem(rightSel.value, right.sex, jpStemIndex)
  if (!cn.stem) {
    log('国服客户端里找不到这件装备的模型', 'err')
    return
  }
  if (!jp.stem) {
    log(jpCat.value ? '日服没有对应的模型' : '请先点「② 日服 DATA」选择日服 DATA 文件夹', 'err')
    return
  }
  if (kindOf(cn.stem) !== kindOf(jp.stem)) {
    log('部位不一致', 'err')
    return
  }
  const rec = cnIndex.value.get(cn.stem)
  if (!rec || !rec.mdl) {
    log('国服客户端里找不到这件装备的模型', 'err')
    return
  }
  if (cn.sex !== jp.sex) {
    log('提醒：替换不同性别的装备可能会造成模型异常显示', 'warn')
  }
  const item = {
    entry_id: 0,
    pak: rec.mdl.pak,
    dst_stem: cn.stem,
    cn_name: leftSel.value.name,
    src_stem: jp.stem,
    jp_name: rightSel.value.name || rightSel.value.ja,
    state: 0,
    has_orig: false
  }
  busy.value = true
  try {
    const d = await apiPost('/swap_gear/entry_add', {
      plan_id: planFilter.value > 0 ? planFilter.value : 0,
      cn_equip_id: leftSel.value.id,
      cn_name: leftSel.value.name,
      slot: leftSel.value.slot,
      pak: rec.mdl.pak,
      dst_stem: cn.stem,
      jp_equip_id: rightSel.value.id,
      jp_name: rightSel.value.name || rightSel.value.ja,
      ja_name: rightSel.value.ja || '',
      src_stem: jp.stem,
      sex: jp.sex
    })
    item.entry_id = d.entry ? d.entry.entry_id : 0
    // 先写入方案再替换：立即刷新，让条目马上出现在当前方案列表里
    await loadPlans()
    await loadEntries()
    log('已加入方案「' + (d.entry ? d.entry.plan_name : '默认方案') + '」', 'ok')
  } catch (e) {
    busy.value = false
    log('加入方案失败，已中止替换：' + (e.message || ''), 'err')
    return
  }
  log('开始：把「' + item.cn_name + '」换成「' + item.jp_name + '」')
  log(
    '注意：装备特效只会跟随被替换的装备（左栏），右栏外观自带特效不会生效',
    'warn'
  )
  progBegin()
  progSet('正在替换（1/1）')
  try {
    await applyOne(item)
    const secs = progEnd()
    log('换装成功：完成 1 条（用时 ' + secs + ' 秒）', 'ok')
    log('>>> 完全重启客户端后生效！ <<<', 'ok')
  } catch (e) {
    progEnd()
    log('出错：' + (e.message || ''), 'err')
  } finally {
    busy.value = false
    await loadPlans()
    await loadEntries()
  }
}

async function onApply() {
  if (busy.value) {
    return
  }
  const picked = entries.value.filter((e) => checked.value.has(e.entry_id))
  if (picked.length) {
    await runApply(picked)
    return
  }
  if (!leftSel.value || !rightSel.value) {
    log('先勾选要替换的条目，或左右各选一件装备', 'warn')
    return
  }
  await applyPair()
}

async function runRestore(list) {
  if (!list.length) {
    return
  }
  if (busy.value) {
    return
  }
  if (!cnOk.value) {
    log('先连接国服 Data', 'err')
    return
  }
  if (list.length > 1) {
    try {
      await ElMessageBox.confirm(
        '确定把选中的 ' +
          list.length +
          ' 条装备换回原样吗？会写回客户端 pak，完成后需要完全重启客户端。',
        '批量恢复',
        {
          type: 'warning',
          confirmButtonText: '恢复',
          cancelButtonText: '取消'
        }
      )
    } catch (_) {
      return
    }
  }
  const byPak = new Map()
  list.forEach((e) => {
    const arr = byPak.get(e.pak) || []
    arr.push(e)
    byPak.set(e.pak, arr)
  })
  const paks = [...byPak.keys()]
  busy.value = true
  progBegin()
  let ok = 0
  let fail = 0
  let done = 0
  try {
    for (let i = 0; i < paks.length; i++) {
      const group = byPak.get(paks[i])
      progSet(
        '正在恢复（' +
          Math.min(done + 1, list.length) +
          '/' +
          list.length +
          '）'
      )
      try {
        const map = await revertPak(paks[i], group)
        const hit = group.filter((e) => map.has(e.dst_stem))
        await markRestored(hit)
        ok += hit.length
      } catch (e) {
        fail += group.length
        log('✘ ' + (e.message || '恢复失败'), 'err')
      }
      done += group.length
    }
  } finally {
    const secs = progEnd()
    log(
      '恢复完成：成功 ' +
        ok +
        ' 条' +
        (fail ? '，失败 ' + fail + ' 条' : '') +
        '（用时 ' +
        secs +
        ' 秒）',
      fail ? 'warn' : 'ok'
    )
    if (ok) {
      log('>>> 完全重启客户端后生效！ <<<', 'ok')
    }
    busy.value = false
    await loadPlans()
    await loadEntries()
  }
}

const restoreOne = async (item) => {
  await runRestore([item])
}

const restoreChecked = async () => {
  const list = entries.value.filter(
    (e) => checked.value.has(e.entry_id) && e.state === 1
  )
  if (!list.length) {
    log('勾选的条目里没有需要恢复的', 'warn')
    return
  }
  await runRestore(list)
}

const restoreAllEntries = async () => {
  if (!cnOk.value) {
    log('先连接国服 Data', 'err')
    return
  }
  let all = []
  try {
    const d = await apiGet('/swap_gear/entry_list', { plan_id: 0, keyword: '' })
    all = d.items || []
  } catch (e) {
    log('读取条目失败：' + (e.message || ''), 'err')
    return
  }
  const targets = all.filter((e) => e.state !== 2 && e.has_orig)
  if (!targets.length) {
    log('没有可恢复的条目', 'warn')
    return
  }
  await runRestore(targets)
}

async function deleteEntry(item) {
  if (item.state === 2) {
    try {
      await ElMessageBox.confirm(
        '删除后无法恢复，确定删除这条记录吗？',
        '删除条目',
        {
          type: 'warning',
          confirmButtonText: '删除',
          cancelButtonText: '取消'
        }
      )
    } catch (_) {
      return
    }
  }
  try {
    await apiPost('/swap_gear/entry_delete', { entry_id: item.entry_id })
    log('已删除条目：' + item.cn_name + ' → ' + item.jp_name, 'ok')
    await loadPlans()
    await loadEntries()
  } catch (e) {
    log('删除失败：' + (e.message || ''), 'err')
  }
}

const addDlg = reactive({ open: false, planId: 0, saving: false })
const newDlg = reactive({ open: false, name: '', saving: false })
const editDlg = reactive({ open: false, list: [], saving: false })
const copyDlg = reactive({ open: false, planId: 0, saving: false })
const newNameInput = ref(null)
const editInputs = []
const setEditInput = (el, idx) => {
  editInputs[idx] = el
}
const focusNewName = () => {
  if (newNameInput.value) {
    newNameInput.value.focus()
  }
}
const focusEditName = () => {
  const el = editInputs[0]
  if (!el) {
    return
  }
  el.focus()
  if (typeof el.select === 'function') {
    el.select()
  }
}

function openAddDlg() {
  if (!leftSel.value) {
    log('先在左栏选一件要替换的国服装备', 'warn')
    return
  }
  if (!rightSel.value) {
    log('再在右栏选一件日服外观', 'warn')
    return
  }
  // 优先沿用上次选择的方案，方案已被删时回退到默认方案
  const remembered = plans.value.find(
    (p) => p.plan_id === Number(savedUi.addPlan)
  )
  const def = plans.value.find((p) => p.is_default)
  addDlg.planId = remembered
    ? remembered.plan_id
    : def
      ? def.plan_id
      : plans.value.length
        ? plans.value[0].plan_id
        : 0
  addDlg.saving = false
  addDlg.open = true
}

async function confirmAddEntry() {
  if (addDlg.saving) {
    return
  }
  const cn = pickStem(leftSel.value, left.sex, cnIndex.value)
  const jp = pickStem(rightSel.value, right.sex, jpStemIndex)
  if (!cn.stem) {
    log('国服客户端里找不到这件装备的模型', 'err')
    return
  }
  if (!jp.stem) {
    log(jpCat.value ? '日服没有对应的模型' : '请先点「② 日服 DATA」选择日服 DATA 文件夹', 'err')
    return
  }
  if (kindOf(cn.stem) !== kindOf(jp.stem)) {
    ElMessage.error('部位不一致，不能加入')
    return
  }
  const rec = cnIndex.value.get(cn.stem)
  if (!rec || !rec.mdl) {
    ElMessage.error('国服客户端里找不到这件装备的模型')
    return
  }
  addDlg.saving = true
  try {
    const d = await apiPost('/swap_gear/entry_add', {
      plan_id: addDlg.planId,
      cn_equip_id: leftSel.value.id,
      cn_name: leftSel.value.name,
      slot: leftSel.value.slot,
      pak: rec.mdl.pak,
      dst_stem: cn.stem,
      jp_equip_id: rightSel.value.id,
      jp_name: rightSel.value.name || rightSel.value.ja,
      ja_name: rightSel.value.ja || '',
      src_stem: jp.stem,
      sex: jp.sex
    })
    addDlg.open = false
    // 记住本次选择的方案，下次打开弹窗默认选中
    savedUi.addPlan = addDlg.planId
    saveUi()
    const planName = d.entry ? d.entry.plan_name : ''
    log(
      '已加入方案「' +
        planName +
        '」：' +
        leftSel.value.name +
        ' → ' +
        (rightSel.value.name || rightSel.value.ja) +
        '（未执行，勾选后点右上角「执行替换」）',
      'ok'
    )
    await loadPlans()
    await loadEntries()
  } catch (e) {
    log('加入方案失败：' + (e.message || ''), 'err')
  } finally {
    addDlg.saving = false
  }
}

async function deleteChecked() {
  const ids = Array.from(checked.value)
  if (!ids.length) {
    log('先勾选要删除的条目', 'warn')
    return
  }
  // 已替换的条目需要先恢复才能删除
  const replacedCount = entries.value.filter(
    (e) => checked.value.has(e.entry_id) && e.state === 1
  ).length
  if (replacedCount > 0) {
    const tip = '选中的条目中含有“已替换”，需先恢复了才可删除'
    log(tip, 'warn')
    ElMessage.warning(tip)
    return
  }
  try {
    await ElMessageBox.confirm(
      '将删除选中的 ' + ids.length + ' 条记录，删除后无法恢复，确定删除吗？',
      '批量删除',
      {
        type: 'warning',
        confirmButtonText: '删除',
        cancelButtonText: '取消'
      }
    )
  } catch (_) {
    return
  }
  const names = entries.value
    .filter((e) => checked.value.has(e.entry_id))
    .map((e) => e.cn_name)
  try {
    const d = await apiPost('/swap_gear/entry_delete_batch', { entry_ids: ids })
    checked.value = new Set()
    let msg = '已删除 ' + (d.deleted || 0) + ' 条'
    if (names.length) {
      msg += '：' + names.slice(0, 10).join('、') + (names.length > 10 ? ' 等' : '')
    }
    log(msg, 'ok')
    await loadPlans()
    await loadEntries()
  } catch (e) {
    log('批量删除失败：' + (e.message || ''), 'err')
  }
}

function openCopyDlg() {
  if (!checked.value.size) {
    log('先勾选要复制的条目', 'warn')
    return
  }
  const cur = Number(planFilter.value) || 0
  const def = plans.value.find((p) => p.is_default)
  copyDlg.planId = cur || (def ? def.plan_id : plans.value[0] ? plans.value[0].plan_id : 0)
  copyDlg.saving = false
  copyDlg.open = true
}

async function submitCopy() {
  if (copyDlg.saving || !copyDlg.planId) {
    return
  }
  copyDlg.saving = true
  try {
    const d = await apiPost('/swap_gear/entry_copy', {
      plan_id: copyDlg.planId,
      entry_ids: Array.from(checked.value)
    })
    copyDlg.open = false
    checked.value = new Set()
    const names = d.skipped_names || []
    let msg = '已复制 ' + (d.copied || 0) + ' 条到方案「' + (d.plan_name || '') + '」'
    if (d.skipped) {
      msg +=
        '，跳过 ' +
        d.skipped +
        ' 条已存在的：' +
        names.slice(0, 10).join('、') +
        (names.length > 10 ? ' 等' : '')
    }
    log(msg, d.skipped ? 'warn' : 'ok')
    await loadPlans()
    await loadEntries()
  } catch (e) {
    log('复制失败：' + (e.message || ''), 'err')
  } finally {
    copyDlg.saving = false
  }
}

function openNewPlan() {
  newDlg.name = ''
  newDlg.saving = false
  newDlg.open = true
}

async function submitNewPlan() {
  const name = newDlg.name.trim()
  if (!name) {
    ElMessage.warning('请填写方案名')
    return
  }
  newDlg.saving = true
  try {
    const d = await apiPost('/swap_gear/plan_save', {
      plan_id: 0,
      name,
      is_default: 0
    })
    newDlg.open = false
    log('已新增方案「' + name + '」', 'ok')
    await loadPlans()
    planFilter.value = d.plan_id || 0
    await loadEntries()
  } catch (e) {
    log('新增方案失败：' + (e.message || ''), 'err')
  } finally {
    newDlg.saving = false
  }
}

function openEditPlans() {
  const list = plans.value.map((p) => ({
    plan_id: p.plan_id,
    name: p.name,
    is_default: !!p.is_default,
    entry_count: p.entry_count || 0
  }))
  // 当前选中的方案排到第一位，方便直接改名
  const cur = list.findIndex((p) => p.plan_id === planFilter.value)
  if (cur > 0) {
    list.unshift(list.splice(cur, 1)[0])
  }
  editDlg.list = list
  editDlg.saving = false
  editDlg.open = true
}

function setEditDefault(planId) {
  editDlg.list.forEach((p) => {
    p.is_default = p.plan_id === planId
  })
}

async function saveEditPlans() {
  if (editDlg.saving) {
    return
  }
  editDlg.saving = true
  try {
    for (const p of editDlg.list) {
      const old = plans.value.find((x) => x.plan_id === p.plan_id)
      const name = (p.name || '').trim() || (old ? old.name : '未命名方案')
      const oldDef = old ? !!old.is_default : false
      if (name !== (old ? old.name : '') || (p.is_default && !oldDef)) {
        await apiPost('/swap_gear/plan_save', {
          plan_id: p.plan_id,
          name,
          is_default: p.is_default ? 1 : 0
        })
      }
    }
    editDlg.open = false
    log('方案已保存', 'ok')
    await loadPlans()
    await loadEntries()
  } catch (e) {
    log('保存方案失败：' + (e.message || ''), 'err')
  } finally {
    editDlg.saving = false
  }
}

async function deletePlanFromEdit(p) {
  try {
    await ElMessageBox.confirm(
      '删除方案会先恢复该方案下的所有条目，确定删除「' + p.name + '」吗？',
      '删除方案',
      {
        type: 'warning',
        confirmButtonText: '删除',
        cancelButtonText: '取消'
      }
    )
  } catch (_) {
    return
  }
  try {
    const d = await apiGet('/swap_gear/entry_list', {
      plan_id: p.plan_id,
      keyword: ''
    })
    const targets = (d.items || []).filter((e) => e.state === 1 && e.has_orig)
    if (targets.length) {
      if (!cnOk.value) {
        ElMessage.error('先连接国服 Data 才能恢复该方案下的条目')
        return
      }
      const byPak = new Map()
      targets.forEach((e) => {
        const arr = byPak.get(e.pak) || []
        arr.push(e)
        byPak.set(e.pak, arr)
      })
      for (const [pak, group] of byPak) {
        const map = await revertPak(pak, group)
        const hit = group.filter((e) => map.has(e.dst_stem))
        await markRestored(hit)
        log('已恢复 ' + hit.length + ' 条', 'ok')
      }
    }
    await apiPost('/swap_gear/plan_delete', { plan_id: p.plan_id })
    log('已删除方案「' + p.name + '」', 'ok')
    editDlg.list = editDlg.list.filter((x) => x.plan_id !== p.plan_id)
    if (planFilter.value === p.plan_id) {
      planFilter.value = 0
    }
    await loadPlans()
    await loadEntries()
  } catch (e) {
    log('删除方案失败：' + (e.message || ''), 'err')
  }
}

const iconLink = () =>
  document.querySelector('link[rel="icon"]') ||
  document.querySelector('link[rel="shortcut icon"]')

let prevTitle = ''
let prevIcon = ''
function brandPage() {
  prevTitle = document.title
  document.title = '魔方空间'
  const link = iconLink()
  if (link) {
    prevIcon = link.getAttribute('href') || ''
    link.setAttribute('href', LOGO)
  }
}

function unbrandPage() {
  if (prevTitle) {
    document.title = prevTitle
  }
  const link = iconLink()
  if (link && prevIcon) {
    link.setAttribute('href', prevIcon)
  }
}

// 权限校验已由入口 Gate 完成，进入本页即可加载数据
onMounted(async () => {
  brandPage()
  loadList('L', true)
  loadList('R', true)
  await loadPlans()
  await loadEntries()
  resume()
})

onBeforeUnmount(() => {
  unbrandPage()
  clearTimeout(connTimer)
  clearTimeout(entryTimer)
  clearTimeout(keywordTimers.L)
  clearTimeout(keywordTimers.R)
  clearInterval(progTimer)
})
</script>

<style lang="scss">
.swap_gear_page {
  --bg: #f6f7f9;
  --card: #fff;
  --line: #dfe3e8;
  --tx: #1f2328;
  --tx2: #5b6572;
  --acc: #2f6fed;
  --ok: #1a7f37;
  --warn: #b26b00;
  --err: #c62828;

  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font:
    14px/1.5 'Microsoft YaHei',
    system-ui,
    sans-serif;
  color: var(--tx);
  background: var(--bg);

  * {
    box-sizing: border-box;
  }

  header {
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    background: var(--card);
    border-bottom: 1px solid var(--line);

    .logo {
      display: block;
      flex: 0 0 auto;
      width: auto;
      height: 26px;
    }

    h1 {
      margin: 0 6px 0 0;
      font-size: 16px;
      font-weight: 700;
      line-height: 1.5;
    }

    .pill {
      padding: 2px 8px;
      font-size: 12px;
      color: var(--tx2);
      background: #eef1f5;
      border-radius: 10px;
    }
  }

  .status {
    font-size: 12px;
    color: var(--tx2);

    span {
      margin-right: 10px;
    }

    .ok {
      color: var(--ok);
    }

    .bad {
      color: var(--err);
    }

    .off {
      color: #9aa0a6;
    }

    .errmsg {
      margin-left: 2px;
      color: var(--err);
    }
  }

  .banner {
    flex: 0 0 auto;
    padding: 8px 16px;
    font-size: 13px;
    color: #8a5b00;
    background: #fff8e1;
    border-bottom: 1px solid #f0d9a0;
  }

  main {
    display: grid;
    flex: 1 1 auto;
    grid-template-columns: 340px 340px minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
    gap: 12px;
    min-height: 0;
    padding: 12px;
    overflow: auto;
  }

  .col {
    display: flex;
    flex-direction: column;
    min-height: clamp(220px, 38vh, 420px);
    overflow: hidden;
    background: var(--card);
    border: 1px solid var(--line);
    border-radius: 10px;

    h2 {
      flex: 0 0 auto;
      margin: 0;
      padding: 9px 12px;
      font-size: 14px;
      background: #fafbfc;
      border-bottom: 1px solid var(--line);

      small {
        margin-left: 6px;
        font-size: 12px;
        font-weight: 400;
        color: var(--tx2);
      }
    }
  }

  .h2row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .filters {
    position: relative;
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    gap: 6px;
    padding: 8px;
    border-bottom: 1px solid var(--line);

    .el-select {
      flex: 0 0 auto;
      width: 128px;
    }

    .sg-filter-trigger {
      flex: 0 0 auto;
      width: 132px;
      height: 32px;
      padding: 0 26px 0 11px;
      font-size: 14px;
      line-height: 30px;
      color: var(--tx);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      background: #fff;
      border: 1px solid #dcdfe6;
      border-radius: 4px;
      box-sizing: border-box;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        top: 50%;
        right: 11px;
        width: 0;
        height: 0;
        margin-top: 1px;
        border-top: 5px solid #a8abb2;
        border-right: 4px solid transparent;
        border-left: 4px solid transparent;
        transform: translateY(-50%);
      }

      &:hover {
        border-color: #c0c4cc;
      }
    }

    .el-input {
      flex: 1;
      min-width: 110px;
    }
  }

  .list {
    flex: 1;
    min-height: 0;
    overflow: auto;
  }

  .row {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 62px;
    padding: 5px 9px;
    border-bottom: 1px solid #f0f2f4;
    cursor: pointer;

    &:hover {
      background: #f3f6fc;
    }

    &.sel {
      background: #e7efff;
      box-shadow: inset 3px 0 0 var(--acc);
    }
  }

  .ico {
    flex: 0 0 auto;
    width: 28px;
    height: 56px;
    background-color: #eef1f5;
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    border: 1px solid #e3e7ec;
    border-radius: 4px;
    image-rendering: pixelated;
  }

  .info {
    flex: 1;
    min-width: 0;
  }

  .nm {
    display: block;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .meta {
    display: block;
    font-family: Consolas, monospace;
    font-size: 12px;
    color: var(--tx2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .tag {
    flex: 0 0 auto;
    padding: 0 5px;
    font-size: 11px;
    color: var(--tx2);
    background: #eef1f5;
    border-radius: 8px;
  }

  .foot {
    position: static;
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    height: auto;
    padding: 9px 12px;
    background: #fafbfc;
    border-top: 1px solid var(--line);
  }

  .pick {
    flex: 1;
    min-width: 0;
    color: var(--tx2);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .list .empty,
  .swaplist .empty {
    padding: 10px 12px;
    color: #8b949e;
  }

  .col.logcol > .half {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
  }

  /* 消息台高度缩短一半，把空间让给替换方案列表 */
  .col.logcol > .half.loghalf {
    flex: 0 0 26%;
    min-height: 84px;
  }

  .logwrap {
    position: relative;
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    min-height: 0;
    overflow: hidden;
  }

  /* 「消息台」标题以小按钮样式固定在黑色消息框右上角 */
  .log-title {
    position: absolute;
    top: 6px;
    right: 8px;
    z-index: 1;
    padding: 2px 8px;
    font: inherit;
    font-size: 11px;
    line-height: 1.4;
    color: #cfd6e4;
    cursor: default;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: 999px;
  }

  .planops {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 6px;
  }

  .plan-search {
    flex: 0 0 auto;
    width: 180px;
  }

  .plan-sel {
    flex: 0 0 auto;
    width: 210px;
  }

  .planops button {
    padding: 5px 12px;
    font: inherit;
  }

  .planbar {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    font-size: 12px;
    background: #fafbfc;
    border-bottom: 1px solid var(--line);

    .chkall {
      display: flex;
      flex: 0 0 auto;
      align-items: center;
      gap: 4px;
      color: var(--tx2);
      cursor: pointer;
    }

    .cnt {
      margin-left: auto;
      color: var(--tx2);
    }

    button {
      padding: 3px 10px;
      font-size: 12px;
    }
  }

  .swaplist {
    flex: 1 1 0;
    min-height: 0;
    overflow: auto;
    font-size: 12px;
    background: #fff;

    .it {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-bottom: 1px solid #f0f2f4;

      .cb {
        flex: 0 0 auto;
        margin: 0;
      }

      .info2 {
        flex: 1;
        min-width: 0;
      }

      .nm2 {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .sub {
        display: block;
        font-size: 11px;
        color: #8b949e;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .pl2 {
        flex: 0 0 auto;
        max-width: 96px;
        padding: 1px 6px;
        font-size: 11px;
        color: #606266;
        background: #f2f3f5;
        border-radius: 8px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .st2 {
        flex: 0 0 auto;
        padding: 1px 6px;
        font-size: 11px;
        color: #2b58b5;
        background: #e8f0ff;
        border-radius: 8px;
      }

      .ops {
        display: flex;
        flex: 0 0 auto;
        gap: 4px;
      }

      button {
        flex: 0 0 auto;
        padding: 2px 9px;
        font-size: 12px;
      }

      &.restored .st2 {
        color: #8b949e;
        background: #eef1f5;
      }

      &.pending .st2 {
        color: #b26a00;
        background: #fff7e6;
      }
    }
  }

  .log {
    flex: 1 1 0;
    min-height: 0;
    margin: 0;
    padding: 10px 12px;
    overflow: auto;
    font-family: Consolas, monospace;
    font-size: 12px;
    color: #cfd6e4;
    background: #0f1117;
    word-break: break-word;

    .ok {
      color: #6ee7a0;
    }

    .warn {
      color: #ffc46b;
    }

    .err {
      color: #ff8b8b;
    }
  }

  .hintbar {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    gap: 10px;
    padding: 0 12px 10px;
  }

  .speaker {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    color: #2f6fed;
    background: #eef3ff;
    border-radius: 50%;
  }

  .hint {
    flex: 1;
    min-width: 0;
    font-size: 12px;
    color: var(--tx2);
  }

  button {
    padding: 7px 14px;
    font: inherit;
    color: var(--tx);
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 7px;
    cursor: pointer;

    &.primary {
      color: #fff;
      background: var(--acc);
      border-color: var(--acc);
    }

    &.gray {
      color: var(--tx2);
    }

    &.danger {
      color: var(--err);
      border-color: #f0c9c9;
    }

    &.small {
      padding: 3px 10px;
      font-size: 12px;
    }

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }

  .add {
    margin-left: auto;
    min-width: 110px;
  }

  .apply {
    min-width: 120px;
  }

  @media (max-width: 1180px) {
    main {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: minmax(0, 1fr) auto;
    }

    .col {
      min-height: clamp(220px, 38vh, 420px);
    }

    .col.logcol {
      grid-column: 1 / -1;
      height: clamp(170px, 28vh, 300px);
      min-height: clamp(170px, 28vh, 300px);
    }
  }

  @media (max-width: 900px) {
    main {
      grid-template-columns: 1fr;
      grid-template-rows: none;
    }

    .col {
      min-height: clamp(220px, 38vh, 420px);
    }

    .col.logcol {
      height: clamp(170px, 28vh, 300px);
      min-height: clamp(170px, 28vh, 300px);
    }
  }
}

.el-dialog.sg-dialog {
  padding: 0;
  overflow: hidden;
  font:
    14px/1.5 'Microsoft YaHei',
    system-ui,
    sans-serif;
  color: #303133;
  border-radius: 6px;
  box-shadow: 0 12px 32px 4px rgba(0, 0, 0, 0.12);

  .el-dialog__header {
    display: flex;
    align-items: center;
    padding: 16px 20px 8px;
    margin: 0;
  }

  .el-dialog__title {
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .el-dialog__headerbtn {
    top: 14px;
    right: 16px;
    width: 22px;
    height: 22px;
    font-size: 18px;
  }

  .el-dialog__close {
    color: #909399;
  }

  .el-dialog__headerbtn:hover .el-dialog__close {
    color: #409eff;
  }

  .el-dialog__body {
    max-height: 56vh;
    padding: 8px 20px;
    overflow: auto;
    color: #606266;
  }

  .el-dialog__footer {
    padding: 8px 20px 18px;
  }

  .el-button {
    padding: 8px 18px;
    font:
      14px/1.4 'Microsoft YaHei',
      system-ui,
      sans-serif;
    color: #606266;
    background: #fff;
    border: 1px solid #dcdfe6;
    border-radius: 4px;

    &:hover {
      color: #409eff;
      background: #ecf5ff;
      border-color: #c6e2ff;
    }
  }

  .el-button--primary {
    color: #fff;
    background: #409eff;
    border-color: #409eff;

    &:hover {
      color: #fff;
      background: #66b1ff;
      border-color: #66b1ff;
    }
  }

  .el-button--danger.is-plain {
    color: #f56c6c;
    background: #fff;
    border-color: #fbc4c4;

    &:hover {
      color: #f56c6c;
      background: #fef0f0;
      border-color: #fbc4c4;
    }
  }

  .el-input__wrapper {
    border-radius: 4px;
    box-shadow: 0 0 0 1px #dcdfe6 inset;

    &.is-focus,
    &:focus-within {
      box-shadow: 0 0 0 1px #409eff inset;
    }
  }

  .el-radio {
    margin-right: 0;
  }

  .el-radio__label,
  .el-checkbox__label {
    color: #606266;
  }

  .planpick {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .copy_tip {
    margin: 0 0 8px;
    color: #606266;
    font-size: 13px;
  }

  .copy_tip + .planpick {
    max-height: 260px;
    overflow-y: auto;
    margin-bottom: 8px;
  }

  .planrow {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
    border-bottom: 1px solid #f0f2f4;

    .el-input {
      flex: 1;
    }

    .cnt {
      flex: 0 0 auto;
      font-size: 12px;
      color: #909399;
      white-space: nowrap;
    }

    .el-button,
    .el-radio {
      flex: 0 0 auto;
    }
  }

  .empty {
    padding: 14px 0;
    font-size: 13px;
    color: #909399;
    text-align: center;
  }
}

/* 部位/性别双列下拉（teleport 到 body，需全局样式） */
.el-popover.sg-filter-pop {
  padding: 0;
  overflow: hidden;

  .sg-filter-panels {
    display: flex;
    height: 236px;
  }

  .sg-filter-col {
    display: flex;
    flex: 1 1 0;
    flex-direction: column;
    min-width: 0;

    & + .sg-filter-col {
      border-left: 1px solid #ebeef5;
    }
  }

  .sg-filter-title {
    flex: 0 0 auto;
    padding: 6px 10px;
    font-size: 12px;
    color: #909399;
    background: #fafbfc;
    border-bottom: 1px solid #ebeef5;
  }

  .sg-filter-list {
    flex: 1 1 0;
    min-height: 0;
    overflow-y: auto;
  }

  .sg-filter-item {
    padding: 6px 10px;
    font-size: 13px;
    color: #303133;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    cursor: pointer;

    &:hover {
      background: #f3f6fc;
    }

    &.on {
      color: #2f6fed;
      font-weight: 600;
      background: #eef3ff;
    }
  }
}
</style>
