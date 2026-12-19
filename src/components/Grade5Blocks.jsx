import React from 'react'
import Editable from './Editable'
import { MathMixed, RichMathText } from './MathFrac'
import {
  calcTimeMeasure, computeDecMultiplication, fmtDecVN,
  parseDecVN, readDecimalVi, splitDecimalPlaces,
} from '../lib/math'
import {
  Circle5Svg, MixedRay5Svg, Nets3d5Svg, PieChart5Svg, Solid3d5Svg, TriTrap5Svg,
} from './Grade5Visualizers'
import { FracModel4Svg } from './Grade4Visualizers'

/* ============================================================================
 * 0. KHUNG "KHÁM PHÁ · QUAN SÁT MẪU" (HÌNH THÀNH KIẾN THỨC MỚI – TRỰC QUAN)
 * ============================================================================ */
function DiscoverVisual({ visual, lineArt }) {
  if (!visual || !visual.kind) return null
  const stroke = lineArt ? '#000' : '#312e81'

  if (visual.kind === 'grid10') {
    const shaded = Math.max(0, Math.min(10, Number(visual.shaded) || 3))
    return (
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 220 46" className="h-[46px] w-full max-w-[220px]">
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={10 + i * 20}
              y="6"
              width="20"
              height="28"
              fill={i < shaded ? (lineArt ? '#d4d4d8' : '#818cf8') : '#ffffff'}
              stroke={stroke}
              strokeWidth="1.4"
            />
          ))}
        </svg>
        {visual.caption && <div className="text-[0.8em] font-bold text-slate-700"><RichMathText text={visual.caption} /></div>}
      </div>
    )
  }

  if (visual.kind === 'grid100') {
    const shaded = Math.max(0, Math.min(100, Number(visual.shaded) || 35))
    return (
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 110 110" className="h-[104px] w-[104px]">
          {Array.from({ length: 100 }, (_, i) => {
            const r = Math.floor(i / 10), c = i % 10
            return (
              <rect
                key={i}
                x={5 + c * 10}
                y={5 + r * 10}
                width="10"
                height="10"
                fill={i < shaded ? (lineArt ? '#d4d4d8' : '#6366f1') : '#ffffff'}
                stroke={stroke}
                strokeWidth="0.7"
              />
            )
          })}
          <rect x="5" y="5" width="100" height="100" fill="none" stroke={stroke} strokeWidth="1.6" />
        </svg>
        {visual.caption && <div className="text-[0.8em] font-bold text-slate-700"><RichMathText text={visual.caption} /></div>}
      </div>
    )
  }

  if (visual.kind === 'triTrap5') return <div className="h-[130px] w-full"><TriTrap5Svg p={visual.params || {}} lineArt={lineArt} show={false} /></div>
  if (visual.kind === 'circle5') return <div className="h-[130px] w-full"><Circle5Svg p={visual.params || {}} lineArt={lineArt} show={false} /></div>
  if (visual.kind === 'solid3d5') return <div className="h-[132px] w-full"><Solid3d5Svg p={visual.params || {}} lineArt={lineArt} show={false} /></div>
  if (visual.kind === 'nets3d5') return <div className="h-[130px] w-full"><Nets3d5Svg p={visual.params || {}} lineArt={lineArt} show={false} /></div>
  if (visual.kind === 'pieChart5') return <div className="h-[140px] w-full"><PieChart5Svg p={visual.params || {}} lineArt={lineArt} show={false} /></div>
  if (visual.kind === 'mixedRay5') return <div className="h-[92px] w-full"><MixedRay5Svg p={visual.params || {}} lineArt={lineArt} show={false} /></div>
  if (visual.kind === 'fracModel4') return <div className="h-[96px] w-full"><FracModel4Svg p={visual.params || {}} lineArt={lineArt} show={false} /></div>

  if (visual.kind === 'verticalExample') {
    const lines = visual.lines || []
    return (
      <div className={`flex flex-col items-center rounded-xl border px-3 py-2 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-white'}`}>
        <pre className="m-0 font-mono text-[0.95em] font-extrabold leading-snug text-slate-900">{lines.join('\n')}</pre>
        {visual.note && <div className="mt-1 text-center text-[0.76em] font-bold text-indigo-700">{visual.note}</div>}
      </div>
    )
  }

  if (visual.kind === 'unitLadder') {
    const units = visual.units || ['km²', 'ha', 'm²', 'dm²', 'cm²', 'mm²']
    return (
      <div className="flex flex-col items-center gap-1.5 py-1">
        <div className="text-[0.76em] font-extrabold text-indigo-700">
          Mỗi hàng kề nhau: {visual.stepLabel || '× 100'} (lớn → bé) · {visual.backLabel || ': 100'} (bé → lớn)
        </div>
        <div className="flex flex-wrap items-center justify-center gap-1 text-[0.82em] font-extrabold">
          {units.map((u, i) => (
            <React.Fragment key={u}>
              <span className={`rounded-lg border-2 px-2 py-0.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-300 bg-white text-indigo-900'}`}>{u}</span>
              {i < units.length - 1 && <span className="text-slate-500">⇄</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
    )
  }

  if (visual.kind === 'ratioBar') {
    const p1 = Number(visual.p1) || 2
    const p2 = Number(visual.p2) || 3
    const maxP = Math.max(p1, p2)
    const segW = Math.min(34, 150 / maxP)
    const x0 = 58
    return (
      <svg viewBox="0 0 265 76" className="h-[78px] w-full">
        <text x={x0 - 6} y="23" textAnchor="end" fontSize="10.5" fontWeight="800" fill={stroke}>{visual.label1 || 'Số bé'}:</text>
        {Array.from({ length: p1 }, (_, i) => (
          <rect key={i} x={x0 + i * segW} y="12" width={segW} height="14" fill={lineArt ? '#fff' : '#e0e7ff'} stroke={stroke} strokeWidth="1.5" />
        ))}
        <text x={x0 - 6} y="53" textAnchor="end" fontSize="10.5" fontWeight="800" fill={stroke}>{visual.label2 || 'Số lớn'}:</text>
        {Array.from({ length: p2 }, (_, i) => (
          <rect key={i} x={x0 + i * segW} y="42" width={segW} height="14" fill={lineArt ? '#fff' : '#fde68a'} stroke={stroke} strokeWidth="1.5" />
        ))}
        <text x={x0 + maxP * segW + 8} y="38" fontSize="10.5" fontWeight="800" fill={lineArt ? '#000' : '#dc2626'}>
          {visual.totalLabel || (visual.mode === 'diff' ? `Hiệu: ${p2 - p1} phần` : `Tổng: ${p1 + p2} phần`)}
        </text>
      </svg>
    )
  }

  if (visual.kind === 'motionPath') {
    return (
      <svg viewBox="0 0 250 102" className="h-[98px] w-full">
        <line x1="20" y1="30" x2="146" y2="30" stroke={stroke} strokeWidth="2.4" />
        <circle cx="20" cy="30" r="4" fill={stroke} />
        <circle cx="146" cy="30" r="4" fill={lineArt ? '#000' : '#dc2626'} />
        <text x="20" y="47" textAnchor="middle" fontSize="10" fontWeight="800" fill={stroke}>A</text>
        <text x="146" y="47" textAnchor="middle" fontSize="10" fontWeight="800" fill={stroke}>B</text>
        <text x="83" y="20" textAnchor="middle" fontSize="10" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>s = v × t</text>
        <text x="83" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={stroke}>v = s : t · t = s : v</text>
        {/* Tam giác công thức s - v - t */}
        <polygon points="204,12 168,84 240,84" fill={lineArt ? '#fff' : '#eef2ff'} stroke={stroke} strokeWidth="2" />
        <line x1="186" y1="48" x2="222" y2="48" stroke={stroke} strokeWidth="1.6" />
        <line x1="204" y1="48" x2="204" y2="84" stroke={stroke} strokeWidth="1.6" />
        <text x="204" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill={lineArt ? '#000' : '#dc2626'}>s</text>
        <text x="188" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill={stroke}>v</text>
        <text x="220" y="74" textAnchor="middle" fontSize="13" fontWeight="800" fill={stroke}>t</text>
      </svg>
    )
  }

  if (visual.kind === 'scaleBar') {
    return (
      <div className={`flex flex-col items-center gap-1 rounded-xl border px-3 py-2 text-center ${lineArt ? 'border-black bg-white' : 'border-sky-200 bg-white'}`}>
        <div className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[0.82em] font-extrabold text-sky-900">Tỉ lệ {visual.scale || '1 : 10 000'}</div>
        <div className="text-[0.84em] font-bold text-slate-800">{visual.mapLen || '1 cm trên bản đồ'} ──▶ {visual.realLen || '10 000 cm (100 m) ngoài thực tế'}</div>
      </div>
    )
  }

  return null
}

export function Discover5Block({ b, upd, show, lineArt }) {
  const steps = b.steps || []
  const hasVisual = Boolean(b.visual && b.visual.kind)
  const wideVisual = hasVisual && ['unitLadder', 'mixedRay5', 'scaleBar'].includes(b.visual.kind)

  return (
    <div className={`rounded-xl border-2 p-2.5 ${lineArt ? 'border-black bg-white' : 'border-amber-300/90 bg-amber-50/45'}`}>
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-1.5">
        <span className={`rounded-md px-2 py-0.5 font-head text-[0.76em] font-extrabold uppercase tracking-wider ${lineArt ? 'border border-black bg-white text-black' : 'bg-amber-500 text-white'}`}>
          {b.badge || 'KHÁM PHÁ · QUAN SÁT MẪU'}
        </span>
        {b.title && (
          <span className="text-[0.88em] font-extrabold text-slate-900">
            <Editable value={b.title} onCommit={(v) => upd((x) => ({ ...x, title: v }))} />
          </span>
        )}
      </div>

      <div className={`grid gap-2.5 items-center ${hasVisual && !wideVisual ? 'grid-cols-1 sm:grid-cols-[0.95fr_1.35fr]' : 'grid-cols-1'}`}>
        {hasVisual && (
          <div className={`rounded-xl border p-2 ${lineArt ? 'border-black bg-white' : 'border-amber-200/80 bg-white/90'}`}>
            <DiscoverVisual visual={b.visual} lineArt={lineArt} />
          </div>
        )}
        <div className="flex flex-col gap-1.5 text-[0.9em]">
          {steps.map((st, idx) => (
            <div key={idx} className="flex items-start gap-1.5 leading-snug text-slate-800">
              <span className={`mt-0.5 inline-flex h-4 w-4 flex-none items-center justify-center rounded-full text-[0.74em] font-extrabold ${lineArt ? 'border border-black bg-white text-black' : 'bg-amber-200 text-amber-950'}`}>
                {idx + 1}
              </span>
              <div className="flex-1">
                <Editable
                  value={st}
                  multiline
                  onCommit={(v) => upd((x) => ({ ...x, steps: (x.steps || []).map((s, j) => (j === idx ? v : s)) }))}
                />
              </div>
            </div>
          ))}
          {b.formula && (
            <div className={`mt-0.5 rounded-lg border-l-4 px-2.5 py-1.5 text-[0.9em] font-extrabold ${lineArt ? 'border-black bg-white text-black' : 'border-indigo-600 bg-indigo-50/90 text-indigo-950'}`}>
              <Editable value={b.formula} multiline onCommit={(v) => upd((x) => ({ ...x, formula: v }))} />
            </div>
          )}
        </div>
      </div>

      {b.tryItem && (
        <div className={`mt-2 flex flex-wrap items-center gap-2 rounded-lg border border-dashed px-2.5 py-1.5 text-[0.88em] font-bold ${lineArt ? 'border-black bg-white' : 'border-amber-400 bg-white/90'}`}>
          <span className="text-amber-700">✦ Tự khám phá:</span>
          <Editable value={b.tryItem.prompt} onCommit={(v) => upd((x) => ({ ...x, tryItem: { ...x.tryItem, prompt: v } }))} />
          <span className={`inline-flex min-w-[4.5em] items-center justify-center rounded border px-2 py-0.5 font-extrabold ${lineArt ? 'border-black bg-white' : 'border-indigo-300 bg-indigo-50/60'}`}>
            {show ? <span className="ans"><RichMathText text={b.tryItem.ans} /></span> : <span className="text-slate-400">?</span>}
          </span>
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 1. BẢNG HÀNG SỐ THẬP PHÂN (Trăm | Chục | Đơn vị | , | Phần mười | Phần trăm | Phần nghìn)
 * ============================================================================ */
export function DecPlace5Block({ b, upd, show, lineArt }) {
  const rows = b.rows || []
  const setRow = (i, patch) => upd((x) => ({ ...x, rows: x.rows.map((r, j) => (j === i ? { ...r, ...patch } : r)) }))
  const border = lineArt ? 'border-black' : 'border-indigo-300'
  const headBgInt = lineArt ? 'bg-white text-black' : 'bg-indigo-100 text-indigo-950'
  const headBgFrac = lineArt ? 'bg-white text-black' : 'bg-amber-100 text-amber-950'

  return (
    <div className="overflow-x-auto">
      <table className={`w-full border-collapse text-center text-[0.86em] ${border}`}>
        <thead>
          <tr>
            <th rowSpan={2} className={`border px-1.5 py-1 font-extrabold ${border} ${headBgInt}`}>Số thập phân</th>
            <th colSpan={3} className={`border px-1 py-0.5 font-extrabold ${border} ${headBgInt}`}>Phần nguyên</th>
            <th rowSpan={2} className={`border px-1 py-0.5 font-extrabold ${border} bg-white`}>,</th>
            <th colSpan={3} className={`border px-1 py-0.5 font-extrabold ${border} ${headBgFrac}`}>Phần thập phân</th>
            <th rowSpan={2} className={`border px-1.5 py-1 font-extrabold ${border} ${headBgInt}`}>Đọc số</th>
          </tr>
          <tr className="text-[0.82em]">
            {['Trăm', 'Chục', 'Đơn vị'].map((h) => (
              <th key={h} className={`border px-1 py-0.5 font-bold ${border} ${headBgInt}`}>{h}</th>
            ))}
            {['Phần mười', 'Phần trăm', 'Phần nghìn'].map((h) => (
              <th key={h} className={`border px-1 py-0.5 font-bold ${border} ${headBgFrac}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const sp = splitDecimalPlaces(r.num)
            const readTxt = r.read || readDecimalVi(r.num)
            const hideNum = r.hide === 'num'
            const hideDigits = r.hide === 'digits'
            const hideRead = r.hide === 'read'
            const cellVals = [sp.tram, sp.chuc, sp.donvi, ',', sp.phanMuoi, sp.phanTram, sp.phanNghin]

            return (
              <tr key={i}>
                <td className={`border px-1.5 py-1.5 font-extrabold ${border}`}>
                  {hideNum ? (
                    show ? <span className="ans">{r.num}</span> : <span className="text-slate-400">?</span>
                  ) : (
                    <Editable value={r.num} onChange={(v) => setRow(i, { num: v, read: readDecimalVi(v) })} />
                  )}
                </td>
                {cellVals.map((val, ci) => (
                  <td key={ci} className={`border px-1 py-1.5 font-bold ${border} ${ci === 3 ? 'text-rose-600 font-extrabold' : ''}`}>
                    {ci === 3 ? ',' : hideDigits ? (
                      show ? <span className="ans">{val || '—'}</span> : (val ? <span className="text-slate-400">?</span> : '')
                    ) : val}
                  </td>
                ))}
                <td className={`border px-2 py-1.5 text-left text-[0.9em] ${border}`}>
                  {hideRead ? (
                    show ? <span className="ans">{readTxt}</span> : <span className="dline inline-block w-full">&nbsp;</span>
                  ) : (
                    <Editable value={readTxt} onChange={(v) => setRow(i, { read: v })} />
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* ============================================================================
 * 2. ĐẶT TÍNH SỐ THẬP PHÂN (THẲNG CỘT DẤU PHẨY) & SỐ ĐO THỜI GIAN
 * ============================================================================ */
function DecimalVerticalCard({ item, onChange, show, lineArt }) {
  const op = item.op || '+'
  const aStr = String(item.a ?? '0').replace(/\./g, ',')
  const bStr = String(item.b ?? '0').replace(/\./g, ',')
  const aVal = parseDecVN(aStr)
  const bVal = parseDecVN(bStr)

  if (op === ':' || op === '÷') {
    const res = Number.isFinite(aVal) && Number.isFinite(bVal) && bVal !== 0 ? aVal / bVal : null
    const decB = bStr.includes(',') ? bStr.split(',')[1].length : 0
    const shiftNote = decB > 0 ? `Dời dấu phẩy sang phải ${decB} chữ số` : 'Chia phần nguyên trước, viết dấu phẩy rồi chia tiếp'
    return (
      <div className={`rounded-xl border p-2.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50/30'}`}>
        <div className="mb-1.5 text-center font-extrabold text-slate-800">
          <Editable value={aStr} onChange={(v) => onChange({ a: v })} />
          <span className="mx-1">:</span>
          <Editable value={bStr} onChange={(v) => onChange({ b: v })} />
        </div>
        <div className="mx-auto grid w-fit grid-cols-[auto_auto] font-mono text-[1em] font-bold leading-snug">
          <div className="border-r-2 border-slate-800 pr-2 text-right">{aStr}</div>
          <div className="border-b-2 border-slate-800 pl-2">{bStr}</div>
          <div className="border-r-2 border-slate-800 pr-2 pt-1 text-right text-[0.85em]">
            {show ? <span className="ans">0</span> : <span className="inline-block h-6">&nbsp;</span>}
          </div>
          <div className="pl-2 pt-1">
            {show && res != null ? <span className="ans font-extrabold">{fmtDecVN(res, 4)}</span> : <span className="inline-block h-6">&nbsp;</span>}
          </div>
        </div>
        {show && (
          <div className="mt-1 text-center text-[0.75em] font-semibold text-rose-700">{shiftNote}</div>
        )}
      </div>
    )
  }

  if (op === '×') {
    const mul = computeDecMultiplication(aStr, bStr)
    return (
      <div className={`rounded-xl border p-2.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50/30'}`}>
        <div className="mx-auto flex w-fit flex-col items-end font-mono text-[1.05em] font-bold leading-snug">
          <div><Editable value={aStr} onChange={(v) => onChange({ a: v })} /></div>
          <div className="flex items-center gap-2">
            <span className="text-indigo-700">×</span>
            <Editable value={bStr} onChange={(v) => onChange({ b: v })} />
          </div>
          <div className="my-0.5 w-full border-t-2 border-slate-800" />
          {show ? (
            <>
              {mul.partials.length >= 2 && mul.partials.map((pt, pi) => (
                <div key={pi} className="ans text-[0.92em]" style={{ paddingRight: `${pt.shift * 0.62}em` }}>{pt.text}</div>
              ))}
              {mul.partials.length >= 2 && <div className="my-0.5 w-full border-t border-rose-500" />}
              <div className="ans font-extrabold">{mul.productFormatted}</div>
            </>
          ) : (
            <div className="h-10" />
          )}
        </div>
      </div>
    )
  }

  // Cộng / Trừ thẳng cột dấu phẩy ","
  const [ai = '0', af = ''] = aStr.split(',')
  const [bi = '0', bf = ''] = bStr.split(',')
  const res = Number.isFinite(aVal) && Number.isFinite(bVal)
    ? (op === '−' || op === '-' ? aVal - bVal : aVal + bVal)
    : null
  const [ri = '', rf = ''] = res != null ? fmtDecVN(res, 4).split(',') : ['', '']

  return (
    <div className={`rounded-xl border p-2.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50/30'}`}>
      <div className="mx-auto grid w-fit grid-cols-[1.2em_auto_auto_auto] items-center font-mono text-[1.05em] font-bold leading-snug">
        <span />
        <span className="text-right"><Editable value={ai} onChange={(v) => onChange({ a: af ? `${v},${af}` : v })} /></span>
        <span className="text-center text-rose-600">{af ? ',' : ''}</span>
        <span className="text-left"><Editable value={af} onChange={(v) => onChange({ a: v ? `${ai},${v}` : ai })} /></span>

        <span className="text-center text-indigo-700">{op}</span>
        <span className="text-right"><Editable value={bi} onChange={(v) => onChange({ b: bf ? `${v},${bf}` : v })} /></span>
        <span className="text-center text-rose-600">{bf ? ',' : ''}</span>
        <span className="text-left"><Editable value={bf} onChange={(v) => onChange({ b: v ? `${bi},${v}` : bi })} /></span>

        <div className="col-span-4 my-0.5 border-t-2 border-slate-800" />

        <span />
        <span className="ans text-right">{show ? ri : '\u00A0'}</span>
        <span className="ans text-center">{show && rf ? ',' : ''}</span>
        <span className="ans text-left">{show ? rf : '\u00A0'}</span>
      </div>
    </div>
  )
}

function TimeVerticalCard({ item, onChange, show, lineArt }) {
  const res = calcTimeMeasure(item)
  const op = item.op || '+'
  const u1 = item.u1 || 'giờ'
  const u2 = item.u2 || 'phút'

  return (
    <div className={`rounded-xl border p-2.5 ${lineArt ? 'border-black bg-white' : 'border-violet-200 bg-violet-50/30'}`}>
      <div className="mx-auto flex w-fit flex-col items-end font-semibold text-[0.95em] leading-snug">
        <div>
          <Editable value={String(item.a1)} onChange={(v) => onChange({ a1: Number(v) || 0 })} /> {u1}{' '}
          <Editable value={String(item.a2)} onChange={(v) => onChange({ a2: Number(v) || 0 })} /> {u2}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-extrabold text-indigo-700">{op}</span>
          {op === '×' || op === ':' ? (
            <Editable value={String(item.factor ?? 2)} onChange={(v) => onChange({ factor: Number(v) || 1 })} />
          ) : (
            <span>
              <Editable value={String(item.b1)} onChange={(v) => onChange({ b1: Number(v) || 0 })} /> {u1}{' '}
              <Editable value={String(item.b2)} onChange={(v) => onChange({ b2: Number(v) || 0 })} /> {u2}
            </span>
          )}
        </div>
        <div className="my-1 w-full border-t-2 border-slate-800" />
        {show ? (
          <div className="text-right">
            {res.borrowText && <div className="text-[0.8em] text-slate-600">{res.borrowText}</div>}
            <div className="ans font-extrabold">{res.rawText}</div>
            {res.needConvert && res.convText !== res.rawText && (
              <div className="ans font-extrabold text-rose-700">= {res.convText}</div>
            )}
          </div>
        ) : (
          <div className="h-9" />
        )}
      </div>
    </div>
  )
}

export function DecVertical5Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  const isTime = b.mode === 'time'
  return (
    <div className={`grid gap-2.5 ${isTime ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
      {items.map((it, i) => (
        isTime || it.kind === 'time'
          ? <TimeVerticalCard key={i} item={it} onChange={(p) => setItem(i, p)} show={show} lineArt={lineArt} />
          : <DecimalVerticalCard key={i} item={it} onChange={(p) => setItem(i, p)} show={show} lineArt={lineArt} />
      ))}
    </div>
  )
}

/* ============================================================================
 * 3. KHUNG SƠ ĐỒ ĐOẠN THẲNG TỔNG – TỈ & HIỆU – TỈ
 * ============================================================================ */
export function RatioWord5Block({ b, upd, show, lineArt, lineStyle }) {
  const mode = b.mode || 'sum' // 'sum' | 'diff'
  const p1 = Math.max(1, Math.min(9, Number(b.p1) || 2))
  const p2 = Math.max(1, Math.min(9, Number(b.p2) || 5))
  const totalVal = Number(b.totalVal) || 140
  const label1 = b.label1 || 'Số bé'
  const label2 = b.label2 || 'Số lớn'
  const unit = b.unit || ''

  const partsTotal = mode === 'sum' ? p1 + p2 : Math.abs(p2 - p1) || 1
  const onePart = totalVal / partsTotal
  const val1 = onePart * p1
  const val2 = onePart * p2

  const maxP = Math.max(p1, p2)
  const segW = Math.min(36, 210 / maxP)
  const x0 = 92
  const stroke = lineArt ? '#000' : '#312e81'

  return (
    <div className="flex flex-col gap-2">
      <div className="text-[0.98em] leading-relaxed">
        <RichMathText text={b.text || ''} />
      </div>

      {/* SVG Sơ đồ đoạn thẳng tự chia số phần bằng nhau */}
      <div className={`rounded-xl border p-2 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50/30'}`}>
        <div className="mb-1 text-[0.78em] font-extrabold uppercase tracking-wider text-indigo-700">
          Sơ đồ đoạn thẳng ({mode === 'sum' ? 'Tổng – Tỉ' : 'Hiệu – Tỉ'})
        </div>
        <svg viewBox="0 0 380 84" className="mx-auto w-full max-w-[420px]">
          {/* Đoạn 1 */}
          <text x={x0 - 8} y="25" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#0f172a">{label1}:</text>
          {Array.from({ length: p1 }, (_, i) => (
            <rect
              key={`p1-${i}`}
              x={x0 + i * segW}
              y="14"
              width={segW}
              height="14"
              fill={lineArt ? '#fff' : '#e0e7ff'}
              stroke={stroke}
              strokeWidth="1.5"
            />
          ))}
          <text x={x0 + p1 * segW + 8} y="25" fontSize="11" fontWeight="800" fill={show ? '#be123c' : '#475569'}>
            {show ? `${fmtDecVN(val1, 2)} ${unit}` : `? ${unit}`}
          </text>

          {/* Đoạn 2 */}
          <text x={x0 - 8} y="59" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#0f172a">{label2}:</text>
          {Array.from({ length: p2 }, (_, i) => (
            <rect
              key={`p2-${i}`}
              x={x0 + i * segW}
              y="48"
              width={segW}
              height="14"
              fill={lineArt ? '#fff' : '#fde68a'}
              stroke={stroke}
              strokeWidth="1.5"
            />
          ))}
          <text x={x0 + p2 * segW + 8} y="59" fontSize="11" fontWeight="800" fill={show ? '#be123c' : '#475569'}>
            {show ? `${fmtDecVN(val2, 2)} ${unit}` : `? ${unit}`}
          </text>

          {/* Ngoặc Tổng hoặc Hiệu */}
          {mode === 'sum' ? (
            <g>
              <path d={`M ${x0 + maxP * segW + 58} 12 Q ${x0 + maxP * segW + 68} 12 ${x0 + maxP * segW + 68} 38 Q ${x0 + maxP * segW + 68} 64 ${x0 + maxP * segW + 58} 64`} fill="none" stroke={stroke} strokeWidth="1.6" />
              <text x={x0 + maxP * segW + 74} y="42" fontSize="11.5" fontWeight="800" fill="#dc2626">
                {fmtDecVN(totalVal, 2)} {unit}
              </text>
            </g>
          ) : (
            <g>
              <line x1={x0 + Math.min(p1, p2) * segW} y1="68" x2={x0 + maxP * segW} y2="68" stroke="#dc2626" strokeWidth="1.6" />
              <line x1={x0 + Math.min(p1, p2) * segW} y1="63" x2={x0 + Math.min(p1, p2) * segW} y2="72" stroke="#dc2626" strokeWidth="1.5" />
              <line x1={x0 + maxP * segW} y1="63" x2={x0 + maxP * segW} y2="72" stroke="#dc2626" strokeWidth="1.5" />
              <text x={x0 + ((Math.min(p1, p2) + maxP) / 2) * segW} y="81" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">
                Hiệu: {fmtDecVN(totalVal, 2)} {unit}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Khung Bài giải */}
      <div className={`word-box rounded-xl border p-2.5 ${lineArt ? 'border-black bg-white' : 'border-slate-200 bg-white'}`}>
        <div className="mb-1 text-center text-[0.92em] font-extrabold underline">Bài giải</div>
        {show ? (
          <div className="ans flex flex-col gap-1 text-[0.92em]">
            <div>{mode === 'sum' ? `Tổng số phần bằng nhau là: ${p1} + ${p2} = ${partsTotal} (phần)` : `Hiệu số phần bằng nhau là: ${Math.max(p1, p2)} − ${Math.min(p1, p2)} = ${partsTotal} (phần)`}</div>
            <div>Giá trị của một phần là: {fmtDecVN(totalVal, 2)} : {partsTotal} = {fmtDecVN(onePart, 2)} {unit}</div>
            <div>{label1} là: {fmtDecVN(onePart, 2)} × {p1} = {fmtDecVN(val1, 2)} {unit}</div>
            <div>{label2} là: {fmtDecVN(onePart, 2)} × {p2} = {fmtDecVN(val2, 2)} {unit}</div>
            <div className="font-extrabold">Đáp số: {label1}: {fmtDecVN(val1, 2)} {unit}; {label2}: {fmtDecVN(val2, 2)} {unit}.</div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {Array.from({ length: b.lines || 5 }, (_, idx) => (
              <div key={idx} className={lineStyle === 'oly4' ? 'oly4-line' : 'dline h-6'} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
 * 4. KHỐI BIỂU ĐỒ HÌNH QUẠT TRÒN KÈM CÂU HỎI
 * ============================================================================ */
export function PieChart5Block({ b, upd, show, lineArt }) {
  const questions = b.questions || []
  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
      <div className="h-[175px] w-full">
        <PieChart5Svg p={{ title: b.chartTitle, slices: b.slices, hideIdx: b.hideIdx ?? -1 }} lineArt={lineArt} show={show} />
      </div>
      <div className="flex flex-col gap-2 text-[0.92em]">
        {questions.map((q, i) => (
          <div key={i} className="flex flex-col gap-0.5">
            <div className="font-semibold">
              <span className="font-extrabold text-indigo-700">{String.fromCharCode(97 + i)}) </span>
              <Editable value={q.q} onChange={(v) => upd((x) => ({ ...x, questions: x.questions.map((o, j) => (j === i ? { ...o, q: v } : o)) }))} />
            </div>
            <div className="pl-4">
              {show ? <span className="ans font-bold">{q.ans}</span> : <span className="dline inline-block w-full">&nbsp;</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
 * 5. KHUNG TÓM TẮT TOÁN CHUYỂN ĐỘNG ĐỀU (v - s - t)
 * ============================================================================ */
export function Motion5Block({ b, upd, show, lineArt, lineStyle }) {
  const find = b.find || 'v' // 'v' | 's' | 't'
  const s = Number(b.s) || 120
  const v = Number(b.v) || 48
  const t = Number(b.t) || 2.5
  const sUnit = b.sUnit || 'km'
  const tUnit = b.tUnit || 'giờ'
  const vUnit = b.vUnit || `${sUnit}/${tUnit}`
  const stroke = lineArt ? '#000' : '#312e81'

  let calcLine = ''
  let ansText = ''
  if (find === 'v') {
    const res = s / t
    calcLine = `${fmtDecVN(s, 2)} : ${fmtDecVN(t, 2)} = ${fmtDecVN(res, 2)} (${vUnit})`
    ansText = `${fmtDecVN(res, 2)} ${vUnit}`
  } else if (find === 's') {
    const res = v * t
    calcLine = `${fmtDecVN(v, 2)} × ${fmtDecVN(t, 2)} = ${fmtDecVN(res, 2)} (${sUnit})`
    ansText = `${fmtDecVN(res, 2)} ${sUnit}`
  } else {
    const res = s / v
    calcLine = `${fmtDecVN(s, 2)} : ${fmtDecVN(v, 2)} = ${fmtDecVN(res, 2)} (${tUnit})`
    ansText = `${fmtDecVN(res, 2)} ${tUnit}`
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="text-[0.98em] leading-relaxed">
        <Editable value={b.text || ''} onChange={(val) => upd((x) => ({ ...x, text: val }))} />
      </div>

      {/* SVG sơ đồ tuyến đường A -> B & Bảng tóm tắt s, v, t */}
      <div className={`grid grid-cols-1 items-center gap-2 rounded-xl border p-2 sm:grid-cols-[1.35fr_1fr] ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50/30'}`}>
        <svg viewBox="0 0 280 76" className="h-[72px] w-full">
          <line x1="26" y1="42" x2="254" y2="42" stroke={stroke} strokeWidth="2.4" />
          <circle cx="26" cy="42" r="4.5" fill={lineArt ? '#000' : '#4f46e5'} />
          <circle cx="254" cy="42" r="4.5" fill={lineArt ? '#000' : '#dc2626'} />
          <text x="26" y="62" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{b.from || 'A'}</text>
          <text x="254" y="62" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={stroke}>{b.to || 'B'}</text>
          {/* Mũi tên vận tốc */}
          <line x1="60" y1="22" x2="140" y2="22" stroke={lineArt ? '#000' : '#0ea5e9'} strokeWidth="2" />
          <polygon points="146,22 136,17 136,27" fill={lineArt ? '#000' : '#0ea5e9'} />
          <text x="102" y="15" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={lineArt ? '#000' : '#0369a1'}>
            v = {find === 'v' ? (show ? ansText : '?') : `${fmtDecVN(v, 2)} ${vUnit}`}
          </text>
          <text x="140" y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>
            s = {find === 's' ? (show ? ansText : '?') : `${fmtDecVN(s, 2)} ${sUnit}`} · t = {find === 't' ? (show ? ansText : '?') : `${fmtDecVN(t, 2)} ${tUnit}`}
          </text>
        </svg>

        <table className={`w-full border-collapse text-center text-[0.84em] ${lineArt ? 'border-black' : 'border-indigo-300'}`}>
          <thead>
            <tr className={lineArt ? 'bg-white' : 'bg-indigo-100/80'}>
              <th className="border border-indigo-300 px-1.5 py-0.5 font-extrabold">s</th>
              <th className="border border-indigo-300 px-1.5 py-0.5 font-extrabold">v</th>
              <th className="border border-indigo-300 px-1.5 py-0.5 font-extrabold">t</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-indigo-300 px-1.5 py-1 font-bold">{find === 's' ? (show ? <span className="ans">{ansText}</span> : '?') : `${fmtDecVN(s, 2)} ${sUnit}`}</td>
              <td className="border border-indigo-300 px-1.5 py-1 font-bold">{find === 'v' ? (show ? <span className="ans">{ansText}</span> : '?') : `${fmtDecVN(v, 2)} ${vUnit}`}</td>
              <td className="border border-indigo-300 px-1.5 py-1 font-bold">{find === 't' ? (show ? <span className="ans">{ansText}</span> : '?') : `${fmtDecVN(t, 2)} ${tUnit}`}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Bài giải */}
      <div className={`word-box rounded-xl border p-2.5 ${lineArt ? 'border-black bg-white' : 'border-slate-200 bg-white'}`}>
        <div className="mb-1 text-center text-[0.92em] font-extrabold underline">Bài giải</div>
        {show ? (
          <div className="ans flex flex-col gap-1 text-[0.92em]">
            <div>{b.solutionStatement || (find === 'v' ? 'Vận tốc của chuyển động là:' : find === 's' ? 'Quãng đường đi được là:' : 'Thời gian đi là:')}</div>
            <div className="pl-4 font-bold">{calcLine}</div>
            <div className="font-extrabold">Đáp số: {ansText}.</div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {Array.from({ length: b.lines || 4 }, (_, idx) => (
              <div key={idx} className={lineStyle === 'oly4' ? 'oly4-line' : 'dline h-6'} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
 * 6. BẢNG ĐỔI ĐƠN VỊ LỚP 5 (DIỆN TÍCH: km²–ha–m²–dm²–cm²–mm² | THỂ TÍCH: m³–dm³–cm³ | THỜI GIAN)
 * ============================================================================ */
export function UnitConv5Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  const group = b.group || 'area' // 'area' | 'volume' | 'time'
  const stripMap = {
    area: ['km²', 'ha', 'm²', 'dm²', 'cm²', 'mm²'],
    volume: ['m³', 'dm³ (lít)', 'cm³'],
    time: ['thế kỉ', 'năm', 'ngày', 'giờ', 'phút', 'giây'],
  }
  const strip = stripMap[group] || stripMap.area

  return (
    <div className="flex flex-col gap-2">
      {/* Dải nhắc thang đơn vị */}
      <div className="flex flex-wrap items-center justify-center gap-1 text-[0.78em] font-extrabold">
        {strip.map((u, idx) => (
          <React.Fragment key={u}>
            <span className={`rounded-md border px-2 py-0.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50 text-indigo-800'}`}>{u}</span>
            {idx < strip.length - 1 && <span className="text-slate-400">⇄</span>}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[0.96em]">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-1.5">
            {it.label && <span className="font-extrabold text-indigo-700">{it.label}</span>}
            <Editable value={it.left} onChange={(v) => setItem(i, { left: v })} />
            <span className="font-bold">=</span>
            <span className={`inline-flex min-w-[4.5em] items-center justify-center rounded border px-1.5 py-0.5 font-bold ${lineArt ? 'border-black bg-white' : 'border-indigo-300 bg-amber-50/60'}`}>
              {show ? <span className="ans">{it.ans}</span> : <span className="text-slate-400">?</span>}
            </span>
            {it.unit && <span className="font-semibold">{it.unit}</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ============================================================================
 * 7. MÔ PHỎNG PHÍM BẤM MÁY TÍNH CẦM TAY (BÀI 42–43)
 * ============================================================================ */
export function Calc5Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  return (
    <div className="flex flex-col gap-2.5">
      {items.map((it, i) => {
        const keys = Array.isArray(it.keys) ? it.keys : String(it.keys || '').split(/\s+/).filter(Boolean)
        return (
          <div key={i} className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-2 ${lineArt ? 'border-black bg-white' : 'border-slate-200 bg-slate-50/70'}`}>
            <div className="flex flex-wrap items-center gap-1">
              {it.label && <span className="mr-1 font-extrabold text-indigo-700">{it.label}</span>}
              {keys.map((k, ki) => {
                const isOp = ['+', '−', '-', '×', ':', '÷', '%', '=', 'C', 'AC'].includes(k)
                return (
                  <span
                    key={ki}
                    className={`inline-flex min-w-[1.85em] items-center justify-center rounded-md border px-1.5 py-0.5 font-mono text-[0.9em] font-extrabold shadow-[0_1px_0_rgba(15,23,42,0.2)] ${
                      lineArt
                        ? 'border-black bg-white text-black'
                        : isOp
                          ? 'border-indigo-400 bg-indigo-600 text-white'
                          : 'border-slate-300 bg-white text-slate-900'
                    }`}
                  >
                    {k}
                  </span>
                )
              })}
            </div>
            {/* Màn hình LCD */}
            <div className={`flex min-w-[7em] items-center justify-end rounded-lg border-2 px-2.5 py-1 font-mono text-[0.95em] font-extrabold ${lineArt ? 'border-black bg-white' : 'border-slate-700 bg-emerald-50 text-emerald-950'}`}>
              {show ? (
                <Editable value={String(it.ans ?? '')} onChange={(v) => setItem(i, { ans: v })} className="ans" />
              ) : (
                <span className="text-slate-400">?</span>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 8. KHUNG HỖN SỐ & TIA SỐ THẬP PHÂN
 * ============================================================================ */
export function MixedRay5Block({ b, setItem, show, lineArt }) {
  const conversions = b.items || []
  return (
    <div className="flex flex-col gap-2.5">
      <div className="h-[105px] w-full">
        <MixedRay5Svg p={{ start: b.start ?? 6, mode: b.mode || 'mixed', blanks: b.blanks || [3, 7] }} lineArt={lineArt} show={show} />
      </div>
      {conversions.length > 0 && (
        <div className="grid grid-cols-2 gap-2 text-[0.95em]">
          {conversions.map((it, i) => (
            <div key={i} className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50/30'}`}>
              <span className="font-bold">
                {it.label && <span className="mr-1 text-indigo-700">{it.label}</span>}
                <MathMixed w={it.w} n={it.n} d={it.d} />
              </span>
              <span className="font-bold">=</span>
              <span className="min-w-[4.5em] text-right font-extrabold">
                {show ? <span className="ans"><RichMathText text={it.ans} /></span> : <span className="text-slate-400">?</span>}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
