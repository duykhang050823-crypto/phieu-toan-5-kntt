import React from 'react'
import { fmtDecVN } from '../lib/math'

/* ============================================================================
 * 6 CÔNG CỤ SVG CHUYÊN BIỆT TOÁN 5 – KNTT (CHO CANVAS & VIZROW)
 * 1. triTrap5  : Hình tam giác (nhọn/vuông/tù) & Hình thang (có đường cao nét đứt)
 * 2. circle5   : Đường tròn & Hình tròn (tâm O, bán kính r, đường kính d, hình ghép)
 * 3. solid3d5  : Khối Hình hộp chữ nhật & Hình lập phương 3D (nét đứt cạnh khuất + lưới 1 cm³)
 * 4. nets3d5   : Hình khai triển (Nets) 3D của lập phương, hộp chữ nhật, hình trụ
 * 5. pieChart5 : Biểu đồ Hình quạt tròn (Pie Chart) tự chia góc, có chế độ ẩn 1 phần (?)
 * 6. mixedRay5 : Tia số thập phân / Hỗn số chia 10 vạch từ n đến n+1
 * ============================================================================ */

export const GRADE5_VIZ_PRESETS = [
  {
    vizType: 'triTrap5',
    label: 'Hình Tam giác & Hình Thang (đường cao h)',
    w: 260,
    h: 175,
    params: { shape: 'tri_acute', a: 12, b: 8, h: 7, unit: 'cm', showFormula: false },
  },
  {
    vizType: 'circle5',
    label: 'Đường tròn & Hình tròn (r, d)',
    w: 220,
    h: 175,
    params: { mode: 'radius', r: 5, unit: 'cm' },
  },
  {
    vizType: 'solid3d5',
    label: 'Hình hộp chữ nhật & Lập phương 3D',
    w: 250,
    h: 185,
    params: { kind: 'box', a: 6, b: 4, c: 3, unit: 'cm', showGrid: false },
  },
  {
    vizType: 'nets3d5',
    label: 'Hình khai triển (Nets) 3D',
    w: 260,
    h: 175,
    params: { kind: 'cube', a: 4, b: 3, c: 2, unit: 'cm' },
  },
  {
    vizType: 'pieChart5',
    label: 'Biểu đồ Hình quạt tròn (%)',
    w: 290,
    h: 185,
    params: {
      title: 'Tỉ lệ học sinh tham gia CLB',
      hideIdx: -1,
      slices: [
        { label: 'Bóng đá', pct: 40, color: '#4f46e5' },
        { label: 'Cầu lông', pct: 25, color: '#0ea5e9' },
        { label: 'Mĩ thuật', pct: 20, color: '#f59e0b' },
        { label: 'Âm nhạc', pct: 15, color: '#10b981' },
      ],
    },
  },
  {
    vizType: 'mixedRay5',
    label: 'Tia số Hỗn số & Số thập phân',
    w: 360,
    h: 105,
    params: { start: 6, mode: 'mixed', blanks: [3, 7] },
  },
]

