﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿﻿<template>
<div class="equip_preview_page">
	<PageSkeleton v-if="!viewerReady" variant="equip-preview" class="eq_sk" />
	<div class="equip_preview">
		<div class="pane" id="left">
			<h1>{{ IS_JP ? '装备预览（日服）' : '装备预览(国服)' }}</h1>
			<div class="src" id="srcBox"></div>
			<h2 class="fold" id="roleHead">角色基础设置 <button class="chev" id="roleToggle" type="button" aria-label="展开或收起"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg></button></h2>
			<div id="roleBody">
				<div class="seg" id="sexSeg"><button data-s="m">男性</button><button data-s="w" class="on">女性</button></div>
				<div class="row looks" style="margin-top:8px">脸型 <select id="face"></select> 瞳色 <select id="skin"></select></div>
				<div class="row looks">发型 <select id="hair"></select> 发色 <select id="hcol"></select></div>
				<button class="btn block" id="hideHair" type="button">隐藏头发</button>
				<div class="row poses">姿势 <button class="btn sm" data-pose="rest">默认</button><button class="btn sm" data-pose="tpose">张手</button><button class="btn sm" data-pose="front">前伸</button><button class="btn sm" data-pose="hip">叉腰</button></div>
			</div>
			<h2>当前装备 <button class="btn sm" id="clearAll" style="float:right">全部卸下</button></h2>
			<div id="slots"></div>
			<div class="note">
				{{ IS_JP
					? '从右侧列表点击装备即可试穿。带有「套装」标记的装备，可通过「装备全套」一次穿上套装内其他部位。首次使用请点左侧「选择 DATA 文件夹」读取本机日服模型。日服 DATA 文件请到小镇工具库群下载，QQ群 1084284115。'
					: '从右侧列表点击装备即可试穿。带有「套装」标记的装备，可通过「全套」按钮一次穿上套装内其他部位。' }}<br>换色装备（高级～、暗～等）使用相同模型，因此这里会以相同颜色显示。
			</div>
		</div>
		<div id="stagewrap"><canvas id="cv"></canvas>
			<div id="msg"></div>
			<div v-if="busyText" class="eq-busy">
				<el-icon class="is-loading"><Loading /></el-icon><span>{{ busyText }}</span>
			</div>
			<div id="hint">拖动旋转・滚轮缩放・右键拖动平移</div>
			<div id="tools"><span id="bgs"></span><button id="rot">自动旋转</button><button id="front">正面</button><button
					id="save">保存图片</button></div>
		</div>
		<div class="pane" id="right">
			<div class="eq-wd-acts">
				<button class="btn fill" type="button" @click="openSaveDialog()">保存造型</button>
				<button class="btn" type="button" @click="openWardrobe">我的衣橱</button>
			</div>
			<div id="search">
				<div class="qrow">
					<input type="search" id="q" placeholder="搜索装备名">
					<div class="qmode" id="qmode"><button type="button" data-mode="name" class="on">装备名</button><button type="button" data-mode="id">ID</button></div>
				</div>
				<div class="frow"><select id="slotF"></select><label class="chk"><input type="checkbox" id="sexOnly" checked>当前性别</label><label class="chk"><input type="checkbox" id="setOnly">只看套装</label></div>
			</div>
			<div class="cntrow"><div class="cnt" id="cnt"></div><span class="cnt-tip">（左键穿戴，右键脱下）</span></div>
			<div id="res"></div>
		</div>
	</div>
	<!-- 我的衣橱：全屏浮层，左侧复用装备预览的 3D 舞台，右侧是造型列表 -->
	<div v-if="wardrobeOpen" class="wd-overlay">
		<div class="wd-head">
			<div class="wd-title">我的衣橱 <span class="wd-sub">{{ IS_JP ? '日服' : '国服' }}</span></div>
			<div class="wd-head-ops">
				<button class="btn sm" type="button" @click="openCatDialog">编辑分类</button>
				<button class="btn sm" type="button" @click="openSaveDialog()">保存造型</button>
				<button class="btn sm" type="button" @click="copyWardrobe">复制衣橱到{{ IS_JP ? '国服' : '日服' }}</button>
				<button class="btn sm fill" type="button" @click="closeWardrobe">关闭</button>
			</div>
		</div>
		<div class="wd-body">
			<div class="wd-stage" ref="wdStage"></div>
			<div class="wd-side">
				<div class="wd-search">
					<input v-model="wd.keyword" type="search" placeholder="搜索造型名 / 备注 / 装备名" @input="onWdKeyword">
					<div class="wd-filters">
						<select v-model="wd.categoryId" @change="loadOutfits(1)">
							<option value="">分类：全部</option>
							<option v-for="c in categories" :key="c.category_id" :value="c.category_id">{{ c.name }}</option>
						</select>
						<select v-model="wd.sex" class="wd-sex" @change="loadOutfits(1)">
							<option value="">性别：全部</option>
							<option value="w">女性</option>
							<option value="m">男性</option>
						</select>
						<select v-model="wd.sort" class="wd-sort" @change="loadOutfits(1)">
							<option value="">默认排序</option>
							<option value="created_asc">创建时间：正序</option>
							<option value="created_desc">创建时间：倒序</option>
							<option value="name_asc">名称：正序</option>
							<option value="name_desc">名称：倒序</option>
						</select>
					</div>
				</div>
				<div class="wd-cnt">
					<span>共 {{ outfitsTotal }} 个造型</span>
					<div class="wd-cnt-ops">
						<button class="btn sm" :class="{ fill: wdSelecting }" type="button" @click="toggleWdSelecting">{{ wdSelecting ? '取消操作' : '操作' }}</button>
						<button class="btn sm" type="button" @click="toggleWdView">{{ wdView === 'detail' ? '简易列表' : '详细列表' }}</button>
					</div>
				</div>
				<div v-if="wdSelecting && outfits.length" class="wd-batch">
					<button class="btn sm" type="button" @click="toggleWdSelectAll">{{ wdAllSelected ? '全不选' : '全选' }}</button>
					<button class="btn sm danger" type="button" :disabled="!wdSelected.length" @click="removeSelectedOutfits">删除{{ wdSelected.length ? ' (' + wdSelected.length + ')' : '' }}</button>
					<button class="btn sm" type="button" :disabled="!wdSelected.length" @click="copySelectedOutfits">复制到{{ IS_JP ? '国服' : '日服' }}</button>
				</div>
				<div class="wd-list" :class="{ 'wd-grid': wdView === 'simple' }">
					<template v-if="wdView === 'detail'">
						<div v-for="o in outfits" :key="o.outfit_id" class="wd-item" :class="{ active: !wdSelecting && activeOutfitId === o.outfit_id, sel: wdSelected.includes(o.outfit_id) }" @click="onWdCellClick(o)">
							<div class="wd-item-head">
								<input v-if="wdSelecting" class="ck" type="checkbox" :checked="wdSelected.includes(o.outfit_id)" tabindex="-1">
								<span class="nm">{{ o.name }}</span>
								<span v-if="o.is_default" class="badge">默认</span>
								<span class="cat">{{ o.category_name || '未分类' }}</span>
								<button class="wd-like" :class="{ on: o.liked }" type="button" :disabled="outfitLikeBusy.includes(o.outfit_id)" :title="o.liked ? '取消点赞（造型内装备一并取消）' : '点赞（造型内装备一并点赞）'" :aria-pressed="o.liked ? 'true' : 'false'" @click.stop="toggleOutfitLike(o)">
									<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4S4.9 15.9 3.3 11.9A4.9 4.9 0 0 1 12 7.4a4.9 4.9 0 0 1 8.7 4.5C19.1 15.9 12 20.4 12 20.4z"/></svg>
								</button>
							</div>
							<div class="wd-item-sub">{{ o.sex === 'm' ? '男性' : '女性' }}</div>
							<div class="wd-item-eq">{{ o.equip_names || '（空造型）' }}</div>
							<div v-if="o.remark" class="wd-item-remark">{{ o.remark }}</div>
							<div v-if="!wdSelecting" class="wd-item-ops" @click.stop>
								<button class="btn sm" type="button" @click="openDetail(o)">详情信息</button>
								<button class="btn sm" type="button" @click="openSaveDialog(o)">修改</button>
								<button class="btn sm" type="button" @click="overwriteOutfit(o)">覆盖造型</button>
								<button class="btn sm" type="button" @click="shareOutfit(o)">分享</button>
								<button class="btn sm danger" type="button" @click="removeOutfit(o)">删除</button>
							</div>
						</div>
					</template>
					<template v-else>
						<!-- 简易列表：只显示 造型名 分类，左键直接使用造型，右键弹出全部操作；进入操作模式后左键改为勾选 -->
						<div v-for="o in outfits" :key="'s' + o.outfit_id" class="wd-cell" :class="{ active: !wdSelecting && activeOutfitId === o.outfit_id, sel: wdSelected.includes(o.outfit_id) }" @click="onWdCellClick(o)" @contextmenu.prevent="openOpsMenu($event, o)">
							<input v-if="wdSelecting" class="ck" type="checkbox" :checked="wdSelected.includes(o.outfit_id)" tabindex="-1">
							<span class="nm">{{ o.name }}</span><span class="cat">{{ o.category_name || '未分类' }}</span>
							<button class="wd-like" :class="{ on: o.liked }" type="button" :disabled="outfitLikeBusy.includes(o.outfit_id)" :title="o.liked ? '取消点赞（造型内装备一并取消）' : '点赞（造型内装备一并点赞）'" :aria-pressed="o.liked ? 'true' : 'false'" @click.stop="toggleOutfitLike(o)">
								<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.4S4.9 15.9 3.3 11.9A4.9 4.9 0 0 1 12 7.4a4.9 4.9 0 0 1 8.7 4.5C19.1 15.9 12 20.4 12 20.4z"/></svg>
							</button>
						</div>
					</template>
					<div v-if="!outfits.length" class="wd-empty">{{ outfitsLoading ? '加载中…' : '衣橱里还没有造型，先点右上角「保存造型」吧' }}</div>
				</div>
			</div>
		</div>
	</div>
	<!-- 简易列表：右键造型弹出的操作窗口 -->
	<div v-if="opsMenu.open" class="wd-ops-mask" @click="closeOpsMenu" @contextmenu.prevent="closeOpsMenu">
		<div class="wd-ops-pop" :style="{ left: opsMenu.x + 'px', top: opsMenu.y + 'px' }" @click.stop>
			<div class="t">{{ opsMenu.outfit ? opsMenu.outfit.name : '' }}</div>
			<button class="btn sm" type="button" @click="opsDo('detail')">详情信息</button>
			<button class="btn sm" type="button" @click="opsDo('edit')">修改</button>
			<button class="btn sm" type="button" @click="opsDo('overwrite')">覆盖造型</button>
			<button class="btn sm" type="button" @click="opsDo('share')">分享</button>
			<button class="btn sm danger" type="button" @click="opsDo('delete')">删除</button>
		</div>
	</div>
	<!-- 保存 / 修改造型 -->
	<el-dialog v-model="saveDlg.open" :title="saveDlg.id ? '修改造型' : '保存造型'" width="420px" @opened="focusSaveName">
		<div class="wd-form">
			<label>造型名称</label>
			<el-input ref="saveNameRef" v-model="saveDlg.name" maxlength="50" show-word-limit clearable placeholder="给这套造型起个名字" />
			<label>分类</label>
			<el-select v-model="saveDlg.categoryId" placeholder="选择分类" clearable style="width: 100%">
				<el-option v-for="c in categories" :key="c.category_id" :label="c.name" :value="c.category_id" />
			</el-select>
			<label>备注</label>
			<el-input v-model="saveDlg.remark" type="textarea" :rows="3" maxlength="255" show-word-limit clearable placeholder="备注（衣橱内可按备注搜索）" />
			<div v-if="!saveDlg.id" class="wd-form-tip">保存内容：当前穿戴的装备、饰品、性别、脸型、发型与发色</div>
		</div>
		<template #footer>
			<el-button v-if="saveDlg.id && !saveDlg.isDefault" style="float: left" @click="setDefault(saveDlg.id)">设为默认</el-button>
			<el-button @click="saveDlg.open = false">取消</el-button>
			<el-button type="primary" :loading="saveDlg.saving" @click="submitSave">保存</el-button>
		</template>
	</el-dialog>
	<!-- 分类管理 -->
	<el-dialog v-model="catDlg.open" title="管理分类" width="440px">
		<div class="wd-cat-new">
			<el-input v-model="catDlg.name" maxlength="20" clearable placeholder="新分类名称" @keyup.enter="createCategory" />
			<el-button type="primary" @click="createCategory">新建</el-button>
		</div>
		<div class="wd-cat-list">
			<div v-for="c in catDlg.list" :key="c.category_id" class="wd-cat-row">
				<span class="nm">{{ c.name }}</span>
				<span class="cnt">{{ c.outfit_count }} 个造型</span>
				<el-button size="small" @click="renameCategory(c)">重命名</el-button>
				<el-button size="small" type="danger" plain @click="deleteCategory(c)">删除</el-button>
			</div>
			<div v-if="!catDlg.list.length" class="wd-empty">暂无分类</div>
		</div>
		<div class="wd-form-tip">至少需要保留一个分类；分类内还有造型时会提示一并删除。</div>
	</el-dialog>
	<!-- 造型详情 -->
	<el-dialog v-model="detail.open" :title="detail.data ? detail.data.name : '造型详情'" width="780px" class="wd-detail-dlg">
		<div v-if="detail.data" class="wd-detail">
			<div class="row"><span>分类</span><b>{{ detail.data.category_name || '未分类' }}</b></div>
			<div class="row"><span>基础设置</span>
				<div class="tags nowrap">
					<span v-for="(t, i) in detailBase" :key="i" class="tag">{{ t }}</span>
				</div>
			</div>
			<div class="row"><span>装备</span>
				<div class="tags">
					<span v-for="(n, i) in detailNames" :key="i" class="tag">{{ n }}</span>
					<span v-if="!detailNames.length" class="empty">无</span>
				</div>
			</div>
			<div class="row"><span>默认</span><b>{{ detail.data.is_default ? '默认造型' : '否' }}</b></div>
			<div class="row"><span>备注</span><b>{{ detail.data.remark || '无' }}</b></div>
			<div class="row"><span>创建时间</span><b>{{ detail.data.created_at || '—' }}</b></div>
			<div class="row"><span>修改时间</span><b>{{ detail.data.updated_at || detail.data.created_at || '—' }}</b></div>
		</div>
		<template #footer>
			<el-button @click="detail.open = false">关闭</el-button>
			<el-button @click="shareOutfit(detail.data)">分享</el-button>
			<el-button type="primary" @click="useOutfit(detail.data)">使用造型</el-button>
		</template>
	</el-dialog>
	<!-- 简易列表首次提示 -->
	<el-dialog v-model="tipDlg.open" title="简易列表操作提示" width="420px">
		<div class="wd-tip">简易列表下，单击造型即可穿上。若要进行详情、修改、覆盖造型、分享、删除等操作，请在造型上<b>点击鼠标右键</b>。</div>
		<el-checkbox v-model="tipDlg.remember">下次不再弹出</el-checkbox>
		<template #footer>
			<el-button type="primary" @click="confirmSimpleTip">确定</el-button>
		</template>
	</el-dialog>
	<input type="file" id="dirIn" webkitdirectory multiple style="display:none">
