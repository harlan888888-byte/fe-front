﻿﻿﻿<template>
<div class="equip_preview_page">
	<div class="equip_preview">
		<div class="pane" id="left">
			<h1>{{ IS_JP ? '装备预览（日服）' : '装备预览' }}</h1>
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
			<div id="search"><input type="search" id="q" placeholder="搜索装备名">
				<div class="frow"><select id="slotF"></select><label class="chk"><input type="checkbox" id="sexOnly" checked>当前性别</label></div>
			</div>
			<div class="cnt" id="cnt"></div>
			<div id="res"></div>
		</div>
	</div>
	<input type="file" id="dirIn" webkitdirectory multiple style="display:none">
</div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import CryptoJS from 'crypto-js'
import { get } from '@/utils/request'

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
const VIEWER_VER = '20261127f'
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
      `${BASE}static/equip_assets/equip.viewer.js?v=${VIEWER_VER}`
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
      }
    }
    if (!loading) {
      loading = SCRIPTS.reduce((p, src) => p.then(() => loadScript(src)), Promise.resolve())
    }
    await loading
    if (disposed) return
    cleanup = window.mountEquipPreview ? window.mountEquipPreview() : null
  } catch (e) {
    // 资源加载失败时不阻塞页面其它功能
  }
})

onBeforeUnmount(() => {
  disposed = true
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
			cursor: pointer
		}

		.seg button+button {
			border-left: 1px solid var(--line)
		}

		.seg button.on {
			background: var(--acc);
			color: #fff
		}

		.btn {
			padding: 6px 10px;
			border-radius: 7px;
			border: 1px solid var(--acc);
			background: none;
			color: var(--acc);
			font: inherit;
			cursor: pointer
		}

		.btn.fill {
			background: var(--acc);
			color: #fff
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
			cursor: pointer
		}

		.chev svg {
			width: 14px;
			height: 14px;
			display: block;
			transform: rotate(180deg)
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

		.eid {
			display: none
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
			cursor: pointer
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
			padding: 7px 10px;
			border-bottom: 1px solid var(--line);
			cursor: pointer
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
			transition: background .15s ease, color .15s ease, border-color .15s ease
		}

		.it .b .btn.sm:hover {
			background: var(--acc);
			color: #fff;
			border-color: var(--acc)
		}

		.it.on {
			background: color-mix(in srgb, var(--acc) 14%, transparent)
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
		z-index: 1000;
		font-size: 13px
	}

	.equip_preview {
		grid-template-columns: 1fr;
		grid-template-rows: minmax(0, 0.9fr) minmax(0, 1.4fr) minmax(0, 0.9fr)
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
}
</style>

