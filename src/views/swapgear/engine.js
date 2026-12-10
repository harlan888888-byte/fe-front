const decodeLatin1 = (u8, start, len) => {
  let s = ''
  for (let i = 0; i < len; i++) {
    s += String.fromCharCode(u8[start + i])
  }
  return s
}

const encodeLatin1 = (str) => {
  const u8 = new Uint8Array(str.length)
  for (let i = 0; i < str.length; i++) {
    u8[i] = str.charCodeAt(i) & 0xff
  }
  return u8
}

const parseIndex = (buf) => {
  const u8 = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength)
  const count = dv.getUint32(0, true)
  const indexSize = dv.getUint32(4, true)
  let off = 8
  const ents = []
  for (let i = 0; i < count; i++) {
    if (off + 2 > u8.length) {
      break
    }
    const ln = dv.getUint16(off, true)
    off += 2
    if (off + ln + 8 > u8.length) {
      break
    }
    const name = decodeLatin1(u8, off, ln)
    off += ln
    const o = dv.getUint32(off, true)
    const s = dv.getUint32(off + 4, true)
    off += 8
    ents.push({ name, off: o, size: s })
  }
  return { count, indexSize, indexEnd: 8 + indexSize, ents }
}

const buildPak = (ents, padTo) => {
  const names = ents.map((e) => encodeLatin1(e.name))
  let indexSize = 0
  let dataLen = 0
  for (let i = 0; i < ents.length; i++) {
    indexSize += 2 + names[i].length + 8
    dataLen += ents[i].bytes.length
  }
  const total = 8 + indexSize + dataLen
  const size = padTo && padTo > total ? padTo : total
  const out = new Uint8Array(size)
  const dv = new DataView(out.buffer)
  dv.setUint32(0, ents.length, true)
  dv.setUint32(4, indexSize, true)
  let p = 8
  let cur = 8 + indexSize
  for (let j = 0; j < ents.length; j++) {
    const nb = names[j]
    dv.setUint16(p, nb.length, true)
    p += 2
    out.set(nb, p)
    p += nb.length
    dv.setUint32(p, cur, true)
    dv.setUint32(p + 4, ents[j].bytes.length, true)
    p += 8
    out.set(ents[j].bytes, cur)
    cur += ents[j].bytes.length
  }
  return out
}

export const PAK = {
  parseIndex,
  buildPak,
  latin1Decode: decodeLatin1,
  latin1Encode: encodeLatin1
}

export const TEXW = {
  wrap(dds, name) {
    const total = 0x40 + dds.length
    const out = new Uint8Array(total)
    out[0] = 0x49
    out[1] = 0x4d
    out[2] = 0x47
    out[3] = 0x30
    const dv = new DataView(out.buffer)
    dv.setUint32(4, total, true)
    dv.setUint32(8, 1, true)
    dv.setUint32(0x10, dds.length, true)
    const nm = (name || 'dds').slice(0, 31)
    for (let i = 0; i < nm.length; i++) {
      out[0x14 + i] = nm.charCodeAt(i) & 0xff
    }
    for (let j = 0; j < nm.length; j++) {
      out[0x20 + j] = nm.charCodeAt(j) & 0xff
    }
    out.set(dds, 0x40)
    return out
  }
}

export const baseOf = (name) =>
  name
    .toLowerCase()
    .replace(/\\/g, '/')
    .split('/')
    .pop()
    .replace(/\.[^.]+$/, '')

export const extOf = (name) => {
  const m = name.toLowerCase().match(/\.([^.\\/]+)$/)
  return m ? m[1] : ''
}

export const kindOf = (stem) => {
  const m = ('_' + stem + '_').match(/_(head|body|hand|leg|foot)_/)
  return m ? m[1] : ''
}

export const b64enc = (u8) => {
  let s = ''
  for (let i = 0; i < u8.length; i += 0x8000) {
    s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000))
  }
  return btoa(s)
}

export const b64dec = (b) => {
  const s = atob(b)
  const a = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) {
    a[i] = s.charCodeAt(i)
  }
  return a
}