</div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import CryptoJS from 'crypto-js'
import { get, post } from '@/utils/request'
import PageSkeleton from '@/components/common/PageSkeleton.vue'

// 3D 脚本与首屏装备列表就绪前展示骨架屏
const viewerReady = ref(false)

// 3D 舞台内的加载提示（由 equip.viewer.js 通过 window.__equipBusy 驱动）
const busyText = ref('')

const props = defineProps({
  // cn = 国服装备预览（默认），jp = 日服装备预览
  server: { type: String, default: 'cn' }
})
const IS_JP = props.server === 'jp'

const BASE = import.meta.env.BASE_URL
// 3D 脚本版本号：/static 下资源默认强缓存 30 天，改动 equip.*.js 后需同步修改此值
const ASSET_VER = '20261126e'
// viewer 单独版本号：避免改动它时让用户重新下载 5MB 的 jp_index.js
const VIEWER_VER = '20261208a'
const VIEWER_VER_CN = '20261208a'
const SCRIPTS = IS_JP
  ? [
      `${BASE}static/equip_assets/equip.three.js?v=${ASSET_VER}`,
      `${BASE}static/equip_assets/equip.fez.js?v=${ASSET_VER}`,
      // 日服模型索引（JP_INDEX：模型路径 → pak/偏移/大小）
      `${BASE}static/equip_assets/jp_index.js?v=${ASSET_VER}`,
      `${BASE}static/equip_assets/equip.jp.viewer.js?v=${VIEWER_VER}`
    ]
  : [
      `${BASE}static/equip_assets/equip.three.js?v=${ASSET_VER}`,
      `${BASE}static/equip_assets/equip.fez.js?v=${ASSET_VER}`,
      `${BASE}static/equip_assets/equip.viewer.js?v=${VIEWER_VER_CN}`
    ]

let loading = null
let cleanup = null
let disposed = false

const loadScript = (src) =>
  new Promise((resolve, reject) => {
    const el = document.createElement('script')
    el.src = src
    el.async = false
    el.onload = resolve
    el.onerror = () => reject(new Error(src))
    document.head.appendChild(el)
  })

// 接口下发的模型路径为 AES-256-CBC 密文（base64(IV + 密文)），这里解密后交给 3D 脚本
const MODEL_KEY = CryptoJS.enc.Utf8.parse('fez-equip-model-2026-key-32bytes')
const modelCache = new Map()
const decryptModel = (v) => {
  if (!v) return ''
  if (modelCache.has(v)) return modelCache.get(v)
  let out = ''
  try {
    const bin = CryptoJS.enc.Base64.parse(v)
    const iv = CryptoJS.lib.WordArray.create(bin.words.slice(0, 4), 16)
    const cipher = CryptoJS.lib.WordArray.create(bin.words.slice(4), Math.max(0, bin.sigBytes - 16))
    const plain = CryptoJS.AES.decrypt({ ciphertext: cipher }, MODEL_KEY, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    })
    out = plain.toString(CryptoJS.enc.Utf8)
  } catch (e) {
    out = ''
  }
  modelCache.set(v, out)
  return out
}

