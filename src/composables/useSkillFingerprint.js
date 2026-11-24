// 技能加点指纹编解码 — 只管技能点，职业由独立 ?job= 参数传
// 格式: [每个技能 6bit level] × N → XOR → URL-safe Base64
// URL 示例: /skill?job=warrior&fp=AbCdEf12345

const XOR_KEY = [0x5A, 0xA5, 0x3C, 0xC3, 0x1F, 0xF1, 0x7E, 0xE7]

/**
 * 编码技能点为 fp
 * @param {Object} skillsMap - { skillId: level }
 * @param {string[]} allIds - 当前职业所有技能 ID（决定编码顺序）
 * @returns {string} URL-safe Base64 字符串
 */
export function encodeFingerprint(skillsMap, allIds) {
  const bits = []
  for (const id of allIds) {
    const lv = Number(skillsMap[id] || 0)
    pushBits(bits, lv & 0x3F, 6)
  }
  const bytes = bitsToBytes(bits)
  for (let i = 0; i < bytes.length; i++) bytes[i] ^= XOR_KEY[i % XOR_KEY.length]
  let bin = ''
  bytes.forEach(b => bin += String.fromCharCode(b))
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/**
 * 解码 fp 为技能点映射
 * @param {string} fp
 * @param {string[]} allIds - 当前职业所有技能 ID（必须跟编码时顺序一致）
 * @returns {Object} { skillId: level }
 */
export function decodeFingerprint(fp, allIds) {
  if (!fp || !allIds || allIds.length === 0) return {}
  try {
    let b64 = fp.replace(/-/g, '+').replace(/_/g, '/')
    while (b64.length % 4) b64 += '='
    const bin = atob(b64)
    const bytes = new Uint8Array(bin.length)
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
    for (let i = 0; i < bytes.length; i++) bytes[i] ^= XOR_KEY[i % XOR_KEY.length]
    const bits = bytesToBits(bytes)
    const skillsMap = {}
    for (let i = 0; i < allIds.length; i++) {
      const lv = readBits(bits, 6)
      if (lv > 0) skillsMap[allIds[i]] = String(lv)
    }
    return skillsMap
  } catch {
    return {}
  }
}

// ---- bit 工具 ----
function pushBits(arr, val, len) {
  for (let i = len - 1; i >= 0; i--) arr.push((val >> i) & 1)
}
function bitsToBytes(bits) {
  const bytes = []
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0
    for (let j = 0; j < 8 && i + j < bits.length; j++) {
      b = (b << 1) | bits[i + j]
    }
    bytes.push(b)
  }
  return bytes
}
function bytesToBits(bytes) {
  const bits = []
  for (const b of bytes) {
    for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1)
  }
  return bits
}
function readBits(bits, len) {
  let val = 0
  for (let i = 0; i < len; i++) {
    if (bits.length === 0) return 0
    val = (val << 1) | bits.shift()
  }
  return val
}
