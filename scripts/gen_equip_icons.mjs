// 预生成装备图鉴用到的图标：国服读散装 tex，日服按 jp_index 的 pak 偏移读取
// 用法：node scripts/gen_equip_icons.mjs
// 产物写到 fe/data/equip_icon（nginx 已对 /static/equip_icon 做 deny），
// 只能通过 /api/resource/asset 的签名地址访问；部署时由 icons 步骤同步到服务器
import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const here = path.dirname(fileURLToPath(import.meta.url))
const frontRoot = path.resolve(here, '..')
const feRoot = path.resolve(frontRoot, '..')
const outDir = process.env.EQUIP_ICON_OUT || path.join(feRoot, 'data', 'equip_icon')

const CN_ICON_DIR = 'D:\\fe\\幻想大陆\\Data\\Window\\Icon'
const JP_DATA_DIR = 'D:\\fe\\幻想大陆日服\\FantasyEarthZero\\DATA'
const JP_INDEX = path.join(feRoot, 'data', 'equip_assets', 'jp_index.js')
const MYSQL = 'D:\\php\\phpstudy_pro\\Extensions\\MySQL5.7.26\\bin\\mysql.exe'

// ---------- 图标名候选（与前端 viewer 保持一致） ----------
function iconCands(stem) {
  const b = String(stem || '').toLowerCase()
  if (!b) return []
  const out = [b]
  const swap = (s, f, t) => s.split(f).join(t)
  if (b.indexOf('_w_') >= 0) out.push(swap(b, '_w_', '_x_'), swap(b, '_w_', '_m_'))
  if (b.indexOf('_m_') >= 0) out.push(swap(b, '_m_', '_x_'), swap(b, '_m_', '_w_'))
  const pad = n => !n ? '00' : (n.length < 2 ? '0' + n : n)
  const nums = s => { const p = pad(s); return (!s || p === s) ? [p] : [p, s] }
  let m = b.match(/^([wm])_([a-z]+)(\d*)$/)
  if (m) {
    const t = m[2], g = m[1]
    for (const n of nums(m[3])) {
      out.push(t + '_' + n, t + n, t + '_' + n + '_' + g, t + '_' + n + '_x', t + '_' + n + '_' + (g === 'w' ? 'm' : 'w'))
      if (t.length > 2 && t[0] === 'g') out.push('g_' + t.slice(1) + '_' + n, 'g_' + t.slice(1) + n)
    }
  }
  m = b.match(/^([wm])_([a-z]+)(\d*)_([a-z0-9]+)$/)
  if (m) {
    const t = m[2], v = m[4], g = m[1]
    const alt = g === 'w' ? ['m', 'x'] : (g === 'm' ? ['w', 'x'] : ['w', 'm'])
    for (const n of nums(m[3])) {
      out.push(t + '_' + n + '_' + g + '_' + v, t + '_' + n + '_' + v)
      alt.forEach(a => out.push(t + '_' + n + '_' + a + '_' + v))
      if (!/^\d+$/.test(v)) out.push(t + '_' + n + '_' + g + '_' + v.replace(/^0+/, ''))
    }
  }
  return [...new Set(out.filter(Boolean))]
}

// ---------- tex → png（94 字节头 + 32x64 BGRA 自下而上 + 行尾 3 像素回卷） ----------
const W = 32, H = 64, NEED = W * H * 4
function decodeIconTex(u8) {
  const off = u8.length - NEED - 18
  if (off < 0 || off > 200) return null
  const out = Buffer.alloc(NEED)
  for (let y = 0; y < H; y++) {
    const src = off + (H - 1 - y) * W * 4, dst = y * W * 4
    for (let x = 0; x < W; x++) {
      const s = src + x * 4, d = dst + x * 4
      out[d] = u8[s + 2]; out[d + 1] = u8[s + 1]; out[d + 2] = u8[s]; out[d + 3] = u8[s + 3]
    }
  }
  let any = false
  for (let i = 3; i < NEED; i += 4) if (out[i]) { any = true; break }
  if (!any) return null
  const ROLL = 3, rot = Buffer.alloc(NEED)
  for (let y = 0; y < H; y++) {
    const row = y * W * 4
    for (let x = 0; x < W; x++) {
      const s = row + ((x - ROLL + W) % W) * 4, d = row + x * 4
      rot[d] = out[s]; rot[d + 1] = out[s + 1]; rot[d + 2] = out[s + 2]; rot[d + 3] = out[s + 3]
    }
  }
  return rot
}