// ===================== 我的衣橱 =====================
const WARDROBE_SERVER = IS_JP ? 'jp' : 'cn'
const wdStage = ref(null)
const wardrobeOpen = ref(false)
const categories = ref([])
const outfits = ref([])
const outfitsTotal = ref(0)
const outfitsLoading = ref(false)
// 造型点赞请求中的 ID，避免连点
const outfitLikeBusy = ref([])
const wd = reactive({ keyword: '', sex: '', categoryId: '', sort: '', page: 1 })
// 列表展示方式：detail 详细列表 / simple 简易列表（只显示造型名-分类，右键出操作窗口）
const wdView = ref('detail')
// 简易列表批量操作：点「操作」进入勾选模式，勾选后可批量删除
const wdSelecting = ref(false)
const wdSelected = ref([])
try {
  if (localStorage.getItem('fez3d_wd_view') === 'simple') wdView.value = 'simple'
} catch (e) { }
function toggleWdView() {
  wdView.value = wdView.value === 'detail' ? 'simple' : 'detail'
  try { localStorage.setItem('fez3d_wd_view', wdView.value) } catch (e) { }
  // 切换列表样式时退出批量操作模式
  wdSelecting.value = false
  wdSelected.value = []
  if (wdView.value === 'simple') checkSimpleTip()
}

function toggleWdSelecting() {
  wdSelecting.value = !wdSelecting.value
  wdSelected.value = []
}
// 全选 / 取消全选（只作用于当前页列表）
const wdAllSelected = computed(() => outfits.value.length > 0 && wdSelected.value.length === outfits.value.length)
function toggleWdSelectAll() {
  wdSelected.value = wdAllSelected.value ? [] : outfits.value.map((o) => o.outfit_id)
}
function onWdCellClick(o) {
  if (!wdSelecting.value) {
    // 重复点击同一个造型不再重新穿上
    if (activeOutfitId.value === o.outfit_id) return
    useOutfit(o)
    return
  }
  const i = wdSelected.value.indexOf(o.outfit_id)
  if (i >= 0) wdSelected.value.splice(i, 1)
  else wdSelected.value.push(o.outfit_id)
}
async function removeSelectedOutfits() {
  const ids = wdSelected.value.slice()
  if (!ids.length) return
  try {
    await ElMessageBox.confirm(`确定删除选中的 ${ids.length} 个造型吗？删除后无法恢复。`, '批量删除造型', {
      type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消'
    })
  } catch (e) {
    return
  }
  try {
    const d = await callPost('/user/wardrobe_delete', { outfit_ids: ids })
    ElMessage.success(`已删除 ${d.deleted || ids.length} 个造型`)
    wdSelected.value = []
    wdSelecting.value = false
    if (detail.data && ids.includes(detail.data.outfit_id)) detail.open = false
    loadOutfits(wd.page)
    if (wardrobeOpen.value) loadCategories().catch(() => {})
  } catch (e) {
    notifyError(e)
  }
}

// 首次切换到简易列表：提示右键操作，勾选「下次不再弹出」并确定后写入数据库
const tipDlg = reactive({ open: false, remember: false })
let tipSeen = null
async function checkSimpleTip() {
  if (tipSeen !== null) return
  try {
    const d = await callGet('/user/ui_flag', { module: 'wardrobe', flag: 'simple_tip', action: 'get' })
    tipSeen = !!(d && d.found)
  } catch (e) {
    // 查询失败时不打扰用户
    tipSeen = true
  }
  if (!tipSeen) {
    tipDlg.remember = false
    tipDlg.open = true
  }
}
async function confirmSimpleTip() {
  tipDlg.open = false
  if (!tipDlg.remember) return
  tipSeen = true
  try {
    await callPost('/user/ui_flag', { module: 'wardrobe', flag: 'simple_tip', action: 'set', value: '1' })
  } catch (e) {
    notifyError(e)
  }
}
const opsMenu = reactive({ open: false, x: 0, y: 0, outfit: null })
// 当前正在穿着的造型（衣橱内高亮标记）
const activeOutfitId = ref(0)
function openOpsMenu(e, o) {
  if (wdSelecting.value) return
  const W = 160, H = 280
  opsMenu.outfit = o
  opsMenu.x = Math.min(e.clientX + 4, window.innerWidth - W - 8)
  opsMenu.y = Math.min(e.clientY + 4, window.innerHeight - H - 8)
  opsMenu.open = true
}
function closeOpsMenu() {
  opsMenu.open = false
}
function opsDo(action) {
  const o = opsMenu.outfit
  closeOpsMenu()
  if (!o) return
  if (action === 'detail') openDetail(o)
  else if (action === 'edit') openSaveDialog(o)
  else if (action === 'overwrite') overwriteOutfit(o)
  else if (action === 'share') shareOutfit(o)
  else if (action === 'delete') removeOutfit(o)
}
const PAGE_SIZE = 30
// 记住上一次保存造型时选择的分类（本地持久化）
const LAST_CAT_KEY = 'fez3d_last_save_category'
function lastSaveCategory() {
  try { return localStorage.getItem(LAST_CAT_KEY) || '' } catch (e) { return '' }
}
const saveDlg = reactive({
  open: false, id: 0, name: '', remark: '', categoryId: '',
  isDefault: false, saving: false, original: null
})
const saveNameRef = ref(null)
// 弹窗完全打开后聚焦名称输入框（修改时空名称会被全选，方便直接改名）
function focusSaveName() {
  const el = saveNameRef.value
  if (!el) return
  el.focus()
  if (saveDlg.name) el.select()
}
const catDlg = reactive({ open: false, list: [], name: '' })
const detail = reactive({ open: false, data: null })
const POSE_LABELS = { rest: '默认', tpose: '张手', front: '前伸', hip: '叉腰' }
// 基础设置里的选项值 → 下拉框里的显示文字（取不到就退回原值）
function lookLabel(sel, val) {
  if (!val) return '—'
  const el = document.querySelector(sel)
  if (el) {
    const opt = [...el.options].find((o) => o.value === String(val))
    if (opt) return opt.textContent
  }
  return String(val)
}
const detailLooks = computed(() => {
  const p = (detail.data && detail.data.payload) || {}
  return {
    face: lookLabel('#face', p.face),
    skin: lookLabel('#skin', p.skin),
    hair: lookLabel('#hair', p.hair),
    hcol: lookLabel('#hcol', p.hcol),
    hairText: p.hide_hair ? '隐藏' : '显示',
    pose: POSE_LABELS[p.pose] || '默认'
  }
})
// 详情里的「基础设置」：性别、姿势、脸型、瞳色、发型、发色、头发显示状态
const detailBase = computed(() => {
  const d = detail.data || {}
  const l = detailLooks.value
  return [
    d.sex === 'm' ? '男性' : '女性',
    '姿势 ' + l.pose,
    '脸型 ' + l.face,
    '瞳色 ' + l.skin,
    '发型 ' + l.hair,
    '发色 ' + l.hcol,
    '头发 ' + l.hairText
  ]
})
const detailNames = computed(() => {
  const p = detail.data && detail.data.payload
  return p && Array.isArray(p.names) ? p.names : []
})

const notifyError = (e) => {
  if (!e) return
  // HTTP 错误（401/404 等）已由请求拦截器统一提示
  if (e.response) return
  ElMessage.error(e.message || '操作失败')
}

// 后端统一返回 { code, message, data }：业务错误码（>600）走 HTTP 200，需要自己判断
const callGet = async (url, params) => {
  const res = await get(url, params)
  const body = (res && res.data) || {}
  if (body.code !== 0) {
    const err = new Error(body.message || '请求失败')
    err.code = body.code
    err.data = body.data || null
    throw err
  }
  return body.data || {}
}
const callPost = async (url, data) => {
  const res = await post(url, data)
  const body = (res && res.data) || {}
  if (body.code !== 0) {
    const err = new Error(body.message || '请求失败')
    err.code = body.code
    err.data = body.data || null
    throw err
  }
  return body.data || {}
}

async function loadCategories() {
  const d = await callGet('/user/wardrobe_categories', { server: WARDROBE_SERVER })
  categories.value = d.categories || []
  if (!saveDlg.categoryId && d.default_category_id) saveDlg.categoryId = d.default_category_id
  return categories.value
}

let wdTimer = null
function onWdKeyword() {
  clearTimeout(wdTimer)
  wdTimer = setTimeout(() => loadOutfits(1), 250)
}

// 造型点赞：一次给造型内所有装备点赞 / 取消点赞；造型级状态独立于装备
async function toggleOutfitLike(o) {
  if (outfitLikeBusy.value.includes(o.outfit_id)) return
  outfitLikeBusy.value.push(o.outfit_id)
  try {
    const d = await callPost('/user/wardrobe_like', {
      outfit_id: o.outfit_id,
      action: o.liked ? 'unlike' : 'like'
    })
    o.liked = d.liked ? 1 : 0
    // 同步装备列表里这些装备的心形与点赞数
    if (typeof window.EQUIP_LIKE_SYNC === 'function') {
      window.EQUIP_LIKE_SYNC(d.counts || {}, o.liked)
    }
    const n = Object.keys(d.counts || {}).length
    ElMessage.success(o.liked ? `已点赞，造型内 ${n} 件装备同步点赞` : `已取消点赞，造型内 ${n} 件装备同步取消`)
  } catch (e) {
    notifyError(e)
  } finally {
    outfitLikeBusy.value = outfitLikeBusy.value.filter((id) => id !== o.outfit_id)
  }
}

async function loadOutfits(page = 1) {
  outfitsLoading.value = true
  try {
    const d = await callGet('/user/wardrobe_outfits', {
      server: WARDROBE_SERVER,
      keyword: wd.keyword,
      sex: wd.sex,
      category_id: wd.categoryId || '',
      sort: wd.sort,
      page,
      page_size: PAGE_SIZE
    })
    outfits.value = d.items || []
    outfitsTotal.value = d.total || 0
    wd.page = page
    // 翻页或筛选变化后清空勾选，避免误删当前不可见的造型
    wdSelected.value = []
  } catch (e) {
    notifyError(e)
  } finally {
    outfitsLoading.value = false
  }
}

