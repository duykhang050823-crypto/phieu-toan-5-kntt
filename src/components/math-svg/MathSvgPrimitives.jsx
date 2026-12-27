import React from 'react'

/**
 * Bộ minh họa Toán học chuẩn SVG Vector (src/components/math-svg/)
 * - Sắc nét ở mọi tỉ lệ phóng to & xuất ảnh 3x / in PDF A4
 * - Đồng bộ tự động với màu nhấn chủ đề (--goal-accent / --accent) và chế độ In Đen Trắng (lineArt)
 */

/* 1. Mũi tên kết nối vector (thay thế ký tự ASCII "──▶" / "→" trong chuỗi phép tính & trạm đơn vị) */
export function ArrowConnectorSvg({ label = '', width = 44, lineArt = false, color }) {
  const stroke = lineArt ? '#000000' : (color || 'var(--goal-accent, var(--accent, #4f46e5))')
  return (
    <div className="inline-flex flex-col items-center justify-center select-none">
      {label && (
        <span
          className="mb-0.5 whitespace-nowrap text-[0.74em] font-extrabold leading-none"
          style={{ color: lineArt ? '#000000' : stroke }}
        >
          {label}
        </span>
      )}
      <svg
        width={width}
        height="14"
        viewBox="0 0 48 14"
        className="overflow-visible"
        aria-hidden="true"
      >
        <line x1="2" y1="7" x2="38" y2="7" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M34 2.5L43 7L34 11.5" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

/* 2. Lưới 10 ô (phần mười) & 100 ô (phần trăm) chuẩn tỉ lệ toán học */
export function PlaceGridSvg({ total = 100, shaded = 35, lineArt = false, caption = '', accent }) {
  const stroke = lineArt ? '#000000' : '#334155'
  const fill = lineArt ? '#d4d4d8' : (accent || 'var(--goal-accent, #0284c7)')
  const softFill = lineArt ? '#ffffff' : '#ffffff'

  if (total === 10) {
    const k = Math.max(0, Math.min(10, Number(shaded) || 0))
    return (
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 220 44" className="h-[44px] w-full max-w-[220px]" aria-label={`Mô hình ${k}/10`}>
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={10 + i * 20}
              y="6"
              width="20"
              height="28"
              rx="1"
              fill={i < k ? fill : softFill}
              fillOpacity={i < k && !lineArt ? 0.78 : 1}
              stroke={stroke}
              strokeWidth="1.4"
            />
          ))}
          <rect x="10" y="6" width="200" height="28" rx="2" fill="none" stroke={stroke} strokeWidth="1.8" />
        </svg>
        {caption && <div className="text-[0.8em] font-bold text-slate-700">{caption}</div>}
      </div>
    )
  }

  const k = Math.max(0, Math.min(100, Number(shaded) || 0))
  return (
    <div className="flex flex-col items-center gap-1">
      <svg viewBox="0 0 112 112" className="h-[106px] w-[106px]" aria-label={`Mô hình ${k}/100`}>
        {Array.from({ length: 100 }, (_, i) => {
          const r = Math.floor(i / 10)
          const c = i % 10
          return (
            <rect
              key={i}
              x={6 + c * 10}
              y={6 + r * 10}
              width="10"
              height="10"
              fill={i < k ? fill : softFill}
              fillOpacity={i < k && !lineArt ? 0.78 : 1}
              stroke={stroke}
              strokeWidth="0.65"
            />
          )
        })}
        <rect x="6" y="6" width="100" height="100" rx="2" fill="none" stroke={stroke} strokeWidth="1.8" />
      </svg>
      {caption && <div className="text-[0.8em] font-bold text-slate-700">{caption}</div>}
    </div>
  )
}