export const gzipB64 = async (u8) => {
  const stream = new Blob([u8])
    .stream()
    .pipeThrough(new CompressionStream('gzip'))
  const buf = await new Response(stream).arrayBuffer()
  return b64enc(new Uint8Array(buf))
}

export const gunzipB64 = async (b64) => {
  const bin = b64dec(b64)
  const stream = new Blob([bin])
    .stream()
    .pipeThrough(new DecompressionStream('gzip'))
  const buf = await new Response(stream).arrayBuffer()
  return new Uint8Array(buf)
}

export const readEntry = async (rec) => {
  const f = await rec.handle.getFile()
  return new Uint8Array(
    await f.slice(rec.off, rec.off + rec.size).arrayBuffer()
  )
}

export const readWholePak = async (handle) => {
  const f = await handle.getFile()
  return new Uint8Array(await f.arrayBuffer())
}

export const writeFile = async (handle, bytes) => {
  const w = await handle.createWritable()
  await w.write(bytes)
  await w.close()
}

// 原始装备数据（模型 + 贴图）缓存：单套可达数十 MB。
// 放 IndexedDB 而不是内存 Map，连续换装时不会把堆内存越堆越大。
const ORIG_DB = 'fez_swap_orig_v1'
const ORIG_STORE = 'orig'
const ORIG_MAX = 8

let origDbPromise = null
const origDb = () => {
  if (!origDbPromise) {
    origDbPromise = new Promise((resolve, reject) => {
      const r = indexedDB.open(ORIG_DB, 1)
      r.onupgradeneeded = () => r.result.createObjectStore(ORIG_STORE)
      r.onsuccess = () => resolve(r.result)
      r.onerror = () => reject(r.error)
    })
  }
  return origDbPromise
}

// 只保留最近 ORIG_MAX 条，避免 IndexedDB 无限膨胀
const origTrim = (st, keep, skipKey) => {
  const req = st.openCursor()
  const rows = []
  req.onsuccess = () => {
    const cur = req.result
    if (cur) {
      rows.push({ key: cur.key, t: (cur.value && cur.value.t) || 0 })
      cur.continue()
      return
    }
    if (rows.length <= keep) {
      return
    }
    const cand = rows
      .filter((r) => r.key !== skipKey)
      .sort((a, b) => a.t - b.t)
    const drop = Math.min(cand.length, rows.length - keep)
    for (let i = 0; i < drop; i++) {
      st.delete(cand[i].key)
    }
  }
}

export const origCacheGet = async (id) => {
  try {
    const db = await origDb()
    return await new Promise((resolve) => {
      const tx = db.transaction(ORIG_STORE, 'readonly')
      const req = tx.objectStore(ORIG_STORE).get(String(id))
      req.onsuccess = () => {
        const v = req.result
        resolve(v ? { mdl: v.mdl || null, tex: v.tex || null } : null)
      }
      req.onerror = () => resolve(null)
      tx.onabort = () => resolve(null)
    })
  } catch (_) {
    return null
  }
}

export const origCacheSet = async (id, val) => {
  try {
    const db = await origDb()
    const key = String(id)
    await new Promise((resolve) => {
      const tx = db.transaction(ORIG_STORE, 'readwrite')
      const st = tx.objectStore(ORIG_STORE)
      st.put({ mdl: val.mdl, tex: val.tex || null, t: Date.now() }, key)
      origTrim(st, ORIG_MAX, key)
      tx.oncomplete = resolve
      tx.onerror = resolve
      tx.onabort = resolve
    })
  } catch (_) {}
}

export const pakHandleOf = async (dirHandle, pak) => {
  try {
    return await dirHandle.getFileHandle(pak)
  } catch (_) {}
  const low = pak.toLowerCase()
  for await (const [name, h] of dirHandle.entries()) {
    if (name.toLowerCase() === low) {
      return h
    }
  }
  return null
}

export const listModelPaks = async (dirHandle, matcher) => {
  const test = matcher || /^model_pc_.*\.pak$/i
  const out = []
  for await (const [name, h] of dirHandle.entries()) {
    if (h.kind === 'file' && test.test(name)) {
      out.push([name, h])
    }
  }
  out.sort((a, b) => a[0].localeCompare(b[0]))
  return out
}