// #stagewrap 原本是装备预览的 grid 子元素：打开衣橱时搬到左侧容器，关闭时放回原位。
// 3D 渲染循环每帧按 clientWidth/Height 调整画布，移动后会自动适配新尺寸。
const stageHome = { parent: null, next: null }
function mountStage() {
  const el = document.getElementById('stagewrap')
  if (!el || !wdStage.value) return
  if (!stageHome.parent) {
    stageHome.parent = el.parentNode
    stageHome.next = el.nextSibling
  }
  wdStage.value.appendChild(el)
}
function restoreStage() {
  const el = document.getElementById('stagewrap')
  if (!el || !stageHome.parent) return
  stageHome.parent.insertBefore(el, stageHome.next)
}

async function openWardrobe() {
  wardrobeOpen.value = true
  await nextTick()
  mountStage()
  wd.keyword = ''
  wd.sex = ''
  wd.categoryId = ''
  wd.sort = ''
  try {
    await loadCategories()
  } catch (e) {
    notifyError(e)
  }
  loadOutfits(1)
}

function closeWardrobe() {
  closeOpsMenu()
  activeOutfitId.value = 0
  wardrobeOpen.value = false
  restoreStage()
}

async function openSaveDialog(o) {
  saveDlg.original = null
  saveDlg.id = o ? o.outfit_id : 0
  saveDlg.isDefault = !!(o && o.is_default)
  saveDlg.saving = false
  if (o) {
    try {
      const d = await callGet('/user/wardrobe_outfit', { outfit_id: o.outfit_id })
      saveDlg.original = d.outfit
      saveDlg.name = d.outfit.name
      saveDlg.remark = d.outfit.remark
      saveDlg.categoryId = d.outfit.category_id
    } catch (e) {
      notifyError(e)
      return
    }
  } else {
    saveDlg.name = ''
    saveDlg.remark = ''
    saveDlg.categoryId = lastSaveCategory() || (categories.value.length ? categories.value[0].category_id : '')
  }
  try {
    if (!categories.value.length) await loadCategories()
    // 新建造型默认选中上次保存用过的分类；该分类已被删除时退回第一个分类
    if (o) {
      if (!saveDlg.categoryId && categories.value.length) saveDlg.categoryId = categories.value[0].category_id
    } else {
      const remembered = lastSaveCategory()
      const hit = categories.value.find((c) => String(c.category_id) === String(remembered))
      saveDlg.categoryId = hit ? hit.category_id : (categories.value.length ? categories.value[0].category_id : '')
    }
  } catch (e) {
    notifyError(e)
    return
  }
  saveDlg.open = true
}

// 用当前预览的穿戴覆盖造型（列表里的「覆盖」按钮，操作前二次确认）
async function overwriteOutfit(o) {
  const api = window.EQUIP_OUTFIT
  if (!api) {
    ElMessage.error('3D 预览尚未就绪，请稍后再试')
    return
  }
  try {
    await ElMessageBox.confirm(
      `当前造型将会覆盖【${o.name}】造型，覆盖后原有穿戴参数无法恢复，是否继续？`,
      '覆盖造型',
      { confirmButtonText: '覆盖', cancelButtonText: '取消', type: 'warning' }
    )
  } catch (e) {
    return
  }
  const payload = api.get()
  try {
    await callPost('/user/wardrobe_save', {
      outfit_id: o.outfit_id,
      server: WARDROBE_SERVER,
      name: o.name,
      remark: o.remark || '',
      category_id: o.category_id || 0,
      sex: payload.sex === 'm' ? 'm' : 'w',
      payload
    })
    ElMessage.success('已用当前穿戴覆盖「' + o.name + '」')
    await loadCategories()
    loadOutfits(1)
  } catch (e) {
    notifyError(e)
  }
}

async function submitSave() {
  const name = (saveDlg.name || '').trim()
  if (!name) {
    ElMessage.warning('请填写造型名称')
    return
  }
  let payload = null
  if (saveDlg.id && saveDlg.original) {
    // 修改：只改名称/分类/备注，穿戴参数沿用原造型
    payload = saveDlg.original.payload
  } else if (window.EQUIP_OUTFIT) {
    payload = window.EQUIP_OUTFIT.get()
  }
  if (!payload) {
    ElMessage.error('3D 预览尚未就绪，请稍后再试')
    return
  }
  saveDlg.saving = true
  try {
    await callPost('/user/wardrobe_save', {
      outfit_id: saveDlg.id || 0,
      server: WARDROBE_SERVER,
      name,
      remark: saveDlg.remark || '',
      category_id: saveDlg.categoryId || 0,
      sex: payload.sex === 'm' ? 'm' : 'w',
      payload
    })
    saveDlg.open = false
    // 记住本次保存用的分类，下次打开保存弹窗时默认选中
    try { localStorage.setItem(LAST_CAT_KEY, String(saveDlg.categoryId || '')) } catch (e) { }
    ElMessage.success(saveDlg.id ? '造型已更新' : '造型已保存')
    if (wardrobeOpen.value) {
      await loadCategories()
      loadOutfits(1)
    }
  } catch (e) {
    notifyError(e)
  } finally {
    saveDlg.saving = false
  }
}

async function refreshCategories() {
  const d = await callGet('/user/wardrobe_categories', { server: WARDROBE_SERVER })
  catDlg.list = d.categories || []
  categories.value = catDlg.list
  return catDlg.list
}

async function openCatDialog() {
  catDlg.name = ''
  catDlg.open = true
  try {
    await refreshCategories()
  } catch (e) {
    notifyError(e)
  }
}

async function createCategory() {
  const name = (catDlg.name || '').trim()
  if (!name) {
    ElMessage.warning('请填写分类名称')
    return
  }
  try {
    await callPost('/user/wardrobe_category_save', { server: WARDROBE_SERVER, name })
    catDlg.name = ''
    await refreshCategories()
    ElMessage.success('分类已创建')
  } catch (e) {
    notifyError(e)
  }
}

async function renameCategory(c) {
  try {
    const { value } = await ElMessageBox.prompt('分类名称', '重命名分类', {
      inputValue: c.name,
      confirmButtonText: '保存',
      cancelButtonText: '取消',
      inputValidator: (v) => (v && v.trim() ? true : '名称不能为空')
    })
    await callPost('/user/wardrobe_category_save', { server: WARDROBE_SERVER, category_id: c.category_id, name: value.trim() })
    await refreshCategories()
    if (wardrobeOpen.value) loadOutfits(wd.page)
    ElMessage.success('已重命名')
  } catch (e) {
    if (e === 'cancel' || e === 'close') return
    notifyError(e)
  }
}

async function deleteCategory(c) {
  try {
    await callPost('/user/wardrobe_category_delete', { server: WARDROBE_SERVER, category_id: c.category_id })
    ElMessage.success('分类已删除')
  } catch (e) {
    if (e && e.code === 1003) {
      const count = e.data && e.data.outfit_count ? e.data.outfit_count : 0
      try {
        await ElMessageBox.confirm(
          `该分类下还有 ${count} 个造型，删除分类会一并删除这些造型，确定继续？`,
          '提示',
          { type: 'warning', confirmButtonText: '一并删除', cancelButtonText: '取消' }
        )
      } catch (err) {
        return
      }
      try {
        await callPost('/user/wardrobe_category_delete', { server: WARDROBE_SERVER, category_id: c.category_id, force: 1 })
        ElMessage.success('分类已删除')
      } catch (err) {
        notifyError(err)
        return
      }
    } else {
      notifyError(e)
      return
    }
  }
  try {
    await refreshCategories()
    if (wardrobeOpen.value) loadOutfits(1)
  } catch (e) {
    notifyError(e)
  }
}

async function applyOutfitPayload(payload) {
  const api = window.EQUIP_OUTFIT
  if (!api || !payload) {
    ElMessage.error('3D 预览尚未就绪，请稍后再试')
    return false
  }
  return await api.apply(payload)
}

// 快速连续切换造型时复用同一条提示，避免堆叠出一排「已穿上造型」
let useOutfitToast = null
function toastUseOutfit(name) {
  if (useOutfitToast) useOutfitToast.close()
  useOutfitToast = ElMessage({ type: 'success', message: '已穿上造型「' + name + '」', duration: 1200 })
}

async function useOutfit(o) {
  if (!o) return
  try {
    const d = await callGet('/user/wardrobe_outfit', { outfit_id: o.outfit_id })
    if (await applyOutfitPayload(d.outfit.payload)) {
      activeOutfitId.value = o.outfit_id
      toastUseOutfit(d.outfit.name)
    }
  } catch (e) {
    notifyError(e)
  }
}

async function setDefault(outfitId) {
  if (!outfitId) return
  try {
    await callPost('/user/wardrobe_default', { outfit_id: outfitId })
    ElMessage.success('已设为默认造型')
    saveDlg.isDefault = true
    if (detail.data && detail.data.outfit_id === outfitId) detail.data.is_default = 1
    loadOutfits(wd.page)
  } catch (e) {
    notifyError(e)
  }
}

async function removeOutfit(o) {
  if (!o) return
  try {
    await ElMessageBox.confirm(`确定删除造型「${o.name}」吗？`, '删除造型', {
      type: 'warning', confirmButtonText: '删除', cancelButtonText: '取消'
    })
  } catch (e) {
    return
  }
  try {
    await callPost('/user/wardrobe_delete', { outfit_id: o.outfit_id })
    ElMessage.success('已删除')
    if (detail.data && detail.data.outfit_id === o.outfit_id) detail.open = false
    loadOutfits(wd.page)
    if (wardrobeOpen.value) loadCategories().catch(() => {})
  } catch (e) {
    notifyError(e)
  }
}