/* 3. Biểu tượng Rô-bốt học tập SVG (thay thế emoji 🤖 rời rạc) */
export function RobotIconSvg({ size = 20, lineArt = false }) {
  const stroke = lineArt ? '#000000' : '#0f766e'
  const bodyFill = lineArt ? '#ffffff' : '#ccfbf1'
  const eyeFill = lineArt ? '#000000' : '#0284c7'
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className="inline-block flex-none align-middle" aria-hidden="true">
      <line x1="14" y1="3" x2="14" y2="7" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <circle cx="14" cy="2.8" r="2" fill={lineArt ? '#ffffff' : '#f59e0b'} stroke={stroke} strokeWidth="1.5" />
      <rect x="4" y="7" width="20" height="16" rx="5" fill={bodyFill} stroke={stroke} strokeWidth="2" />
      <rect x="7.5" y="11" width="13" height="6" rx="2.5" fill="#ffffff" stroke={stroke} strokeWidth="1.4" />
      <circle cx="11.2" cy="14" r="1.5" fill={eyeFill} />
      <circle cx="16.8" cy="14" r="1.5" fill={eyeFill} />
      <line x1="10.5" y1="20" x2="17.5" y2="20" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

/* 4. Thước kẻ cm/mm chuẩn vạch chia vector */
export function RulerVectorSvg({ lengthCm = 8, measureCm = 0, unit = 'cm', lineArt = false }) {
  const maxCm = Math.max(5, Math.min(12, Number(lengthCm) || 8))
  const step = 22
  const padX = 14
  const W = padX * 2 + maxCm * step
  const stroke = '#0f172a'
  const rulerFill = lineArt ? '#ffffff' : '#fef3c7'
  const barFill = lineArt ? '#e2e8f0' : 'var(--goal-accent, #0284c7)'

  return (
    <svg viewBox={`0 0 ${W} ${measureCm > 0 ? 78 : 48}`} className="w-full max-w-[280px]" aria-label={`Thước kẻ ${maxCm} ${unit}`}>
      {measureCm > 0 && (
        <g>
          <rect x={padX} y="6" width={Math.min(measureCm, maxCm) * step} height="14" rx="3" fill={barFill} fillOpacity={lineArt ? 1 : 0.85} stroke={stroke} strokeWidth="1.6" />
          <line x1={padX + Math.min(measureCm, maxCm) * step} y1="20" x2={padX + Math.min(measureCm, maxCm) * step} y2="34" stroke="#dc2626" strokeWidth="1.4" strokeDasharray="3 2" />
        </g>
      )}
      <g transform={`translate(0, ${measureCm > 0 ? 34 : 4})`}>
        <rect x="4" y="0" width={W - 8} height="38" rx="4" fill={rulerFill} stroke={stroke} strokeWidth="1.8" />
        {Array.from({ length: maxCm * 2 + 1 }, (_, idx) => {
          const x = padX + idx * (step / 2)
          const isMajor = idx % 2 === 0
          return (
            <g key={idx}>
              <line x1={x} y1="0" x2={x} y2={isMajor ? 13 : 8} stroke={stroke} strokeWidth={isMajor ? 1.8 : 1.1} />
              {isMajor && (
                <text x={x} y="27" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>{idx / 2}</text>
              )}
            </g>
          )
        })}
        <text x={W - 10} y="34" textAnchor="end" fontSize="8.5" fontWeight="800" fill={stroke}>{unit}</text>
      </g>
    </svg>
  )
}

/* 5. Tam giác công thức Chuyển động đều (s - v - t) + Tuyến đường A → B chuẩn vector */
export function MotionFormulaSvg({ lineArt = false }) {
  const stroke = lineArt ? '#000000' : '#1e293b'
  const accent = lineArt ? '#000000' : 'var(--goal-accent, #0284c7)'
  const soft = lineArt ? '#ffffff' : 'var(--goal-soft, #f0f9ff)'
  return (
    <svg viewBox="0 0 264 104" className="h-[100px] w-full" aria-label="Sơ đồ công thức chuyển động đều s, v, t">
      {/* Tuyến đường A -> B */}
      <line x1="20" y1="32" x2="152" y2="32" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="20" cy="32" r="4.5" fill={accent} />
      <circle cx="152" cy="32" r="4.5" fill={lineArt ? '#000000' : '#dc2626'} />
      <text x="20" y="50" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>A</text>
      <text x="152" y="50" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>B</text>
      {/* Mũi tên vận tốc */}
      <line x1="48" y1="18" x2="112" y2="18" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <path d="M108 14L116 18L108 22" fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <text x="84" y="12" textAnchor="middle" fontSize="9.8" fontWeight="800" fill={accent}>v = s : t</text>
      <rect x="20" y="60" width="134" height="24" rx="6" fill={soft} stroke={accent} strokeWidth="1.2" />
      <text x="87" y="76" textAnchor="middle" fontSize="9.6" fontWeight="800" fill={stroke}>s = v × t · t = s : v</text>

      {/* Tam giác công thức s / (v × t) */}
      <polygon points="214,10 174,88 254,88" fill={soft} stroke={accent} strokeWidth="2" strokeLinejoin="round" />
      <line x1="194" y1="49" x2="234" y2="49" stroke={stroke} strokeWidth="1.6" />
      <line x1="214" y1="49" x2="214" y2="88" stroke={stroke} strokeWidth="1.6" />
      <text x="214" y="40" textAnchor="middle" fontSize="14" fontWeight="800" fill={lineArt ? '#000000' : '#dc2626'}>s</text>
      <text x="196" y="76" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={stroke}>v</text>
      <text x="232" y="76" textAnchor="middle" fontSize="13.5" fontWeight="800" fill={stroke}>t</text>
    </svg>
  )
}

/* 6. Sơ đồ đoạn thẳng Tổng – Tỉ / Hiệu – Tỉ chuẩn vector */
export function RatioTapeSvg({ mode = 'sum', p1 = 2, p2 = 3, label1 = 'Số bé', label2 = 'Số lớn', totalLabel = '', lineArt = false }) {
  const n1 = Math.max(1, Math.min(8, Number(p1) || 2))
  const n2 = Math.max(1, Math.min(8, Number(p2) || 3))
  const maxP = Math.max(n1, n2)
  const segW = Math.min(34, 146 / maxP)
  const x0 = 60
  const stroke = lineArt ? '#000000' : '#334155'
  const fill1 = lineArt ? '#ffffff' : '#dbeafe'
  const fill2 = lineArt ? '#ffffff' : '#fef3c7'
  const accent = lineArt ? '#000000' : '#dc2626'

  return (
    <svg viewBox="0 0 278 82" className="h-[82px] w-full" aria-label="Sơ đồ đoạn thẳng tỉ số">
      <text x={x0 - 6} y="24" textAnchor="end" fontSize="10.5" fontWeight="800" fill={stroke}>{label1}:</text>
      {Array.from({ length: n1 }, (_, i) => (
        <rect key={i} x={x0 + i * segW} y="12" width={segW} height="16" rx="2" fill={fill1} stroke={stroke} strokeWidth="1.5" />
      ))}
      <text x={x0 - 6} y="56" textAnchor="end" fontSize="10.5" fontWeight="800" fill={stroke}>{label2}:</text>
      {Array.from({ length: n2 }, (_, i) => (
        <rect key={i} x={x0 + i * segW} y="44" width={segW} height="16" rx="2" fill={fill2} stroke={stroke} strokeWidth="1.5" />
      ))}
      {mode === 'sum' ? (
        <g>
          <path d={`M ${x0 + maxP * segW + 6} 12 Q ${x0 + maxP * segW + 15} 12 ${x0 + maxP * segW + 15} 36 Q ${x0 + maxP * segW + 15} 60 ${x0 + maxP * segW + 6} 60`} fill="none" stroke={stroke} strokeWidth="1.6" />
          <text x={x0 + maxP * segW + 21} y="40" fontSize="10.5" fontWeight="800" fill={accent}>
            {totalLabel || `Tổng: ${n1 + n2} phần`}
          </text>
        </g>
      ) : (
        <g>
          <line x1={x0 + Math.min(n1, n2) * segW} y1="67" x2={x0 + maxP * segW} y2="67" stroke={accent} strokeWidth="1.6" />
          <line x1={x0 + Math.min(n1, n2) * segW} y1="62" x2={x0 + Math.min(n1, n2) * segW} y2="71" stroke={accent} strokeWidth="1.5" />
          <line x1={x0 + maxP * segW} y1="62" x2={x0 + maxP * segW} y2="71" stroke={accent} strokeWidth="1.5" />
          <text x={x0 + ((Math.min(n1, n2) + maxP) / 2) * segW} y="79" textAnchor="middle" fontSize="10" fontWeight="800" fill={accent}>
            {totalLabel || `Hiệu: ${Math.abs(n2 - n1)} phần`}
          </text>
        </g>
      )}
    </svg>
  )
}

/* 7. Thang đơn vị đo vector (km²–ha–m² | m³–dm³–cm³ | giờ–phút–giây) */
export function UnitLadderSvg({ units = ['km²', 'ha', 'm²', 'dm²', 'cm²', 'mm²'], stepLabel = '× 100', backLabel = ': 100', lineArt = false }) {
  const accent = lineArt ? '#000000' : 'var(--goal-accent, #0284c7)'
  return (
    <div className="flex flex-col items-center gap-1.5 py-0.5">
      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[0.76em] font-extrabold" style={{ color: accent }}>
        <span>Lớn → Bé: {stepLabel}</span>
        <span className="opacity-40">•</span>
        <span>Bé → Lớn: {backLabel}</span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {units.map((u, idx) => (
          <React.Fragment key={u}>
            <span
              className="rounded-lg border-[1.5px] px-2 py-0.5 text-[0.82em] font-extrabold"
              style={{
                borderColor: lineArt ? '#000000' : 'var(--goal-border, #bae6fd)',
                backgroundColor: lineArt ? '#ffffff' : 'var(--goal-soft, #f0f9ff)',
                color: lineArt ? '#000000' : '#0f172a',
              }}
            >
              {u}
            </span>
            {idx < units.length - 1 && (
              <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
                <path d="M2 4H15M12 1.5L15.5 4L12 6.5" fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M16 8.5H3M6 6L2.5 8.5L6 11" fill="none" stroke="#64748b" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

/* 8. Thanh tỉ lệ bản đồ chuẩn vector */
export function ScaleBarSvg({ scale = '1 : 10 000', mapLen = '1 cm trên bản đồ', realLen = '10 000 cm (100 m) thực tế', lineArt = false }) {
  const stroke = lineArt ? '#000000' : '#0f172a'
  const accent = lineArt ? '#000000' : 'var(--goal-accent, #0284c7)'
  return (
    <div className="flex flex-col items-center gap-1.5 py-1">
      <div
        className="rounded-full border px-3 py-0.5 text-[0.8em] font-extrabold"
        style={{
          borderColor: lineArt ? '#000000' : 'var(--goal-border, #bae6fd)',
          backgroundColor: lineArt ? '#ffffff' : 'var(--goal-soft, #f0f9ff)',
          color: accent,
        }}
      >
        Tỉ lệ {scale}
      </div>
      <svg viewBox="0 0 240 24" className="h-[22px] w-full max-w-[240px]" aria-hidden="true">
        <rect x="10" y="6" width="55" height="8" fill={accent} stroke={stroke} strokeWidth="1.4" />
        <rect x="65" y="6" width="55" height="8" fill="#ffffff" stroke={stroke} strokeWidth="1.4" />
        <rect x="120" y="6" width="55" height="8" fill={accent} stroke={stroke} strokeWidth="1.4" />
        <rect x="175" y="6" width="55" height="8" fill="#ffffff" stroke={stroke} strokeWidth="1.4" />
      </svg>
      <div className="flex flex-wrap items-center justify-center gap-1.5 text-[0.82em] font-bold text-slate-800">
        <span>{mapLen}</span>
        <ArrowConnectorSvg width={28} lineArt={lineArt} />
        <span>{realLen}</span>
      </div>
    </div>
  )
}

/* 9. Bó que tính (10 que = 1 chục + que lẻ) chuẩn vector */
export function CountingBundleSvg({ tens = 2, ones = 4, lineArt = false }) {
  const stroke = '#0f172a'
  const stickFill = lineArt ? '#ffffff' : '#fcd34d'
  const bandFill = lineArt ? '#000000' : '#e11d48'
  const tCount = Math.max(0, Math.min(5, Number(tens) || 0))
  const oCount = Math.max(0, Math.min(9, Number(ones) || 0))

  return (
    <svg viewBox={`0 0 ${Math.max(120, tCount * 36 + oCount * 11 + 24)} 54`} className="h-[48px] w-auto" aria-label={`${tCount} chục và ${oCount} đơn vị`}>
      {Array.from({ length: tCount }, (_, b) => (
        <g key={`b-${b}`} transform={`translate(${10 + b * 34}, 4)`}>
          {[0, 4, 8, 12, 16].map((dx) => (
            <rect key={dx} x={dx} y="2" width="4" height="42" rx="1.5" fill={stickFill} stroke={stroke} strokeWidth="1.1" />
          ))}
          <rect x="-2" y="18" width="24" height="6" rx="2" fill={bandFill} />
          <text x="10" y="23" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#ffffff">10</text>
        </g>
      ))}
      {Array.from({ length: oCount }, (_, o) => (
        <rect key={`o-${o}`} x={14 + tCount * 34 + o * 10} y="6" width="4.5" height="42" rx="1.5" fill={stickFill} stroke={stroke} strokeWidth="1.2" />
      ))}
    </svg>
  )
}

/* 10. Khối lập phương 3D Isometric đơn vị (dùng cho minh họa thể tích) */
export function CubeIsoSvg({ size = 34, label = '1 cm³', lineArt = false, accent }) {
  const stroke = '#0f172a'
  const topFill = lineArt ? '#ffffff' : '#e0f2fe'
  const leftFill = lineArt ? '#f1f5f9' : '#bae6fd'
  const rightFill = lineArt ? '#e2e8f0' : (accent || '#7dd3fc')
  return (
    <div className="inline-flex flex-col items-center gap-0.5">
      <svg width={size} height={size} viewBox="0 0 40 40" aria-label={label}>
        <polygon points="20,4 35,12 20,20 5,12" fill={topFill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="5,12 20,20 20,36 5,28" fill={leftFill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="35,12 20,20 20,36 35,28" fill={rightFill} stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      {label && <span className="text-[0.72em] font-extrabold text-slate-700">{label}</span>}
    </div>
  )
}