const CRC = (() => { const t = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c } return t })()
const crc32 = b => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length)
  const t = Buffer.from(type, 'ascii')
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])))
  return Buffer.concat([len, t, data, crc])
}
function toPng(rgba) {
  const raw = Buffer.alloc((W * 4 + 1) * H)
  for (let y = 0; y < H; y++) { raw[y * (W * 4 + 1)] = 0; rgba.copy(raw, y * (W * 4 + 1) + 1, y * W * 4, (y + 1) * W * 4) }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4); ihdr[8] = 8; ihdr[9] = 6
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}

// ---------- 数据源 ----------
function loadModels() {
  const sql = "SELECT model_w FROM equip_preview WHERE visible=1 AND model_w<>''; SELECT model_m FROM equip_preview WHERE visible=1 AND model_m<>''; SELECT model_w FROM equip_preview_jp WHERE model_w<>''; SELECT model_m FROM equip_preview_jp WHERE model_m<>'';"
  const out = execFileSync(MYSQL, ['-uroot', '-phhl123456', '-D', 'fez', '-N', '--default-character-set=utf8', '-e', sql], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
  const stems = new Set()
  out.split(/\r?\n/).forEach(line => {
    const p = line.trim()
    if (!p) return
    const base = p.split(/[\\/]/).pop().replace(/\.mdl$/i, '').toLowerCase()
    if (base) stems.add(base)
  })
  return [...stems]
}

function loadCnIcons() {
  const map = new Map()
  for (const f of fs.readdirSync(CN_ICON_DIR)) {
    if (!/\.tex$/i.test(f)) continue
    map.set(f.replace(/\.tex$/i, '').toLowerCase(), path.join(CN_ICON_DIR, f))
  }
  return map
}

function loadJpIcons() {
  const text = fs.readFileSync(JP_INDEX, 'utf8')
  const map = new Map() // 图标名 → { pak, o, s }
  const re = /"window\/icon\/([^"]+)\.tex":\s*\{\s*"pak":\s*"([^"]+)",\s*"o":\s*(\d+),\s*"s":\s*(\d+)\s*\}/g
  let m
  while ((m = re.exec(text))) map.set(m[1].toLowerCase(), { pak: m[2], o: Number(m[3]), s: Number(m[4]) })
  return map
}

const fdCache = new Map()
function readPak(pak, off, size) {
  let fd = fdCache.get(pak)
  if (fd === undefined) {
    const full = path.join(JP_DATA_DIR, pak)
    fd = fs.existsSync(full) ? fs.openSync(full, 'r') : null
    fdCache.set(pak, fd)
  }
  if (fd === null) return null
  const buf = Buffer.alloc(size)
  fs.readSync(fd, buf, 0, size, off)
  return buf
}

// ---------- 主流程 ----------
const models = loadModels()
const cnIcons = loadCnIcons()
const jpIcons = loadJpIcons()
console.log(`模型名 ${models.length} 个；国服散装图标 ${cnIcons.size} 个；日服 pak 图标 ${jpIcons.size} 个`)

fs.mkdirSync(outDir, { recursive: true })
const written = new Set()
let hit = 0, miss = 0
for (const stem of models) {
  const cands = iconCands(stem)
  const name = cands.find(c => cnIcons.has(c) || jpIcons.has(c))
  if (!name) { miss++; continue }
  hit++
  if (written.has(name)) continue
  let buf = null
  if (cnIcons.has(name)) buf = fs.readFileSync(cnIcons.get(name))
  else { const e = jpIcons.get(name); buf = readPak(e.pak, e.o, e.s) }
  if (!buf) continue
  const rgba = decodeIconTex(Uint8Array.from(buf))
  if (!rgba) continue
  fs.writeFileSync(path.join(outDir, name + '.png'), toPng(rgba))
  written.add(name)
}

const index = [...written].sort()
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(index))
for (const [pak, fd] of fdCache) if (fd !== null) fs.closeSync(fd)
const total = index.reduce((n, f) => n + fs.statSync(path.join(outDir, f + '.png')).size, 0)
console.log(`命中 ${hit} 个模型名，未命中 ${miss}；生成 PNG ${index.length} 张，共 ${(total / 1024).toFixed(0)}KB → ${outDir}`)