async function shareOutfit(o) {
  if (!o) return
  try {
    const d = await callPost('/user/wardrobe_share', { outfit_id: o.outfit_id })
    const url = location.origin + (IS_JP ? '/equip_preview_jp' : '/equip_preview') + '?outfit=' + d.share_code
    let copied = false
    try {
      await navigator.clipboard.writeText(url)
      copied = true
    } catch (e) {
      copied = false
    }
    if (copied) {
      ElMessage.success('分享链接已复制，好友打开会自动穿上这套造型')
    } else {
      await ElMessageBox.alert(url, '分享链接（请手动复制）')
    }
  } catch (e) {
    if (e === 'cancel' || e === 'close') return
    notifyError(e)
  }
}

// 复制结果统一提示：同名分类改名、目标服缺失的装备
async function showCopyResult(d, target) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
  const cats = d.categories || []
  ElMessage.success(`已复制 ${d.copied}/${d.total} 个造型到${target}衣橱` + (cats.length ? `，并新建 ${cats.length} 个分类` : ''))
  const renamedCats = cats.filter((c) => c.saved_name && c.saved_name !== c.name)
  if (renamedCats.length) {
    await ElMessageBox.alert(
      `${target}衣橱里已有同名分类，以下分类复制时已自动改名：<br><b>${renamedCats.map((c) => `${esc(c.name)} → ${esc(c.saved_name)}`).join('<br>')}</b>`,
      '同名分类已自动改名',
      { dangerouslyUseHTMLString: true, confirmButtonText: '知道了' }
    )
  }
  const skipped = d.skipped || []
  if (skipped.length) {
    await ElMessageBox.alert(
      `以下装备在${target}没有找到对应款式，已跳过：<br><b>${skipped.map(esc).join('、')}</b>`,
      '部分装备未能复制',
      { dangerouslyUseHTMLString: true, confirmButtonText: '知道了' }
    )
  }
}

// 把整个衣橱复制到另一个服务器：目标衣橱独立新增全部造型，装备按目标服务器同款重新映射
async function copyWardrobe() {
  const target = IS_JP ? '国服' : '日服'
  const source = IS_JP ? '日服' : '国服'
  if (!outfitsTotal.value) {
    ElMessage.warning('当前衣橱还没有造型，无需复制')
    return
  }
  try {
    await ElMessageBox.confirm(
      `<div>
        <p style="margin:0 0 6px">将把<b>${source}衣橱</b>里的<b>全部 ${outfitsTotal.value} 个造型</b>复制到<b>${target}衣橱</b>（不受当前搜索、筛选影响）。</p>
        <p style="margin:0 0 6px">· 两个衣橱互相独立，复制会在${target}衣橱<b>新增</b>这些造型，${source}衣橱里的造型不受影响。</p>
        <p style="margin:0 0 6px">· 造型里的装备会自动换成${target}的同款模型，${target}没有对应款式的装备会跳过并提示。</p>
        <p style="margin:0">· 造型所属分类会一并复制：${target}没有同名分类时沿用原名，已有同名分类时新建为「原名（复制）」，造型名保持原样，不会覆盖已有造型。</p>
      </div>`,
      `复制衣橱到${target}`,
      { confirmButtonText: '开始复制', cancelButtonText: '取消', type: 'warning', dangerouslyUseHTMLString: true }
    )
  } catch (e) {
    return
  }
  const loading = ElMessage({ type: 'info', message: `正在复制到${target}衣橱…`, duration: 0 })
  try {
    const d = await callPost('/user/wardrobe_copy', { server: WARDROBE_SERVER })
    loading.close()
    if (!d.total) {
      ElMessage.warning('当前衣橱还没有造型，无需复制')
      return
    }
    await showCopyResult(d, target)
    // 复制目标是另一个服务器的衣橱，当前列表无需刷新
  } catch (e) {
    loading.close()
    notifyError(e)
  }
}

// 批量操作：把勾选的造型复制到另一个服务器的衣橱
async function copySelectedOutfits() {
  const ids = wdSelected.value.slice()
  if (!ids.length) return
  const target = IS_JP ? '国服' : '日服'
  try {
    await ElMessageBox.confirm(
      `将把选中的 ${ids.length} 个造型复制到${target}衣橱（在${target}衣橱新增，当前衣橱不受影响），是否继续？`,
      `复制到${target}`,
      { confirmButtonText: '开始复制', cancelButtonText: '取消', type: 'warning' }
    )
  } catch (e) {
    return
  }
  const loading = ElMessage({ type: 'info', message: `正在复制到${target}衣橱…`, duration: 0 })
  try {
    const d = await callPost('/user/wardrobe_copy', { server: WARDROBE_SERVER, outfit_ids: ids })
    loading.close()
    if (!d.total) {
      ElMessage.warning('所选造型已不存在，请刷新后重试')
      return
    }
    await showCopyResult(d, target)
    wdSelected.value = []
    wdSelecting.value = false
  } catch (e) {
    loading.close()
    notifyError(e)
  }
}

async function openDetail(o) {
  if (!o) return
  try {
    const d = await callGet('/user/wardrobe_outfit', { outfit_id: o.outfit_id })
    detail.data = d.outfit
    detail.open = true
  } catch (e) {
    notifyError(e)
  }
}
// 分享链接 ?outfit=分享码：等 3D 脚本就绪后自动穿戴
async function applySharedOutfit() {
  const code = new URLSearchParams(location.search).get('outfit')
  if (!code) return
  let waited = 0
  while (!window.EQUIP_OUTFIT && waited < 15000) {
    await new Promise((r) => setTimeout(r, 200))
    waited += 200
  }
  if (!window.EQUIP_OUTFIT) return
  try {
    const d = await callGet('/user/wardrobe_shared', { share_code: code })
    if (await applyOutfitPayload(d.outfit.payload)) {
      ElMessage.success('已自动穿上分享的造型「' + d.outfit.name + '」')
    }
  } catch (e) {
    notifyError(e)
  }
}

onMounted(async () => {
  window.__equipBusy = (t) => {
    busyText.value = t || ''
  }
  window.__equipDecrypt = decryptModel
  try {
    // 装备列表按分页由接口提供；套装信息在点击装备时按需查询
    // 接口需要登录：走项目统一的 request 实例，自动带 token 并处理过期刷新
    window.EQUIP_DATA = { items: [] }
    window.EQUIP_API = {
      list: async (params) => {
        const res = await get(IS_JP ? '/equip_preview_jp/list' : '/equip_preview/list', params)
        // 这两个接口直接返回 { items, total } 等原始结构，没有再包一层 data
        return (res && res.data) || {}
      },
      // 套装定义两服共用（装备 ID 一致），日服只是换用日服装备表取详情
      set: async (equipId) => {
        const res = await get(IS_JP ? '/equip_preview_jp/set' : '/equip_preview/set', { equip_id: equipId })
        return (res && res.data) || {}
      },
      // 点赞 / 取消点赞，返回 { liked, likes }
      like: async (equipId, action) => {
        const res = await post(IS_JP ? '/equip_preview_jp/like' : '/equip_preview/like', {
          server: IS_JP ? 'jp' : 'cn',
          equip_id: equipId,
          action: action || 'like'
        })
        return (res && res.data) || {}
      }
    }
    if (!loading) {
      loading = SCRIPTS.reduce((p, src) => p.then(() => loadScript(src)), Promise.resolve())
    }
    await loading
    if (disposed) return
    cleanup = window.mountEquipPreview ? window.mountEquipPreview() : null
    // 分享链接：?outfit=分享码，脚本就绪后自动穿上对应装备
    applySharedOutfit()
  } catch (e) {
    // 资源加载失败时不阻塞页面其它功能
  } finally {
    viewerReady.value = true
  }
})

onBeforeUnmount(() => {
  disposed = true
  clearTimeout(wdTimer)
  delete window.__equipBusy
  delete window.__equipDecrypt
  if (cleanup) cleanup()
  cleanup = null
})
</script>
<style lang="scss">
.equip_preview_page {
	position: fixed;
	top: 60px;
	right: 0;
	bottom: 0;
	left: var(--fez-nav-width, 200px);
	z-index: 2
}

/* 3D 脚本加载期间的整页骨架屏 */
.eq_sk {
	position: fixed;
	top: 60px;
	right: 0;
	bottom: 0;
	left: var(--fez-nav-width, 200px);
	z-index: 20;
	overflow: hidden;
	background: #f7f8fb
}

