// Bộ tính toán Toán 4 – KNTT (số có nhiều chữ số, đặt tính nhân/chia 2 chữ số, phân số chuẩn).

// Định dạng số chuẩn SGK Việt Nam (cách 3 chữ số: 125 400)
export function fmtVN(n) {
  if (n == null || n === '') return ''
  const s = String(n).replace(/\s+/g, '')
  if (!/^-?\d+$/.test(s)) return String(n)
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

// Tính biểu thức đơn giản an toàn (hỗ trợ số có khoảng trắng hàng nghìn như 12 500 + 3 400).
export function evalExpr(input) {
  if (input == null) return null
  let s = String(input)
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
    .replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1*')
    .replace(/[×·]/g, '*')
    .replace(/[÷:]/g, '/')
    .replace(/[−–—]/g, '-')
    .replace(/\p{L}+/gu, '')
    .replace(/,/g, '.')
  if (!/\d/.test(s) || !/^[\d\s+\-*/().]+$/.test(s)) return null
  try {
    const v = Function(`"use strict";return (${s})`)()
    return Number.isFinite(v) ? Math.round(v * 1e9) / 1e9 : null
  } catch {
    return null
  }
}

export const fmt = (n) => (n == null ? '' : String(n))

export function calcVertical(a, b, op) {
  const x = Number(String(a ?? '').replace(/\s+/g, ''))
  const y = Number(String(b ?? '').replace(/\s+/g, ''))
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null
  if (op === '×' || op === '*') return x * y
  return op === '−' || op === '-' ? x - y : x + y
}

// Đặt tính nhân với số có 1 hoặc 2 chữ số (hiện đủ 2 tích riêng lùi cột & tích chung)
export function computeLongMultiplication(aInput, bInput) {
  const a = Math.max(0, Math.abs(Math.floor(Number(String(aInput ?? '').replace(/\s+/g, '')) || 0)))
  const b = Math.max(0, Math.abs(Math.floor(Number(String(bInput ?? '').replace(/\s+/g, '')) || 0)))
  const product = a * b
  const bStr = String(b)
  const partials = []
  if (bStr.length >= 2) {
    for (let i = bStr.length - 1; i >= 0; i--) {
      const d = Number(bStr[i])
      const shift = bStr.length - 1 - i
      partials.push({ digit: d, text: String(a * d), shift })
    }
  }
  return {
    a,
    b,
    aStr: String(a),
    bStr,
    product,
    productStr: String(product),
    partials,
  }
}

// Dịch tất cả số trong một chuỗi đi d đơn vị.
export const shiftNumbers = (str, d) =>
  typeof str === 'string' ? str.replace(/\d+/g, (m) => String(Math.max(0, Number(m) + d))) : str

export function minNumber(str) {
  const m = typeof str === 'string' ? str.match(/\d+/g) : null
  return m ? Math.min(...m.map(Number)) : Infinity
}

export const hasCarryAdd = (a, b) => {
  let c = 0
  while (a > 0 || b > 0) {
    if ((a % 10) + (b % 10) + c >= 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}
export const hasBorrow = (a, b) => {
  while (b > 0) {
    if (a % 10 < b % 10) return true
    a = Math.floor(a / 10); b = Math.floor(b / 10)
  }
  return false
}

// Đặt tính chia cột dọc chuẩn Tiểu học VN (hỗ trợ số bị chia đến lớp triệu & số chia 1–2 chữ số)
export function computeLongDivision(dividendInput, divisorInput) {
  const dividend = Math.max(10, Math.min(99999999, Math.abs(Math.floor(Number(String(dividendInput ?? '').replace(/\s+/g, '')) || 0))))
  const divisor = Math.max(1, Math.min(999, Math.abs(Math.floor(Number(String(divisorInput ?? '').replace(/\s+/g, '')) || 2))))
  const digits = String(dividend).split('')
  const n = digits.length

  // Tìm cụm chữ số đầu tiên >= divisor
  let idx = 0
  let cur = Number(digits[0])
  while (cur < divisor && idx + 1 < n) {
    idx++
    cur = cur * 10 + Number(digits[idx])
  }

  let quotient = ''
  const rows = []

  while (idx < n) {
    const qDigit = Math.floor(cur / divisor)
    const rem = cur % divisor
    quotient += String(qDigit)
    if (idx + 1 < n) {
      const nextDigit = digits[idx + 1]
      rows.push({
        colEnd: idx + 1,
        text: `${rem}${nextDigit}`,
        isFinal: false,
      })
      cur = rem * 10 + Number(nextDigit)
    } else {
      rows.push({
        colEnd: idx,
        text: String(rem),
        isFinal: true,
      })
    }
    idx++
  }

  return {
    dividend,
    divisor,
    digits,
    quotient: quotient || '0',
    remainder: dividend % divisor,
    rows,
  }
}

// Tính giá trị biểu thức số Toán 4–5 (hỗ trợ ngoặc, nhân/chia trước cộng/trừ, số thập phân dấu phẩy VN)
export function evalExpressionStep(input) {
  if (!input || typeof input !== 'string') return { step1: '', finalVal: '' }
  const clean = input.trim().replace(/\s+/g, ' ')
  const compact = clean
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
    .replace(/(\d)\s+(?=\d{3}(?:\D|$))/g, '$1')
  const finalNum = evalExpr(compact)
  if (finalNum == null) return { step1: '', finalVal: '' }

  const fmtVal = (v) => fmtDecVN(v, 4)
  let step1 = ''

  const parenRe = /\(([^()]+)\)/
  const pm = compact.match(parenRe)
  if (pm) {
    const inner = evalExpr(pm[1])
    if (inner != null) {
      step1 = compact.replace(parenRe, fmtVal(inner)).replace(/\s+/g, ' ').trim()
    }
  } else {
    const numPat = '\\d+(?:[.,]\\d+)?'
    const mulDivRe = new RegExp(`(${numPat})\\s*([×*÷:])\\s*(${numPat})`)
    const addSubRe = new RegExp(`(${numPat})\\s*([+−–\\-])\\s*(${numPat})`)
    const hasAddSub = addSubRe.test(compact)
    const mdm = compact.match(mulDivRe)
    if (mdm && hasAddSub) {
      const subVal = evalExpr(mdm[0])
      if (subVal != null) step1 = compact.replace(mulDivRe, fmtVal(subVal)).replace(/\s+/g, ' ').trim()
    } else {
      const firstOpRe = new RegExp(`(${numPat})\\s*([×*÷:+−–\\-])\\s*(${numPat})`)
      const fm = compact.match(firstOpRe)
      if (fm) {
        const subVal = evalExpr(fm[0])
        if (subVal != null) {
          const cand = compact.replace(firstOpRe, fmtVal(subVal)).replace(/\s+/g, ' ').trim()
          if (cand !== fmtVal(finalNum)) step1 = cand
        }
      }
    }
  }

  if (step1 === String(finalNum) || step1 === fmtVal(finalNum)) step1 = ''
  return { step1, finalVal: fmtVal(finalNum) }
}

/* ============================================================================
 * BỘ TÍNH TOÁN PHÂN SỐ CHUẨN TOÁN 4 (Rút gọn, Quy đồng, So sánh, + − × :)
 * ============================================================================ */
export function gcd(a, b) {
  let x = Math.abs(Math.floor(Number(a) || 0))
  let y = Math.abs(Math.floor(Number(b) || 0))
  while (y !== 0) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

export function lcm(a, b) {
  const x = Math.abs(Math.floor(Number(a) || 1))
  const y = Math.abs(Math.floor(Number(b) || 1))
  return (x * y) / gcd(x, y)
}

export function simplifyFraction(num, den = 1) {
  const n = Math.floor(Number(num) || 0)
  const d = Math.max(1, Math.floor(Number(den) || 1))
  if (n === 0) return { n: 0, d: 1 }
  const g = gcd(n, d)
  return { n: n / g, d: d / g }
}

export function compareFractions(n1, d1, n2, d2) {
  const left = Number(n1) * Number(d2)
  const right = Number(n2) * Number(d1)
  if (left > right) return '>'
  if (left < right) return '<'
  return '='
}

export function calcFractionOp(f1, op, f2) {
  const n1 = Number(f1?.n ?? f1 ?? 0)
  const d1 = Math.max(1, Number(f1?.d ?? 1))
  const n2 = Number(f2?.n ?? f2 ?? 0)
  const d2 = Math.max(1, Number(f2?.d ?? 1))

  let rawN = 0
  let rawD = 1
  if (op === '+') {
    const mc = lcm(d1, d2)
    rawN = n1 * (mc / d1) + n2 * (mc / d2)
    rawD = mc
  } else if (op === '−' || op === '-') {
    const mc = lcm(d1, d2)
    rawN = n1 * (mc / d1) - n2 * (mc / d2)
    rawD = mc
  } else if (op === '×' || op === '*') {
    rawN = n1 * n2
    rawD = d1 * d2
  } else if (op === ':' || op === '÷' || op === '/') {
    rawN = n1 * d2
    rawD = d1 * Math.max(1, n2)
  }

  const simp = simplifyFraction(rawN, rawD)
  return {
    raw: { n: rawN, d: rawD },
    ans: simp,
    isWhole: simp.d === 1,
  }
}

/* ============================================================================
 * ĐỌC SỐ TIẾNG VIỆT CHUẨN SGK ĐẾN LỚP TRIỆU (0 – 999 999 999)
 * ============================================================================ */
const DIGITS_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín']

function readTriple(num, full) {
  const tr = Math.floor(num / 100)
  const ch = Math.floor((num % 100) / 10)
  const dv = num % 10
  const out = []
  if (full || tr > 0) out.push(`${DIGITS_VI[tr]} trăm`)
  if (ch > 1) {
    out.push(`${DIGITS_VI[ch]} mươi`)
    if (dv === 1) out.push('mốt')
    else if (dv === 5) out.push('lăm')
    else if (dv > 0) out.push(DIGITS_VI[dv])
  } else if (ch === 1) {
    out.push('mười')
    if (dv === 5) out.push('lăm')
    else if (dv > 0) out.push(DIGITS_VI[dv])
  } else {
    if ((full || tr > 0) && dv > 0) out.push('linh')
    if (dv > 0) out.push(DIGITS_VI[dv])
  }
  return out.join(' ')
}

export function readNumberVi(input) {
  const n = Math.abs(Math.floor(Number(String(input ?? '').replace(/\s+/g, '')) || 0))
  if (n === 0) return 'Không'
  if (n === 1000000000) return 'Một tỉ'
  const millions = Math.floor(n / 1000000)
  const thousands = Math.floor((n % 1000000) / 1000)
  const units = n % 1000
  const parts = []
  if (millions > 0) parts.push(`${readTriple(millions, false)} triệu`)
  if (thousands > 0) parts.push(`${readTriple(thousands, millions > 0)} nghìn`)
  if (units > 0) parts.push(readTriple(units, millions > 0 || thousands > 0))
  const s = parts.join(' ').trim()
  return s ? s[0].toUpperCase() + s.slice(1) : 'Không'
}

export function toRomanCentury(year) {
  const c = Math.ceil(Math.max(1, Number(year) || 2024) / 100)
  const vals = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ]
  let rem = c, out = ''
  for (const [v, sym] of vals) {
    while (rem >= v) { out += sym; rem -= v }
  }
  return out
}

/* ============================================================================
 * BỘ TÍNH TOÁN TOÁN 5 – KNTT (SỐ THẬP PHÂN, ĐỌC SỐ THẬP PHÂN, SỐ ĐO THỜI GIAN)
 * ============================================================================ */

// Parse số thập phân chuẩn Việt Nam ("12,5" hoặc "1 234,56" hoặc 12.5)
export function parseDecVN(input) {
  if (typeof input === 'number') return Number.isFinite(input) ? input : NaN
  const s = String(input ?? '').trim().replace(/\s+/g, '').replace(/,/g, '.')
  if (!s) return NaN
  const v = Number(s)
  return Number.isFinite(v) ? v : NaN
}

// Định dạng số thập phân chuẩn Việt Nam (dấu phẩy ",", cách hàng nghìn nếu >= 10000)
export function fmtDecVN(num, maxDigits = 4) {
  if (num == null || num === '') return ''
  const v = typeof num === 'number' ? num : parseDecVN(num)
  if (!Number.isFinite(v)) return String(num)
  const rounded = Math.round(v * 1e6) / 1e6
  const sign = rounded < 0 ? '-' : ''
  const abs = Math.abs(rounded)
  let str = abs.toFixed(maxDigits).replace(/\.?0+$/, '')
  const [intPart, fracPart] = str.split('.')
  const fmtInt = intPart.length >= 5 ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : intPart
  return fracPart ? `${sign}${fmtInt},${fracPart}` : `${sign}${fmtInt}`
}

// Tách phần nguyên và phần thập phân (Trăm | Chục | Đơn vị | Phần mười | Phần trăm | Phần nghìn)
export function splitDecimalPlaces(input) {
  const s = String(input ?? '0').trim().replace(/\s+/g, '').replace(/\./g, ',')
  const [rawInt = '0', rawFrac = ''] = s.split(',')
  const intDigits = rawInt.replace(/\D/g, '') || '0'
  const fracDigits = rawFrac.replace(/\D/g, '')
  const paddedInt = intDigits.padStart(3, ' ')
  return {
    intStr: intDigits,
    fracStr: fracDigits,
    tram: paddedInt[paddedInt.length - 3]?.trim() || '',
    chuc: paddedInt[paddedInt.length - 2]?.trim() || '',
    donvi: paddedInt[paddedInt.length - 1]?.trim() || '0',
    phanMuoi: fracDigits[0] || '',
    phanTram: fracDigits[1] || '',
    phanNghin: fracDigits[2] || '',
  }
}

// Đọc số thập phân chuẩn SGK Toán 5 KNTT (vd: 35,624 -> "Ba mươi lăm phẩy sáu trăm hai mươi tư")
export function readDecimalVi(input) {
  const s = String(input ?? '0').trim().replace(/\s+/g, '').replace(/\./g, ',')
  const [rawInt = '0', rawFrac = ''] = s.split(',')
  const intRead = readNumberVi(rawInt || '0')
  if (!rawFrac) return intRead
  const fracDigits = rawFrac.replace(/\D/g, '')
  if (!fracDigits) return intRead
  // Đếm các số 0 đứng đầu phần thập phân (vd: 0,04 -> "không phẩy không bốn")
  let leadZeros = 0
  while (leadZeros < fracDigits.length && fracDigits[leadZeros] === '0') leadZeros++
  const rest = fracDigits.slice(leadZeros)
  const zeroWords = Array(leadZeros).fill('không').join(' ')
  const restRead = rest ? readNumberVi(rest).toLowerCase() : ''
  const fracRead = [zeroWords, restRead].filter(Boolean).join(' ')
  return `${intRead} phẩy ${fracRead}`
}

// Đặt tính nhân số thập phân (trả về các tích riêng và số chữ số phần thập phân)
export function computeDecMultiplication(aStr, bStr) {
  const cleanA = String(aStr ?? '0').trim().replace(/\s+/g, '').replace(/\./g, ',')
  const cleanB = String(bStr ?? '0').trim().replace(/\s+/g, '').replace(/\./g, ',')
  const decA = cleanA.includes(',') ? cleanA.split(',')[1].length : 0
  const decB = cleanB.includes(',') ? cleanB.split(',')[1].length : 0
  const intA = Number(cleanA.replace(',', '')) || 0
  const intB = Number(cleanB.replace(',', '')) || 0
  const lm = computeLongMultiplication(intA, intB)
  const totalDec = decA + decB
  const prodVal = (intA * intB) / Math.pow(10, totalDec)
  return {
    aStr: cleanA,
    bStr: cleanB,
    decA,
    decB,
    totalDec,
    partials: lm.partials,
    productFormatted: fmtDecVN(prodVal, Math.max(totalDec, 4)),
  }
}

// Tính toán số đo thời gian (giờ - phút hoặc phút - giây) có bước đổi đơn vị chuẩn SGK Toán 5
export function calcTimeMeasure(item) {
  const { op = '+', u1 = 'giờ', u2 = 'phút', a1 = 0, a2 = 0, b1 = 0, b2 = 0, factor = 2 } = item
  const base = 60
  if (op === '+') {
    const r1 = Number(a1) + Number(b1)
    const r2 = Number(a2) + Number(b2)
    const rawText = `${r1} ${u1} ${r2} ${u2}`
    if (r2 >= base) {
      const carry = Math.floor(r2 / base)
      const rem = r2 % base
      const convText = rem > 0 ? `${r1 + carry} ${u1} ${rem} ${u2}` : `${r1 + carry} ${u1}`
      return { rawText, convText, needConvert: true }
    }
    return { rawText, convText: rawText, needConvert: false }
  }
  if (op === '−' || op === '-') {
    let x1 = Number(a1), x2 = Number(a2)
    const y1 = Number(b1), y2 = Number(b2)
    let borrowText = ''
    if (x2 < y2) {
      x1 -= 1
      x2 += base
      borrowText = `Đổi: ${a1} ${u1} ${a2} ${u2} = ${x1} ${u1} ${x2} ${u2}`
    }
    const r1 = Math.max(0, x1 - y1)
    const r2 = Math.max(0, x2 - y2)
    const convText = r1 > 0 && r2 > 0 ? `${r1} ${u1} ${r2} ${u2}` : r1 > 0 ? `${r1} ${u1}` : `${r2} ${u2}`
    return { rawText: convText, convText, borrowText, needConvert: !!borrowText }
  }
  if (op === '×') {
    const k = Math.max(1, Number(factor) || 2)
    const r1 = Number(a1) * k
    const r2 = Number(a2) * k
    const rawText = `${r1} ${u1} ${r2} ${u2}`
    if (r2 >= base) {
      const carry = Math.floor(r2 / base)
      const rem = r2 % base
      const convText = rem > 0 ? `${r1 + carry} ${u1} ${rem} ${u2}` : `${r1 + carry} ${u1}`
      return { rawText, convText, needConvert: true }
    }
    return { rawText, convText: rawText, needConvert: false }
  }
  // Chia số đo thời gian cho một số tự nhiên
  const k = Math.max(1, Number(factor) || 2)
  const q1 = Math.floor(Number(a1) / k)
  const rem1 = Number(a1) % k
  const totalU2 = rem1 * base + Number(a2)
  const q2 = totalU2 / k
  const convText = q1 > 0 ? `${q1} ${u1} ${fmtDecVN(q2, 2)} ${u2}` : `${fmtDecVN(q2, 2)} ${u2}`
  const borrowText = rem1 > 0 ? `Dư ${rem1} ${u1} = ${rem1 * base} ${u2}; (${rem1 * base} + ${a2}) : ${k} = ${fmtDecVN(q2, 2)} ${u2}` : ''
  return { rawText: convText, convText, borrowText, needConvert: rem1 > 0 }
}