const INDEX_CHUNK = 256 * 1024
const IDX_DB = 'fez_swap_idx_v1'
const IDX_STORE = 'pak'

let idxDbPromise = null
const idxDb = () => {
  if (!idxDbPromise) {
    idxDbPromise = new Promise((resolve, reject) => {
      const r = indexedDB.open(IDX_DB, 1)
      r.onupgradeneeded = () => r.result.createObjectStore(IDX_STORE)
      r.onsuccess = () => resolve(r.result)
      r.onerror = () => reject(r.error)
    })
  }
  return idxDbPromise
}

const cacheGetMany = async (keys) => {
  const out = new Map()
  if (!keys.length) {
    return out
  }
  try {
    const db = await idxDb()
    await new Promise((resolve) => {
      const tx = db.transaction(IDX_STORE, 'readonly')
      const st = tx.objectStore(IDX_STORE)
      keys.forEach((k) => {
        const req = st.get(k)
        req.onsuccess = () => {
          if (req.result) {
            out.set(k, req.result)
          }
        }
      })
      tx.oncomplete = resolve
      tx.onerror = resolve
      tx.onabort = resolve
    })
  } catch (_) {}
  return out
}

const cachePutMany = async (rows) => {
  if (!rows.length) {
    return
  }
  try {
    const db = await idxDb()
    await new Promise((resolve) => {
      const tx = db.transaction(IDX_STORE, 'readwrite')
      const st = tx.objectStore(IDX_STORE)
      rows.forEach(([k, v]) => st.put(v, k))
      tx.oncomplete = resolve
      tx.onerror = resolve
      tx.onabort = resolve
    })
  } catch (_) {}
}

const readIndex = async (f) => {
  if (f.size < 8) {
    return null
  }
  const buf = new Uint8Array(
    await f.slice(0, Math.min(INDEX_CHUNK, f.size)).arrayBuffer()
  )
  const indexSize = new DataView(buf.buffer, buf.byteOffset, 8).getUint32(
    4,
    true
  )
  if (indexSize <= 0 || 8 + indexSize > f.size) {
    return null
  }
  if (8 + indexSize <= buf.length) {
    return PAK.parseIndex(buf)
  }
  const idx = new Uint8Array(await f.slice(0, 8 + indexSize).arrayBuffer())
  return PAK.parseIndex(idx)
}

const wantEnts = (ents) => {
  const out = []
  for (const e of ents) {
    const ext = extOf(e.name)
    if (ext === 'mdl' || ext === 'tex') {
      out.push({ name: e.name, off: e.off, size: e.size })
    }
  }
  return out
}

const SCAN_WORKERS = 12

export const scanModelPaks = async (dirHandle, onProgress, matcher) => {
  const files = await listModelPaks(dirHandle, matcher)
  const total = files.length
  const ns = (dirHandle.name || '') + '|'
  const cached = await cacheGetMany(files.map(([name]) => ns + name))
  const results = new Array(total)
  const puts = []
  let next = 0
  let done = 0
  const worker = async () => {
    for (;;) {
      const i = next++
      if (i >= total) {
        return
      }
      const [name, h] = files[i]
      const key = ns + name
      let ents = null
      try {
        const f = await h.getFile()
        const hit = cached.get(key)
        if (hit && hit.size === f.size && hit.mtime === f.lastModified) {
          ents = hit.ents
        } else {
          const idx = await readIndex(f)
          if (idx) {
            ents = wantEnts(idx.ents)
            puts.push([key, { size: f.size, mtime: f.lastModified, ents }])
          }
        }
      } catch (_) {
        ents = null
      }
      results[i] = ents ? { name, handle: h, ents } : null
      done++
      if (onProgress) {
        onProgress(done, total, name)
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(SCAN_WORKERS, total) }, () => worker())
  )
  await cachePutMany(puts)
  const map = new Map()
  for (const r of results) {
    if (!r) {
      continue
    }
    for (const e of r.ents) {
      const ext = extOf(e.name)
      const stem = baseOf(e.name)
      const slot = map.get(stem) || {}
      if (!slot[ext]) {
        slot[ext] = { pak: r.name, handle: r.handle, off: e.off, size: e.size }
      }
      map.set(stem, slot)
    }
  }
  return map
}