.equip_preview_page {

		& {
			--bg: #f4f3ef;
			--fg: #1d1d1f;
			--mut: #6b6b70;
			--line: #dcdad3;
			--card: #fff;
			--acc: #2f5d8a;
			--acc2: #a33b62;
			--warn: #9a4d00;
			--stage: #3d4049
		}

		/* 与 FE 前台保持一致的字体栈 */
		&, button, input, select, textarea {
			font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
			-webkit-font-smoothing: antialiased;
			-moz-osx-font-smoothing: grayscale
		}

		@media (prefers-color-scheme:dark) {
			& {
				--bg: #18181a;
				--fg: #ececee;
				--mut: #9a9aa0;
				--line: #303035;
				--card: #222225;
				--acc: #8ab4e0;
				--acc2: #e59ab8;
				--warn: #f0b35a;
				--stage: #2c2e35
			}
		}

		* {
			box-sizing: border-box
		}

		&, button, input, select, textarea {
			font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
			-webkit-font-smoothing: antialiased;
			-moz-osx-font-smoothing: grayscale
		}

		& {
			margin: 0;
			/* 高度由 position:fixed 的 top/bottom 决定，不能再设 height:100%，否则会超出窗口 */
			overflow: hidden;
			background: var(--bg);
			color: var(--fg);
			font-size: 14px;
			line-height: 1.5
		}

		::-webkit-scrollbar {
			width: 10px;
			height: 10px
		}

		::-webkit-scrollbar-button {
			display: none;
			width: 0;
			height: 0
		}

		::-webkit-scrollbar-track {
			background: color-mix(in srgb, var(--fg) 8%, transparent);
			border-radius: 5px
		}

		::-webkit-scrollbar-thumb {
			background: color-mix(in srgb, var(--fg) 32%, transparent);
			border-radius: 5px;
			border: 2px solid transparent;
			background-clip: padding-box
		}

		::-webkit-scrollbar-thumb:hover {
			background: color-mix(in srgb, var(--fg) 48%, transparent);
			background-clip: padding-box
		}

		.equip_preview {
			display: grid;
			grid-template-columns: 300px 1fr 340px;
			height: 100%
		}

		.pane {
			overflow: auto;
			min-height: 0;
			min-width: 0;
			padding: 12px;
			border-right: 1px solid var(--line)
		}

		#right {
			border-right: none;
			border-left: 1px solid var(--line);
			display: flex;
			flex-direction: column;
			padding: 0
		}

		h1 {
			font-size: 16px;
			margin: 0 0 8px
		}

		h2 {
			font-size: 13px;
			margin: 14px 0 6px;
			color: var(--mut);
			font-weight: 600
		}

		.seg {
			display: flex;
			border: 1px solid var(--line);
			border-radius: 8px;
			overflow: hidden
		}

		.seg button {
			flex: 1;
			padding: 6px 4px;
			border: none;
			background: var(--card);
			color: var(--fg);
			font: inherit;
			cursor: pointer;
			transition: background-color .18s ease, color .18s ease
		}

		.seg button+button {
			border-left: 1px solid var(--line)
		}

		.seg button:hover {
			background: color-mix(in srgb, var(--acc) 12%, var(--card))
		}

		.seg button.on {
			background: var(--acc);
			color: #fff
		}

		.seg button.on:hover {
			background: color-mix(in srgb, var(--acc) 88%, #fff)
		}

		.btn {
			padding: 6px 10px;
			border-radius: 7px;
			border: 1px solid var(--acc);
			background: none;
			color: var(--acc);
			font: inherit;
			cursor: pointer;
			transition: background-color .18s ease, border-color .18s ease, color .18s ease, box-shadow .18s ease
		}

		.btn:hover {
			background: color-mix(in srgb, var(--acc) 14%, transparent);
			box-shadow: 0 4px 10px color-mix(in srgb, var(--acc) 28%, transparent)
		}

		.btn:active {
			box-shadow: none
		}

		.btn:disabled {
			box-shadow: none
		}

		.btn.fill {
			background: var(--acc);
			color: #fff
		}

		.btn.fill:hover {
			background: color-mix(in srgb, var(--acc) 84%, #fff);
			border-color: color-mix(in srgb, var(--acc) 84%, #fff);
			box-shadow: 0 4px 12px color-mix(in srgb, var(--acc) 38%, transparent)
		}

		.btn.fill:active {
			background: color-mix(in srgb, var(--acc) 92%, #000)
		}

		.btn.sm {
			padding: 2px 8px;
			font-size: 12px
		}

		.btn.sm.on {
			background: var(--acc);
			border-color: var(--acc);
			color: #fff
		}

		.row.looks {
			display: grid;
			grid-template-columns: auto minmax(0, 1fr) auto minmax(0, 1fr);
			gap: 6px;
			width: 100%
		}

		.row.looks select {
			width: 100%;
			min-width: 0
		}

		.row.poses {
			display: grid;
			grid-template-columns: auto repeat(4, minmax(0, 1fr));
			gap: 6px;
			width: 100%
		}

		h2.fold {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 8px;
			cursor: pointer;
			user-select: none
		}

		.chev {
			width: 24px;
			height: 22px;
			display: inline-flex;
			align-items: center;
			justify-content: center;
			padding: 0;
			border: 1px solid var(--line);
			border-radius: 6px;
			background: var(--card);
			color: var(--fg);
			cursor: pointer;
			transition: background-color .18s ease, border-color .18s ease
		}

		.chev svg {
			width: 14px;
			height: 14px;
			display: block;
			transform: rotate(180deg);
			transition: transform .25s ease
		}

		.chev:hover {
			background: color-mix(in srgb, var(--acc) 14%, var(--card));
			border-color: var(--acc)
		}

		.chev.closed svg {
			transform: rotate(0)
		}

		#roleBody.closed {
			display: none
		}

		.frow {
			display: flex;
			align-items: center;
			flex-wrap: nowrap;
			gap: 8px;
			margin-top: 6px
		}

		.frow select {
			flex: 0 1 auto;
			min-width: 0
		}

		.chk {
			display: inline-block;
			line-height: 33px;
			height: 33px;
			font-size: 12.5px;
			white-space: nowrap;
			vertical-align: middle;
			cursor: pointer
		}

		#search .chk input {
			appearance: none;
			-webkit-appearance: none;
			width: 14px;
			height: 14px;
			margin: 0 4px 0 0;
			padding: 0;
			border: 1.5px solid var(--line);
			border-radius: 3px;
			background: var(--card);
			vertical-align: -2px;
			cursor: pointer
		}

		#search .chk input:checked {
			border-color: var(--acc);
			background-color: var(--acc);
			background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.5 2.4 4.7-5.1' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
			background-repeat: no-repeat;
			background-position: center;
			background-size: 12px 12px
		}

		.btn.block {
			display: block;
			width: 100%;
			margin: 10px 0;
			padding: 6px 10px;
			border-radius: 9px;
			border: 1px solid var(--line);
			background: var(--card);
			color: var(--fg);
			font-size: 13px;
			line-height: 21px;
			text-align: center
		}

		.btn.block:hover {
			background: color-mix(in srgb, var(--acc) 12%, var(--card));
			border-color: var(--acc)
		}


		.src {
			border: 1px solid var(--line);
			border-radius: 8px;
			padding: 8px;
			margin: 6px 0;
			background: var(--card);
			font-size: 12.5px
		}

		.src .st {
			color: var(--mut);
			margin: 4px 0
		}

		.src .st.ok {
			color: #2f7d4a
		}

		.src .st.ng {
			color: var(--warn)
		}

		.slot {
			display: grid;
			grid-template-columns: 62px 1fr auto;
			gap: 6px;
			align-items: center;
			padding: 5px 0;
			border-bottom: 1px dashed var(--line);
			font-size: 13px
		}

		.slot .lb {
			color: var(--mut);
			font-size: 12px
		}

		.slot .nm {
			word-break: break-all
		}

		.slot .nm.empty {
			color: var(--mut)
		}

		.x {
			border: none;
			background: none;
			color: var(--mut);
			cursor: pointer;
			font-size: 15px;
			padding: 0 4px
		}

		.x:hover {
			color: var(--acc2)
		}

		select {
			padding: 4px 28px 4px 8px;
			border: 1px solid var(--line);
			border-radius: 6px;
			background-color: var(--card);
			background-image: url("data:image/svg+xml;charset=utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' fill='none' stroke='%23888c93' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
			background-repeat: no-repeat;
			background-position: right 9px center;
			background-size: 10px 6px;
			color: var(--fg);
			font: inherit;
			font-size: 12.5px;
			appearance: none;
			-webkit-appearance: none
		}

		.row {
			display: flex;
			gap: 6px;
			align-items: center;
			flex-wrap: wrap;
			margin: 4px 0
		}

		#stagewrap {
			position: relative;
			min-height: 0;
			min-width: 0;
			overflow: hidden;
			background: var(--stage)
		}

		#cv {
			display: block;
			width: 100%;
			height: 100%;
			cursor: grab
		}

		#msg {
			position: absolute;
			left: 12px;
			top: 10px;
			right: 12px;
			color: #fff;
			font-size: 13px;
			text-shadow: 0 1px 2px #000;
			pointer-events: none
		}

		/* 读取/解析时的加载提示（Element Plus Loading 图标） */
		.eq-busy {
			position: absolute;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 8px 14px;
			border-radius: 20px;
			background: rgba(0, 0, 0, 0.55);
			color: #fff;
			font-size: 13px;
			pointer-events: none;
			z-index: 5;

			.el-icon {
				font-size: 16px;
			}
		}

		#hint {
			position: absolute;
			left: 12px;
			bottom: 8px;
			color: #d8d9de;
			font-size: 12px;
			text-shadow: 0 1px 2px #000;
			pointer-events: none
		}

		#tools {
			position: absolute;
			right: 10px;
			bottom: 8px;
			display: flex;
			gap: 6px
		}

		#tools button {
			background: rgba(0, 0, 0, .45);
			color: #fff;
			border: 1px solid rgba(255, 255, 255, .35);
			border-radius: 6px;
			padding: 4px 9px;
			font: inherit;
			font-size: 12px;
			cursor: pointer;
			transition: background-color .18s ease, border-color .18s ease, box-shadow .18s ease
		}

		#tools button:hover {
			background: rgba(0, 0, 0, .68);
			border-color: rgba(255, 255, 255, .8);
			box-shadow: 0 4px 12px rgba(0, 0, 0, .35)
		}

		#tools button:active {
			box-shadow: none
		}

		.sw {
			width: 20px;
			height: 20px;
			border-radius: 5px;
			border: 1px solid var(--line);
			cursor: pointer;
			display: inline-block;
			vertical-align: middle
		}

		#search {
			padding: 10px;
			border-bottom: 1px solid var(--line)
		}

		#search #q {
			width: 100%;
			padding: 7px 9px;
			border: 1px solid var(--line);
			border-radius: 8px;
			background: var(--card);
			color: var(--fg);
			font: inherit
		}

		#search .qrow {
			display: flex;
			align-items: center;
			gap: 6px
		}

		#search .qrow #q {
			flex: 1;
			min-width: 0;
			width: auto
		}

		/* 搜索方式互斥切换：装备名（模糊）/ ID（精准定位） */
		.qmode {
			display: flex;
			flex: 0 0 auto;
			overflow: hidden;
			border: 1px solid var(--line);
			border-radius: 8px
		}

		.qmode button {
			padding: 7px 8px;
			font: inherit;
			font-size: 12px;
			color: var(--mut);
			cursor: pointer;
			background: var(--card);
			border: 0
		}

		.qmode button + button {
			border-left: 1px solid var(--line)
		}

		.qmode button.on {
			color: #fff;
			background: var(--acc)
		}

		.cntrow {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 8px;
			padding: 4px 10px
		}

		.cntrow .cnt {
			padding: 0
		}

		.cnt-tip {
			font-size: 11.5px;
			color: var(--mut)
		}

		#res {
			flex: 1;
			min-height: 0;
			overflow: auto
		}

		/* 列表底部的「加载中 / 已经到底」提示 */
		.res-foot {
			display: flex;
			align-items: center;
			justify-content: center;
			gap: 6px;
			padding: 14px 0;
			font-size: 12px;
			color: var(--mut);

			&.done {
				opacity: 0.75
			}

			.res-spin {
				font-size: 14px;
				animation: res-spin 0.9s linear infinite
			}
		}

		.res-empty {
			padding: 24px 10px;
			text-align: center;
			font-size: 12px;
			color: var(--mut)
		}

		@keyframes res-spin {
			to {
				transform: rotate(360deg)
			}
		}

		.it {
			position: relative;
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 6px 10px;
			border-bottom: 1px solid var(--line);
			cursor: pointer
		}

		/* 装备 ID 显示在类型（部位）左边 */
		.it .eid {
			display: inline-block;
			margin-right: 5px;
			padding: 0 4px;
			border: 1px solid var(--line);
			border-radius: 4px;
			font-size: 11px;
			line-height: 15px;
			font-variant-numeric: tabular-nums;
			color: var(--mut)
		}

		/* 点赞：右上角按钮 + 右侧数量 */
		.it .lk {
			position: absolute;
			top: 5px;
			right: 8px;
			display: flex;
			align-items: center;
			gap: 4px;
			z-index: 1
		}

		.it .lk-btn {
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: 21px;
			height: 21px;
			padding: 0;
			border: 1px solid var(--line);
			border-radius: 50%;
			background: var(--card);
			color: var(--mut);
			cursor: pointer;
			transition: color .15s, border-color .15s
		}

		.it .lk-btn svg {
			display: block
		}

		.it .lk-btn svg path {
			fill: transparent
		}

		.it .lk-btn:hover {
			color: #e0245e;
			border-color: #e0245e
		}

		.it .lk-btn.on {
			color: #e0245e;
			border-color: #e0245e
		}

		.it .lk-btn.on svg path {
			fill: currentColor
		}

		.it .lk-n {
			min-width: 10px;
			font-size: 11.5px;
			line-height: 1;
			color: var(--mut);
			font-variant-numeric: tabular-nums
		}

		/* 给右上角点赞控件留出空间，避免遮挡装备名 */
		.it .txt {
			flex: 1;
			min-width: 0;
			padding-right: 52px
		}

		/* 装备小图标：由本地客户端 Icon 目录解码而来，缺图标时不占位 */
		.it .ico {
			flex: 0 0 auto;
			width: 26px;
			height: 52px;
			border-radius: 4px;
			background-color: rgba(128, 138, 152, .12);
			background-repeat: no-repeat;
			background-position: center;
			background-size: contain;
			image-rendering: pixelated
		}

		.it:hover {
			background: var(--card)
		}

		.it .a {
			font-weight: 600
		}

		.it .a .ja {
			font-weight: 400;
			font-size: 12px;
			color: var(--mut);
			margin-left: 4px
		}

		.it .b {
			font-size: 12px;
			color: var(--mut)
		}

		.it .zh {
			font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif
		}

		.it .set {
			font-size: 11px;
			color: var(--acc);
			border: 1px solid var(--acc);
			border-radius: 4px;
			padding: 0 4px;
			margin-left: 4px
		}

		.it .b .btn.sm {
			margin-left: 8px;
			transition: background .15s ease, color .15s ease, border-color .15s ease, box-shadow .18s ease
		}

		.it .b .btn.sm:hover {
			background: var(--acc);
			color: #fff;
			border-color: var(--acc)
		}

		.it.on {
			background: color-mix(in srgb, var(--acc) 14%, transparent)
		}

		/* ID 精准查找命中的装备：高亮并定位到可视区域 */
		.it.hl {
			background: color-mix(in srgb, var(--acc2) 16%, transparent);
			box-shadow: inset 3px 0 0 var(--acc2)
		}

		.cnt {
			font-size: 12px;
			color: var(--mut);
			padding: 4px 10px
		}

		.note {
			font-size: 11.5px;
			color: var(--mut);
			margin-top: 10px;
			line-height: 1.6
		}

		/* ---------- 保存造型 / 我的衣橱 ---------- */
		.eq-wd-acts {
			display: flex;
			gap: 8px;
			padding: 10px 10px 0
		}

		.eq-wd-acts .btn {
			flex: 1;
			text-align: center
		}

		.btn.danger {
			border-color: var(--acc2);
			color: var(--acc2)
		}

		.btn.danger:hover {
			background: color-mix(in srgb, var(--acc2) 14%, transparent);
			box-shadow: 0 4px 10px color-mix(in srgb, var(--acc2) 28%, transparent)
		}

		.wd-overlay {
			position: absolute;
			inset: 0;
			z-index: 40;
			display: flex;
			flex-direction: column;
			background: var(--bg);
			color: var(--fg)
		}

		.wd-head {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 10px;
			padding: 10px 14px;
			border-bottom: 1px solid var(--line)
		}

		.wd-title {
			font-size: 16px;
			font-weight: 600
		}

		.wd-title .wd-sub {
			font-size: 12px;
			font-weight: 400;
			color: var(--mut);
			margin-left: 6px
		}

		.wd-head-ops {
			display: flex;
			gap: 8px
		}

		.wd-body {
			flex: 1;
			min-height: 0;
			display: grid;
			grid-template-columns: minmax(0, 1fr) 400px
		}

		.wd-stage {
			position: relative;
			min-width: 0;
			min-height: 0;
			overflow: hidden;
			background: var(--stage)
		}

		.wd-stage #stagewrap {
			width: 100%;
			height: 100%
		}

		.wd-side {
			display: flex;
			flex-direction: column;
			min-height: 0;
			border-left: 1px solid var(--line)
		}

		.wd-search {
			padding: 10px;
			border-bottom: 1px solid var(--line)
		}

		.wd-search input {
			width: 100%;
			padding: 7px 9px;
			border: 1px solid var(--line);
			border-radius: 8px;
			background: var(--card);
			color: var(--fg);
			font: inherit
		}

		.wd-filters {
			display: flex;
			flex-wrap: wrap;
			gap: 6px;
			margin-top: 6px
		}

		.wd-filters select {
			flex: 1 1 96px;
			min-width: 0
		}

		/* 性别定宽 110px，排序在默认基础上略宽 */
		.wd-filters select.wd-sex {
			flex: 0 0 110px
		}

		.wd-filters select.wd-sort {
			flex: 1.1 1 106px
		}

		.wd-cnt {
			display: flex;
			align-items: center;
			justify-content: space-between;
			gap: 8px;
			padding: 6px 12px;
			font-size: 12px;
			color: var(--mut)
		}

		.wd-cnt-ops {
			display: flex;
			align-items: center;
			gap: 6px
		}

		/* 批量操作按钮：固定在「操作」按钮下方、列表上方，居左排列 */
		.wd-batch {
			display: flex;
			align-items: center;
			justify-content: flex-start;
			gap: 8px;
			padding: 0 12px 8px;
			border-bottom: 1px solid var(--line)
		}

		.wd-batch .btn:disabled {
			opacity: .5;
			cursor: not-allowed
		}

		.wd-list {
			flex: 1;
			min-height: 0;
			overflow: auto
		}

		/* 简易列表：一行两列 */
		.wd-list.wd-grid {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			align-content: start;
			gap: 6px;
			padding: 0 10px 10px
		}

		.wd-cell {
			display: flex;
			align-items: center;
			gap: 6px;
			min-width: 0;
			padding: 7px 9px;
			border: 1px solid var(--line);
			border-radius: 7px;
			background: var(--card);
			font-size: 12.5px;
			white-space: nowrap;
			overflow: hidden;
			cursor: pointer;
			transition: background-color .18s ease, border-color .18s ease
		}

		/* 名称居左、分类居右，各自限宽，超出各自省略 */
		.wd-cell .nm {
			flex: 1 1 auto;
			min-width: 0;
			max-width: 64%;
			text-align: left;
			overflow: hidden;
			text-overflow: ellipsis
		}

		.wd-cell .cat {
			flex: 0 1 auto;
			min-width: 0;
			max-width: 36%;
			margin-left: auto;
			text-align: right;
			overflow: hidden;
			text-overflow: ellipsis;
			color: var(--mut)
		}

		.wd-cell:hover {
			background: color-mix(in srgb, var(--acc) 10%, var(--card));
			border-color: var(--acc)
		}

		/* 当前正在穿着的造型 */
		.wd-cell.active {
			background: color-mix(in srgb, var(--acc) 20%, var(--card));
			border-color: var(--acc);
			box-shadow: inset 0 0 0 1px var(--acc)
		}

		.wd-cell.active .nm {
			color: var(--acc)
		}

		/* 列表批量操作：勾选框只做展示，点击整行切换勾选 */
		.wd-cell .ck,
		.wd-item .ck {
			flex: 0 0 auto;
			width: 13px;
			height: 13px;
			margin: 0;
			accent-color: var(--acc);
			pointer-events: none
		}

		.wd-cell.sel,
		.wd-cell.sel:hover {
			background: color-mix(in srgb, var(--acc) 14%, var(--card));
			border-color: var(--acc)
		}

		.wd-item.sel,
		.wd-item.sel:hover {
			background: color-mix(in srgb, var(--acc) 14%, var(--card))
		}

		/* 简易列表右键操作窗口 */
		.wd-ops-mask {
			position: fixed;
			inset: 0;
			z-index: 60
		}

		.wd-ops-pop {
			position: fixed;
			z-index: 61;
			width: 160px;
			padding: 8px;
			display: flex;
			flex-direction: column;
			gap: 6px;
			background: var(--card);
			border: 1px solid var(--line);
			border-radius: 8px;
			box-shadow: 0 8px 24px rgba(0, 0, 0, .18)
		}

		.wd-ops-pop .t {
			font-size: 12px;
			color: var(--mut);
			padding: 0 2px 2px;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis
		}

		.wd-ops-pop .btn {
			text-align: center
		}

		.wd-item {
			padding: 10px 12px;
			border-bottom: 1px solid var(--line);
			cursor: pointer
		}

		.wd-item:hover {
			background: var(--card)
		}

		/* 当前正在穿着的造型 */
		.wd-item.active {
			background: color-mix(in srgb, var(--acc) 12%, transparent);
			box-shadow: inset 3px 0 0 var(--acc)
		}

		.wd-item.active:hover {
			background: color-mix(in srgb, var(--acc) 16%, transparent)
		}

		.wd-item.active .nm {
			color: var(--acc)
		}

		.wd-item-head {
			display: flex;
			align-items: center;
			gap: 6px;
			font-weight: 600
		}

		.wd-item-head .nm {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap
		}

		.wd-item-head .badge {
			flex: 0 0 auto;
			font-size: 11px;
			font-weight: 400;
			color: #fff;
			background: var(--acc);
			border-radius: 4px;
			padding: 0 4px
		}

		.wd-item-head .cat {
			margin-left: auto;
			flex: 0 0 auto;
			font-size: 11px;
			font-weight: 400;
			color: var(--mut)
		}

		/* 造型点赞按钮：放在造型名/分类右侧 */
		.wd-like {
			flex: 0 0 auto;
			display: inline-flex;
			align-items: center;
			justify-content: center;
			width: 22px;
			height: 22px;
			padding: 0;
			border: 0;
			border-radius: 50%;
			background: transparent;
			color: #b6bcc8;
			cursor: pointer;
			transition: color .15s, background .15s
		}

		.wd-like svg {
			width: 14px;
			height: 14px;
			fill: none;
			stroke: currentColor;
			stroke-width: 1.4;
			stroke-linejoin: round
		}

		.wd-like.on,
		.wd-like:hover {
			color: #e91e63
		}

		.wd-like:hover {
			background: rgba(233, 30, 99, .1)
		}

		.wd-like.on svg {
			fill: currentColor
		}

		.wd-like:disabled {
			opacity: .5;
			cursor: default
		}

		.wd-item-sub {
			font-size: 12px;
			color: var(--mut);
			margin-top: 2px
		}

		/* 备注过长时最多显示两行，超出省略，完整内容在详情/修改弹窗查看 */
		.wd-item-remark {
			font-size: 12px;
			color: var(--mut);
			margin-top: 2px;
			display: -webkit-box;
			-webkit-box-orient: vertical;
			-webkit-line-clamp: 2;
			overflow: hidden;
			max-height: 2.9em
		}

		.wd-item-eq {
			font-size: 12px;
			color: var(--mut);
			margin-top: 2px;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap
		}

		.wd-item-ops {
			display: flex;
			flex-wrap: wrap;
			gap: 6px;
			margin-top: 8px
		}

		.wd-item-ops .btn:disabled {
			opacity: .45;
			cursor: default
		}

		.wd-empty {
			padding: 30px 14px;
			text-align: center;
			font-size: 12.5px;
			color: var(--mut)
		}

		/* ---------- 衣橱弹窗内容（el-dialog 渲染在本页容器内） ---------- */
		.wd-form>label:not(.el-checkbox) {
			display: block;
			font-size: 12.5px;
			color: var(--mut);
			margin: 10px 0 4px
		}

		.wd-form>label:first-child {
			margin-top: 0
		}

		.wd-form-tip {
			font-size: 11.5px;
			color: var(--mut);
			margin-top: 10px;
			line-height: 1.6
		}

		.wd-tip {
			font-size: 13px;
			line-height: 1.8;
			margin-bottom: 14px
		}

		.wd-tip b {
			color: var(--acc)
		}

		.wd-cat-new {
			display: flex;
			gap: 8px;
			margin-bottom: 10px
		}

		.wd-cat-list {
			max-height: 320px;
			overflow: auto;
			border: 1px solid var(--line);
			border-radius: 8px
		}

		.wd-cat-row {
			display: flex;
			align-items: center;
			gap: 8px;
			padding: 8px 10px;
			border-bottom: 1px solid var(--line)
		}

		.wd-cat-row:last-child {
			border-bottom: none
		}

		.wd-cat-row .nm {
			flex: 1;
			min-width: 0;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap
		}

		.wd-cat-row .cnt {
			font-size: 12px;
			color: var(--mut)
		}

		.wd-detail .row {
			display: flex;
			gap: 10px;
			padding: 6px 0;
			font-size: 13px;
			border-bottom: 1px dashed var(--line)
		}

		.wd-detail .row>span:first-child {
			flex: 0 0 76px;
			color: var(--mut)
		}

		.wd-detail .tags {
			display: flex;
			flex-wrap: wrap;
			gap: 6px
		}

		/* 基础设置强制一行显示 */
		.wd-detail .tags.nowrap {
			flex-wrap: nowrap;
			overflow-x: auto;
			scrollbar-width: none
		}

		.wd-detail .tags.nowrap::-webkit-scrollbar {
			display: none
		}

		.wd-detail .tags.nowrap .tag {
			white-space: nowrap;
			flex: none
		}

		/* 详情弹窗不超出浏览器窗口 */
		.el-dialog.wd-detail-dlg {
			max-width: calc(100vw - 24px)
		}

		.wd-detail .tag {
			font-size: 12px;
			padding: 0 6px;
			border: 1px solid var(--line);
			border-radius: 4px
		}

		.wd-detail .empty {
			color: var(--mut)
		}

		@media (max-width:980px) {
			.equip_preview {
				grid-template-columns: 1fr;
				grid-template-rows: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
				height: 100%
			}

			.pane {
				border-right: none;
				border-bottom: 1px solid var(--line)
			}

			#right {
				height: auto
			}
		}

}