/* ---------- 1. HÌNH TAM GIÁC & HÌNH THANG CÓ ĐƯỜNG CAO NÉT ĐỨT ---------- */
export function TriTrap5Svg({ p = {}, lineArt = false, show = false }) {
  const shape = p.shape || 'tri_acute'
  const a = Number(p.a) || 12
  const b = Number(p.b) || 8
  const h = Number(p.h) || 7
  const unit = p.unit || 'cm'
  const stroke = lineArt ? '#000' : '#312e81'
  const fill = lineArt ? '#fff' : '#e0e7ff'
  const hCol = lineArt ? '#000' : '#dc2626'

  let area = 0
  if (shape.startsWith('tri_')) area = (a * h) / 2
  else area = ((a + b) * h) / 2

  return (
    <svg viewBox="0 0 260 175" className="h-full w-full">
      {shape === 'tri_acute' && (
        <>
          <polygon points="38,136 222,136 108,32" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="108" y1="32" x2="108" y2="136" stroke={hCol} strokeWidth="1.8" strokeDasharray="5,4" />
          <polyline points="108,125 119,125 119,136" fill="none" stroke={hCol} strokeWidth="1.5" />
          <text x="108" y="23" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>A</text>
          <text x="27" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>B</text>
          <text x="232" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>C</text>
          <text x="108" y="150" textAnchor="middle" fontSize="11" fontWeight="800" fill={hCol}>H</text>
          <text x="122" y="92" fontSize="11.5" fontWeight="800" fill={hCol}>h = {fmtDecVN(h)} {unit}</text>
          <text x="155" y="152" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>a = {fmtDecVN(a)} {unit}</text>
        </>
      )}

      {shape === 'tri_right' && (
        <>
          <polygon points="52,136 218,136 52,32" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <polyline points="52,123 65,123 65,136" fill="none" stroke={hCol} strokeWidth="1.6" />
          <text x="48" y="23" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>A</text>
          <text x="39" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>B</text>
          <text x="228" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>C</text>
          <text x="45" y="88" textAnchor="end" fontSize="11" fontWeight="800" fill={hCol}>{fmtDecVN(h)} {unit}</text>
          <text x="135" y="153" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{fmtDecVN(a)} {unit}</text>
        </>
      )}

      {shape === 'tri_obtuse' && (
        <>
          <polygon points="96,136 226,136 48,34" fill={fill} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="48" y1="136" x2="96" y2="136" stroke={stroke} strokeWidth="1.5" strokeDasharray="4,3" />
          <line x1="48" y1="34" x2="48" y2="136" stroke={hCol} strokeWidth="1.8" strokeDasharray="5,4" />
          <polyline points="48,125 59,125 59,136" fill="none" stroke={hCol} strokeWidth="1.5" />
          <text x="48" y="25" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>A</text>
          <text x="96" y="150" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>B</text>
          <text x="235" y="142" textAnchor="middle" fontSize="12" fontWeight="800" fill={stroke}>C</text>
          <text x="48" y="150" textAnchor="middle" fontSize="11" fontWeight="800" fill={hCol}>H</text>
          <text x="54" y="90" fontSize="11" fontWeight="800" fill={hCol}>h={fmtDecVN(h)}{unit}</text>
          <text x="162" y="152" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>a = {fmtDecVN(a)} {unit}</text>
        </>
      )}

      {shape === 'trap_normal' && (
        <>
          <polygon points="74,38 186,38 228,136 32,136" fill={lineArt ? '#fff' : '#fef3c7'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="74" y1="38" x2="74" y2="136" stroke={hCol} strokeWidth="1.8" strokeDasharray="5,4" />
          <polyline points="74,125 85,125 85,136" fill="none" stroke={hCol} strokeWidth="1.5" />
          <text x="68" y="32" textAnchor="end" fontSize="11.5" fontWeight="800" fill={stroke}>A</text>
          <text x="192" y="32" fontSize="11.5" fontWeight="800" fill={stroke}>B</text>
          <text x="234" y="141" fontSize="11.5" fontWeight="800" fill={stroke}>C</text>
          <text x="23" y="141" fontSize="11.5" fontWeight="800" fill={stroke}>D</text>
          <text x="74" y="150" textAnchor="middle" fontSize="11" fontWeight="800" fill={hCol}>H</text>
          <text x="130" y="31" textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>b = {fmtDecVN(b)} {unit}</text>
          <text x="82" y="92" fontSize="11" fontWeight="800" fill={hCol}>h = {fmtDecVN(h)} {unit}</text>
          <text x="152" y="152" textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>a = {fmtDecVN(a)} {unit}</text>
        </>
      )}

      {shape === 'trap_right' && (
        <>
          <polygon points="52,38 172,38 222,136 52,136" fill={lineArt ? '#fff' : '#dcfce7'} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <polyline points="52,124 64,124 64,136" fill="none" stroke={hCol} strokeWidth="1.5" />
          <polyline points="52,50 64,50 64,38" fill="none" stroke={hCol} strokeWidth="1.5" />
          <text x="45" y="34" textAnchor="end" fontSize="11.5" fontWeight="800" fill={stroke}>A</text>
          <text x="178" y="34" fontSize="11.5" fontWeight="800" fill={stroke}>B</text>
          <text x="230" y="141" fontSize="11.5" fontWeight="800" fill={stroke}>C</text>
          <text x="44" y="141" textAnchor="end" fontSize="11.5" fontWeight="800" fill={stroke}>D</text>
          <text x="112" y="31" textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>b = {fmtDecVN(b)} {unit}</text>
          <text x="46" y="92" textAnchor="end" fontSize="11" fontWeight="800" fill={hCol}>{fmtDecVN(h)} {unit}</text>
          <text x="138" y="152" textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>a = {fmtDecVN(a)} {unit}</text>
        </>
      )}

      {show && (
        <text x="130" y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#be123c">
          S = {fmtDecVN(area, 2)} {unit}²
        </text>
      )}
    </svg>
  )
}

/* ---------- 2. ĐƯỜNG TRÒN & HÌNH TRÒN (TÂM O, BÁN KÍNH r, ĐƯỜNG KÍNH d) ---------- */
export function Circle5Svg({ p = {}, lineArt = false, show = false }) {
  const mode = p.mode || 'radius' // 'radius' | 'diameter' | 'semicircle' | 'sq_circle'
  const r = Number(p.r) || 5
  const unit = p.unit || 'cm'
  const stroke = lineArt ? '#000' : '#312e81'
  const fill = lineArt ? '#fff' : '#ede9fe'
  const accent = lineArt ? '#000' : '#dc2626'

  const C = Math.round(2 * 3.14 * r * 1000) / 1000
  const S = Math.round(3.14 * r * r * 1000) / 1000

  return (
    <svg viewBox="0 0 220 175" className="h-full w-full">
      {mode === 'radius' && (
        <>
          <circle cx="110" cy="78" r="56" fill={fill} stroke={stroke} strokeWidth="2.2" />
          <circle cx="110" cy="78" r="2.8" fill={accent} />
          <line x1="110" y1="78" x2="166" y2="78" stroke={accent} strokeWidth="2" />
          <text x="103" y="83" textAnchor="end" fontSize="12" fontWeight="800" fill={stroke}>O</text>
          <text x="138" y="72" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={accent}>r = {fmtDecVN(r)} {unit}</text>
          {show && (
            <text x="110" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#be123c">
              C = {fmtDecVN(C, 2)} {unit} · S = {fmtDecVN(S, 2)} {unit}²
            </text>
          )}
        </>
      )}

      {mode === 'diameter' && (
        <>
          <circle cx="110" cy="78" r="56" fill={fill} stroke={stroke} strokeWidth="2.2" />
          <line x1="54" y1="78" x2="166" y2="78" stroke={accent} strokeWidth="2" />
          <circle cx="110" cy="78" r="2.8" fill={accent} />
          <text x="110" y="94" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>O</text>
          <text x="110" y="70" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={accent}>d = {fmtDecVN(r * 2)} {unit}</text>
          {show && (
            <text x="110" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#be123c">
              C = {fmtDecVN(C, 2)} {unit} · S = {fmtDecVN(S, 2)} {unit}²
            </text>
          )}
        </>
      )}

      {mode === 'semicircle' && (
        <>
          <path d="M 42,114 A 68,68 0 0,1 178,114 Z" fill={lineArt ? '#fff' : '#dbeafe'} stroke={stroke} strokeWidth="2.2" />
          <circle cx="110" cy="114" r="2.6" fill={accent} />
          <text x="110" y="131" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>d = {fmtDecVN(r * 2)} {unit}</text>
          {show && (
            <text x="110" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#be123c">
              C = {fmtDecVN(C / 2 + 2 * r, 2)} {unit} · S = {fmtDecVN(S / 2, 2)} {unit}²
            </text>
          )}
        </>
      )}

      {mode === 'sq_circle' && (
        <>
          <rect x="54" y="22" width="112" height="112" fill={lineArt ? '#fff' : '#bfdbfe'} stroke={stroke} strokeWidth="2" />
          <circle cx="110" cy="78" r="56" fill="#ffffff" stroke={stroke} strokeWidth="2" />
          <line x1="54" y1="78" x2="166" y2="78" stroke={accent} strokeWidth="1.5" strokeDasharray="4,3" />
          <circle cx="110" cy="78" r="2.5" fill={accent} />
          <text x="110" y="16" textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>Cạnh = {fmtDecVN(r * 2)} {unit}</text>
          {show && (
            <text x="110" y="156" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#be123c">
              S tô màu = {fmtDecVN((2 * r) * (2 * r) - S, 2)} {unit}²
            </text>
          )}
        </>
      )}
    </svg>
  )
}

/* ---------- 3. KHỐI HÌNH HỘP CHỮ NHẬT & LẬP PHƯƠNG 3D (NÉT ĐỨT CẠNH KHUẤT) ---------- */
export function Solid3d5Svg({ p = {}, lineArt = false, show = false }) {
  const kind = p.kind || 'box' // 'box' | 'cube'
  const a = Number(p.a) || 6
  const b = kind === 'cube' ? a : (Number(p.b) || 4)
  const c = kind === 'cube' ? a : (Number(p.c) || 3)
  const unit = p.unit || 'cm'
  const showGrid = !!p.showGrid
  const stroke = lineArt ? '#000' : '#312e81'

  const w = kind === 'cube' ? 96 : 124
  const h = kind === 'cube' ? 96 : 74
  const dx = 38
  const dy = -26
  const x0 = 46
  const y0 = 62

  const sxq = 2 * (a + b) * c
  const stp = sxq + 2 * a * b
  const vol = a * b * c

  const gridA = Math.min(8, Math.max(2, Math.round(a)))
  const gridC = Math.min(6, Math.max(2, Math.round(c)))
  const gridB = Math.min(6, Math.max(2, Math.round(b)))

  return (
    <svg viewBox="0 0 250 185" className="h-full w-full">
      {/* Mặt trên */}
      <polygon
        points={`${x0},${y0} ${x0 + dx},${y0 + dy} ${x0 + w + dx},${y0 + dy} ${x0 + w},${y0}`}
        fill={lineArt ? '#fff' : '#e0e7ff'}
        stroke={stroke}
        strokeWidth="1.8"
      />
      {/* Mặt phải */}
      <polygon
        points={`${x0 + w},${y0} ${x0 + w + dx},${y0 + dy} ${x0 + w + dx},${y0 + h + dy} ${x0 + w},${y0 + h}`}
        fill={lineArt ? '#fff' : '#c7d2fe'}
        stroke={stroke}
        strokeWidth="1.8"
      />
      {/* Mặt trước */}
      <rect x={x0} y={y0} width={w} height={h} fill={lineArt ? '#fff' : '#eef2ff'} stroke={stroke} strokeWidth="2" />

      {/* 3 cạnh khuất nét đứt chuẩn SGK */}
      <line x1={x0 + dx} y1={y0 + dy} x2={x0 + dx} y2={y0 + h + dy} stroke={stroke} strokeWidth="1.3" strokeDasharray="4,3" />
      <line x1={x0} y1={y0 + h} x2={x0 + dx} y2={y0 + h + dy} stroke={stroke} strokeWidth="1.3" strokeDasharray="4,3" />
      <line x1={x0 + dx} y1={y0 + h + dy} x2={x0 + w + dx} y2={y0 + h + dy} stroke={stroke} strokeWidth="1.3" strokeDasharray="4,3" />

      {/* Lưới chia khối 1 cm³ (tùy chọn) */}
      {showGrid && (
        <g stroke={stroke} strokeWidth="0.7" opacity="0.55">
          {Array.from({ length: gridA - 1 }, (_, i) => {
            const gx = x0 + ((i + 1) * w) / gridA
            return (
              <g key={`ga-${i}`}>
                <line x1={gx} y1={y0} x2={gx} y2={y0 + h} />
                <line x1={gx} y1={y0} x2={gx + dx} y2={y0 + dy} />
              </g>
            )
          })}
          {Array.from({ length: gridC - 1 }, (_, i) => {
            const gy = y0 + ((i + 1) * h) / gridC
            return (
              <g key={`gc-${i}`}>
                <line x1={x0} y1={gy} x2={x0 + w} y2={gy} />
                <line x1={x0 + w} y1={gy} x2={x0 + w + dx} y2={gy + dy} />
              </g>
            )
          })}
          {Array.from({ length: gridB - 1 }, (_, i) => {
            const t = (i + 1) / gridB
            return (
              <g key={`gb-${i}`}>
                <line x1={x0 + dx * t} y1={y0 + dy * t} x2={x0 + w + dx * t} y2={y0 + dy * t} />
                <line x1={x0 + w + dx * t} y1={y0 + dy * t} x2={x0 + w + dx * t} y2={y0 + h + dy * t} />
              </g>
            )
          })}
        </g>
      )}

      {/* Nhãn kích thước */}
      <text x={x0 + w / 2} y={y0 + h + 16} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>
        {kind === 'cube' ? `a = ${fmtDecVN(a)} ${unit}` : `${fmtDecVN(a)} ${unit}`}
      </text>
      {kind !== 'cube' && (
        <>
          <text x={x0 + w + dx / 2 + 12} y={y0 + h + dy / 2 + 8} fontSize="11" fontWeight="800" fill={stroke}>
            {fmtDecVN(b)} {unit}
          </text>
          <text x={x0 - 8} y={y0 + h / 2 + 4} textAnchor="end" fontSize="11" fontWeight="800" fill={stroke}>
            {fmtDecVN(c)} {unit}
          </text>
        </>
      )}

      {show && (
        <text x="125" y="177" textAnchor="middle" fontSize="9.8" fontWeight="800" fill="#be123c">
          Sxq={fmtDecVN(sxq, 2)} · Stp={fmtDecVN(stp, 2)} {unit}² · V={fmtDecVN(vol, 2)} {unit}³
        </text>
      )}
    </svg>
  )
}

/* ---------- 4. HÌNH KHAI TRIỂN (NETS) 3D ---------- */
export function Nets3d5Svg({ p = {}, lineArt = false, show = false }) {
  const kind = p.kind || 'cube' // 'cube' | 'box' | 'cylinder'
  const a = Number(p.a) || 4
  const b = Number(p.b) || 3
  const c = Number(p.c) || 2
  const unit = p.unit || 'cm'
  const stroke = lineArt ? '#000' : '#312e81'

  return (
    <svg viewBox="0 0 260 175" className="h-full w-full">
      {kind === 'cube' && (
        <g transform="translate(46, 18)">
          {/* Hình chữ thập 6 mặt hình vuông */}
          {[
            [40, 0, '#e0e7ff'],
            [0, 40, '#c7d2fe'],
            [40, 40, '#eef2ff'],
            [80, 40, '#c7d2fe'],
            [120, 40, '#eef2ff'],
            [40, 80, '#e0e7ff'],
          ].map(([x, y, fill], i) => (
            <rect key={i} x={x} y={y} width="40" height="40" fill={lineArt ? '#fff' : fill} stroke={stroke} strokeWidth="1.8" />
          ))}
          <text x="60" y="64" textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>{fmtDecVN(a)} {unit}</text>
          <text x="80" y="138" textAnchor="middle" fontSize="11" fontWeight="700" fill={stroke}>
            {show ? `Hình khai triển hình lập phương (Stp = ${fmtDecVN(6 * a * a, 2)} ${unit}²)` : 'Hình khai triển của hình nào?'}
          </text>
        </g>
      )}

      {kind === 'box' && (
        <g transform="translate(22, 16)">
          <rect x="46" y="0" width="56" height="34" fill={lineArt ? '#fff' : '#fde68a'} stroke={stroke} strokeWidth="1.8" />
          <rect x="0" y="34" width="46" height="52" fill={lineArt ? '#fff' : '#dbeafe'} stroke={stroke} strokeWidth="1.8" />
          <rect x="46" y="34" width="56" height="52" fill={lineArt ? '#fff' : '#e0e7ff'} stroke={stroke} strokeWidth="1.8" />
          <rect x="102" y="34" width="46" height="52" fill={lineArt ? '#fff' : '#dbeafe'} stroke={stroke} strokeWidth="1.8" />
          <rect x="148" y="34" width="56" height="52" fill={lineArt ? '#fff' : '#e0e7ff'} stroke={stroke} strokeWidth="1.8" />
          <rect x="46" y="86" width="56" height="34" fill={lineArt ? '#fff' : '#fde68a'} stroke={stroke} strokeWidth="1.8" />
          <text x="74" y="64" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>{fmtDecVN(a)}×{fmtDecVN(c)}</text>
          <text x="74" y="21" textAnchor="middle" fontSize="10" fontWeight="700" fill={stroke}>{fmtDecVN(b)} {unit}</text>
          <text x="108" y="142" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={stroke}>
            {show ? `Hình hộp chữ nhật (Stp = ${fmtDecVN(2 * (a * b + b * c + a * c), 2)} ${unit}²)` : 'Hình khai triển hình hộp chữ nhật'}
          </text>
        </g>
      )}

      {kind === 'cylinder' && (
        <g transform="translate(30, 12)">
          <circle cx="100" cy="24" r="22" fill={lineArt ? '#fff' : '#fed7aa'} stroke={stroke} strokeWidth="1.8" />
          <rect x="24" y="46" width="152" height="58" fill={lineArt ? '#fff' : '#e0e7ff'} stroke={stroke} strokeWidth="1.8" />
          <circle cx="100" cy="126" r="22" fill={lineArt ? '#fff' : '#fed7aa'} stroke={stroke} strokeWidth="1.8" />
          <text x="100" y="79" textAnchor="middle" fontSize="11" fontWeight="800" fill={stroke}>Mặt xung quanh</text>
          {show && (
            <text x="100" y="160" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#be123c">
              Hình khai triển của hình trụ
            </text>
          )}
        </g>
      )}
    </svg>
  )
}

/* ---------- 5. BIỂU ĐỒ HÌNH QUẠT TRÒN (PIE CHART) ---------- */
const PIE_COLORS = ['#4f46e5', '#0ea5e9', '#f59e0b', '#10b981', '#ec4899']

export function PieChart5Svg({ p = {}, lineArt = false, show = false }) {
  const slices = Array.isArray(p.slices) && p.slices.length >= 2
    ? p.slices
    : [
        { label: 'Bóng đá', pct: 40, color: PIE_COLORS[0] },
        { label: 'Cầu lông', pct: 25, color: PIE_COLORS[1] },
        { label: 'Mĩ thuật', pct: 20, color: PIE_COLORS[2] },
        { label: 'Âm nhạc', pct: 15, color: PIE_COLORS[3] },
      ]
  const hideIdx = Number.isFinite(Number(p.hideIdx)) ? Number(p.hideIdx) : -1
  const total = slices.reduce((s, x) => s + Math.max(0, Number(x.pct) || 0), 0) || 100

  const cx = 82
  const cy = 96
  const r = 64
  let startAngle = -Math.PI / 2

  const arcs = slices.map((sl, idx) => {
    const pct = Math.max(0, Number(sl.pct) || 0)
    const angle = (pct / total) * Math.PI * 2
    const endAngle = startAngle + angle
    const midAngle = startAngle + angle / 2
    const x1 = cx + r * Math.cos(startAngle)
    const y1 = cy + r * Math.sin(startAngle)
    const x2 = cx + r * Math.cos(endAngle)
    const y2 = cy + r * Math.sin(endAngle)
    const largeArc = angle > Math.PI ? 1 : 0
    const d = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
    const lx = cx + r * 0.62 * Math.cos(midAngle)
    const ly = cy + r * 0.62 * Math.sin(midAngle)
    startAngle = endAngle
    return { ...sl, d, lx, ly, idx, fill: sl.color || PIE_COLORS[idx % PIE_COLORS.length] }
  })

  return (
    <svg viewBox="0 0 290 185" className="h-full w-full">
      {p.title && (
        <text x="145" y="17" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0f172a">{p.title}</text>
      )}
      {lineArt && (
        <defs>
          <pattern id="pat0" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0,6 L6,0" stroke="#000" strokeWidth="1" /></pattern>
          <pattern id="pat1" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0,0 L6,6" stroke="#000" strokeWidth="1" /></pattern>
          <pattern id="pat2" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1" fill="#000" /></pattern>
          <pattern id="pat3" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0,3 L6,3" stroke="#000" strokeWidth="1" /></pattern>
          <pattern id="pat4" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M3,0 L3,6" stroke="#000" strokeWidth="1" /></pattern>
        </defs>
      )}
      {arcs.map((a) => {
        const isHidden = a.idx === hideIdx
        const labelTxt = isHidden && !show ? '?' : `${fmtDecVN(a.pct, 1)}%`
        return (
          <g key={a.idx}>
            <path
              d={a.d}
              fill={lineArt ? `url(#pat${a.idx % 5})` : a.fill}
              stroke={lineArt ? '#000' : '#fff'}
              strokeWidth={lineArt ? '1.6' : '2'}
            />
            <rect
              x={a.lx - 18}
              y={a.ly - 9}
              width="36"
              height="16"
              rx="4"
              fill={lineArt ? '#fff' : 'rgba(255,255,255,0.88)'}
              stroke={lineArt ? '#000' : 'none'}
              strokeWidth="0.8"
            />
            <text
              x={a.lx}
              y={a.ly + 3}
              textAnchor="middle"
              fontSize="10"
              fontWeight="800"
              fill={isHidden && show ? '#be123c' : '#0f172a'}
            >
              {labelTxt}
            </text>
          </g>
        )
      })}
      {/* Chú giải bên phải */}
      <g transform="translate(160, 44)">
        {arcs.map((a, i) => {
          const isHidden = a.idx === hideIdx
          return (
            <g key={i} transform={`translate(0, ${i * 26})`}>
              <rect x="0" y="0" width="14" height="14" rx="3" fill={lineArt ? `url(#pat${i % 5})` : a.fill} stroke={lineArt ? '#000' : '#cbd5e1'} strokeWidth="1" />
              <text x="20" y="11" fontSize="10.5" fontWeight="700" fill="#1e293b">
                {a.label} ({isHidden && !show ? '?' : `${fmtDecVN(a.pct, 1)}%`})
              </text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}

/* ---------- 6. TIA SỐ HỖN SỐ & SỐ THẬP PHÂN (CHIA 10 VẠCH) ---------- */
export function MixedRay5Svg({ p = {}, lineArt = false, show = false }) {
  const start = Number.isFinite(Number(p.start)) ? Number(p.start) : 6
  const mode = p.mode || 'mixed' // 'mixed' | 'decimal' | 'decfrac'
  const blanks = Array.isArray(p.blanks) ? p.blanks : [3, 7]
  const stroke = lineArt ? '#000' : '#312e81'

  const x0 = 24
  const x1 = 334
  const step = (x1 - x0) / 10
  const yAxis = 44

  return (
    <svg viewBox="0 0 360 105" className="h-full w-full">
      <line x1={x0} y1={yAxis} x2={x1 + 14} y2={yAxis} stroke={stroke} strokeWidth="2.2" />
      <polygon points={`${x1 + 18},${yAxis} ${x1 + 9},${yAxis - 5} ${x1 + 9},${yAxis + 5}`} fill={stroke} />
      {Array.from({ length: 11 }, (_, i) => {
        const x = x0 + i * step
        const isEnd = i === 0 || i === 10
        const isBlank = !isEnd && blanks.includes(i)
        const decLabel = fmtDecVN(start + i / 10, 1)

        return (
          <g key={i}>
            <line x1={x} y1={yAxis - (isEnd ? 9 : 5)} x2={x} y2={yAxis + (isEnd ? 9 : 5)} stroke={stroke} strokeWidth={isEnd ? '2.2' : '1.5'} />
            {isEnd ? (
              <text x={x} y={yAxis + 26} textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#dc2626'}>
                {i === 0 ? start : start + 1}
              </text>
            ) : isBlank ? (
              <g>
                <rect x={x - 13} y={yAxis + 12} width="26" height="26" rx="4" fill={lineArt ? '#fff' : '#fef3c7'} stroke={lineArt ? '#000' : '#d97706'} strokeWidth="1.4" />
                {show ? (
                  <text x={x} y={yAxis + 29} textAnchor="middle" fontSize="10" fontWeight="800" fill="#be123c">
                    {mode === 'decimal' ? decLabel : mode === 'decfrac' ? `${i}/10` : `${start} ${i}/10`}
                  </text>
                ) : (
                  <text x={x} y={yAxis + 29} textAnchor="middle" fontSize="12" fontWeight="800" fill="#b45309">?</text>
                )}
              </g>
            ) : mode === 'decimal' ? (
              <text x={x} y={yAxis + 26} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1e293b">{decLabel}</text>
            ) : mode === 'decfrac' ? (
              <g transform={`translate(${x}, ${yAxis + 16})`}>
                <text x="0" y="8" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1e293b">{i}</text>
                <line x1="-8" y1="11" x2="8" y2="11" stroke="#1e293b" strokeWidth="1" />
                <text x="0" y="21" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1e293b">10</text>
              </g>
            ) : (
              <g transform={`translate(${x}, ${yAxis + 16})`}>
                <text x="-8" y="15" textAnchor="end" fontSize="10.5" fontWeight="800" fill="#1e293b">{start}</text>
                <text x="3" y="8" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e293b">{i}</text>
                <line x1="-5" y1="11" x2="11" y2="11" stroke="#1e293b" strokeWidth="1" />
                <text x="3" y="21" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1e293b">10</text>
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/* ============================================================================
 * TRÌNH CHỈNH THÔNG SỐ CHO 6 CÔNG CỤ SVG TOÁN 5
 * ============================================================================ */
export function Grade5ParamEditor({ vizType, params, set }) {
  if (vizType === 'triTrap5') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1">
          {[
            ['tri_acute', 'Tam giác nhọn'],
            ['tri_right', 'Tam giác vuông'],
            ['tri_obtuse', 'Tam giác tù'],
            ['trap_normal', 'Hình thang'],
            ['trap_right', 'Thang vuông'],
          ].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ shape: k })} className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${params.shape === k ? 'border-indigo-500 bg-indigo-50 text-indigo-800' : 'border-slate-200'}`}>{l}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1">
          <label className="text-[10px] font-bold">Đáy a<input type="number" step="0.5" value={params.a ?? 12} onChange={(e) => set({ a: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          {String(params.shape || '').startsWith('trap') && (
            <label className="text-[10px] font-bold">Đáy b<input type="number" step="0.5" value={params.b ?? 8} onChange={(e) => set({ b: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          )}
          <label className="text-[10px] font-bold">Cao h<input type="number" step="0.5" value={params.h ?? 7} onChange={(e) => set({ h: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
        </div>
        <label className="text-[10px] font-bold">Đơn vị
          <select value={params.unit || 'cm'} onChange={(e) => set({ unit: e.target.value })} className="ml-2 rounded border border-slate-300 px-1 py-0.5">
            <option value="cm">cm</option><option value="dm">dm</option><option value="m">m</option>
          </select>
        </label>
      </div>
    )
  }

  if (vizType === 'circle5') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1">
          {[['radius', 'Bán kính r'], ['diameter', 'Đường kính d'], ['semicircle', 'Nửa hình tròn'], ['sq_circle', 'Hình ghép']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ mode: k })} className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${params.mode === k ? 'border-indigo-500 bg-indigo-50 text-indigo-800' : 'border-slate-200'}`}>{l}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1">
          <label className="text-[10px] font-bold">Bán kính r<input type="number" step="0.5" value={params.r ?? 5} onChange={(e) => set({ r: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          <label className="text-[10px] font-bold">Đơn vị
            <select value={params.unit || 'cm'} onChange={(e) => set({ unit: e.target.value })} className="w-full rounded border border-slate-300 px-1 py-0.5">
              <option value="cm">cm</option><option value="dm">dm</option><option value="m">m</option>
            </select>
          </label>
        </div>
      </div>
    )
  }

  if (vizType === 'solid3d5') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-1">
          {[['box', 'Hình hộp CN'], ['cube', 'Hình lập phương']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ kind: k })} className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${params.kind === k ? 'border-indigo-500 bg-indigo-50 text-indigo-800' : 'border-slate-200'}`}>{l}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1">
          <label className="text-[10px] font-bold">Dài a<input type="number" step="0.5" value={params.a ?? 6} onChange={(e) => set({ a: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          {params.kind !== 'cube' && (
            <>
              <label className="text-[10px] font-bold">Rộng b<input type="number" step="0.5" value={params.b ?? 4} onChange={(e) => set({ b: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
              <label className="text-[10px] font-bold">Cao c<input type="number" step="0.5" value={params.c ?? 3} onChange={(e) => set({ c: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
            </>
          )}
        </div>
        <label className="flex items-center gap-1.5 text-[11px] font-bold">
          <input type="checkbox" checked={!!params.showGrid} onChange={(e) => set({ showGrid: e.target.checked })} />
          Hiện lưới chia khối 1 cm³
        </label>
      </div>
    )
  }

  if (vizType === 'nets3d5') {
    return (
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-1">
          {[['cube', 'Lập phương'], ['box', 'Hộp CN'], ['cylinder', 'Hình trụ']].map(([k, l]) => (
            <button key={k} type="button" onClick={() => set({ kind: k })} className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${params.kind === k ? 'border-indigo-500 bg-indigo-50 text-indigo-800' : 'border-slate-200'}`}>{l}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-1">
          <label className="text-[10px] font-bold">a<input type="number" value={params.a ?? 4} onChange={(e) => set({ a: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          <label className="text-[10px] font-bold">b<input type="number" value={params.b ?? 3} onChange={(e) => set({ b: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
          <label className="text-[10px] font-bold">c<input type="number" value={params.c ?? 2} onChange={(e) => set({ c: Number(e.target.value) })} className="w-full rounded border border-slate-300 px-1 py-0.5" /></label>
        </div>
      </div>
    )
  }

  if (vizType === 'pieChart5') {
    const slices = params.slices || []
    const setSlice = (i, patch) => set({ slices: slices.map((s, j) => (j === i ? { ...s, ...patch } : s)) })
    return (
      <div className="flex flex-col gap-1.5">
        <label className="text-[10px] font-bold">Tiêu đề<input value={params.title || ''} onChange={(e) => set({ title: e.target.value })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-0.5" /></label>
        {slices.map((s, i) => (
          <div key={i} className="grid grid-cols-3 gap-1">
            <input value={s.label} onChange={(e) => setSlice(i, { label: e.target.value })} className="col-span-2 rounded border border-slate-300 px-1 py-0.5 text-[10px]" />
            <input type="number" value={s.pct} onChange={(e) => setSlice(i, { pct: Number(e.target.value) })} className="rounded border border-slate-300 px-1 py-0.5 text-[10px]" />
          </div>
        ))}
        <label className="text-[10px] font-bold">Ẩn 1 phần thành ?
          <select value={params.hideIdx ?? -1} onChange={(e) => set({ hideIdx: Number(e.target.value) })} className="ml-2 rounded border border-slate-300 px-1 py-0.5">
            <option value={-1}>Hiện đủ</option>
            {slices.map((s, i) => <option key={i} value={i}>Ẩn: {s.label}</option>)}
          </select>
        </label>
      </div>
    )
  }

  // mixedRay5
  return (
    <div className="flex flex-col gap-2">
      <div className="grid grid-cols-3 gap-1">
        {[['mixed', 'Hỗn số'], ['decimal', 'Số thập phân'], ['decfrac', 'PS thập phân']].map(([k, l]) => (
          <button key={k} type="button" onClick={() => set({ mode: k })} className={`cursor-pointer rounded border py-1 text-[10px] font-bold ${params.mode === k ? 'border-indigo-500 bg-indigo-50 text-indigo-800' : 'border-slate-200'}`}>{l}</button>
        ))}
      </div>
      <label className="text-[10px] font-bold">Số bắt đầu (n → n+1)
        <input type="number" min={0} max={99} value={params.start ?? 6} onChange={(e) => set({ start: Number(e.target.value) })} className="mt-0.5 w-full rounded border border-slate-300 px-1.5 py-0.5" />
      </label>
    </div>
  )
}