/* ---------- 移动端（参照宠物预览） ---------- */
@media screen and (max-width: 800px) {
	.equip_preview_body .left_nav_bar,
	.equip_preview_body .rb-qq-btn,
	.equip_preview_body .rb-qqcode {
		display: none !important
	}

	.equip_preview_page {
		top: 3rem;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 1000;
		font-size: 13px;
		/* 整页可滚动：列表给足高度后，下方内容滑出来 */
		overflow-y: auto;
		overscroll-behavior: contain;
		-webkit-overflow-scrolling: touch
	}

	/* 用 .equip_preview_page 提权，压过 980px 断点里带父级的 1fr 均分规则 */
	.equip_preview_page .equip_preview {
		grid-template-columns: 1fr;
		/* 行顺序对应 DOM：模型控件 / 3D 舞台 / 装备列表。
		   列表必须给定高度，"auto"会让 #res 撑满内容高度，导致内部无法滚动：
		   虚拟列表失效（整表渲染）+ 触底分页失效 + 自动续载死循环。 */
		grid-template-rows: 28vh 68vh minmax(0, 70vh);
		height: auto;
		min-height: 100%
	}

	.equip_preview_page #right {
		height: 70vh;
		min-height: 0
	}

	.equip_preview_page .pane {
		padding: 10px 12px
	}

	.equip_preview_page #hint {
		display: none
	}

	.equip_preview_page #tools {
		flex-wrap: wrap;
		gap: 6px
	}

	.equip_preview_page #tools button {
		padding: 4px 8px
	}

	.equip_preview_page #search input[type="search"] {
		font-size: 13px
	}

	/* 衣橱：窄屏改为上下排列（上模型，下列表） */
	.equip_preview_page .wd-body {
		grid-template-columns: 1fr;
		grid-template-rows: minmax(0, 0.9fr) minmax(0, 1.1fr)
	}

	.equip_preview_page .wd-side {
		border-left: none;
		border-top: 1px solid var(--line)
	}
}
</style>

