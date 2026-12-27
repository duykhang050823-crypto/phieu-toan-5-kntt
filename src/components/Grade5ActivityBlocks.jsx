import React from 'react'
import { Trophy } from 'lucide-react'
import Editable from './Editable'
import { RichMathText } from './MathFrac'
import { fmtDecVN, fmtVN, parseDecVN } from '../lib/math'
import { Nets3d5Svg, PieChart5Svg, Solid3d5Svg } from './Grade5Visualizers'
import { ArrowConnectorSvg } from './math-svg'

/* ============================================================================
 * 1. TRẠM CHUYỂN ĐỔI "3 TRONG 1" (PS thập phân ↔ Hỗn số ↔ Số thập phân ↔ %)
 * ============================================================================ */
export function Convert3In1Block({ b, upd, show, lineArt }) {
  const rows = b.rows || []
  const bd = lineArt ? 'border-black' : 'border-indigo-300'
  const thBg = lineArt ? 'bg-white text-black' : 'bg-indigo-100 text-indigo-950'
  const cell = (val, hidden) =>
    hidden
      ? (show ? <span className="ans font-extrabold"><RichMathText text={val} /></span> : <span className="text-slate-400">?</span>)
      : <span className="font-bold"><RichMathText text={val} /></span>

  return (
    <div className="overflow-x-auto">
      <table className={`w-full border-collapse text-center text-[0.9em] ${bd}`}>
        <thead>
          <tr>
            {['Phân số thập phân', 'Hỗn số', 'Số thập phân', 'Tỉ số phần trăm (%)'].map((h) => (
              <th key={h} className={`border px-2 py-1.5 font-extrabold ${bd} ${thBg}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className={`border px-2 py-1.5 ${bd}`}>{cell(r.decFrac, r.hide?.includes('decFrac'))}</td>
              <td className={`border px-2 py-1.5 ${bd}`}>{cell(r.mixed, r.hide?.includes('mixed'))}</td>
              <td className={`border px-2 py-1.5 ${bd}`}>{cell(r.dec, r.hide?.includes('dec'))}</td>
              <td className={`border px-2 py-1.5 ${bd}`}>{cell(r.pct, r.hide?.includes('pct'))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ============================================================================
 * 2. PHIẾU KHUYẾN MẠI & HOÀN TIỀN (%)
 * ============================================================================ */
export function Discount5Block({ b, setItem, show, lineArt }) {
  const items = b.items || []
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
      {items.map((it, i) => {
        const price = Number(it.price) || 0
        const pct = Number(it.pct) || 10
        const save = Math.round((price * pct) / 100)
        const finalPrice = price - save
        const isCashback = it.kind === 'cashback'
        return (
          <div key={i} className={`relative flex flex-col justify-between rounded-xl border-2 p-2.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-white'}`}>
            <span className={`absolute -top-2.5 right-2 rounded-full border px-2 py-0.5 text-[0.76em] font-extrabold ${lineArt ? 'border-black bg-white text-black' : isCashback ? 'border-emerald-300 bg-emerald-600 text-white' : 'border-rose-300 bg-rose-600 text-white'}`}>
              {isCashback ? `Hoàn ${pct}%` : `Giảm ${pct}%`}
            </span>
            <div className="mt-1 font-extrabold text-slate-900">
              <Editable value={it.name} onChange={(v) => setItem(i, { name: v })} />
            </div>
            <div className="mt-1 text-[0.86em] font-semibold text-slate-600">
              Giá niêm yết: <span className="font-extrabold text-slate-900">{fmtVN(price)} đ</span>
            </div>
            <div className="mt-2 border-t border-dashed border-slate-300 pt-1.5 text-[0.86em]">
              <div>{isCashback ? 'Tiền được hoàn:' : 'Tiền được giảm:'}{' '}
                {show ? <span className="ans font-bold">{fmtVN(save)} đ</span> : <span className="dline inline-block w-20">&nbsp;</span>}
              </div>
              <div className="mt-0.5 font-bold">{isCashback ? 'Thực chi:' : 'Giá sau giảm:'}{' '}
                {show ? <span className="ans font-extrabold">{fmtVN(finalPrice)} đ</span> : <span className="dline inline-block w-20">&nbsp;</span>}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 3. XƯỞNG GẤP HÌNH 3D (NHẬN DIỆN HÌNH KHAI TRIỂN)
 * ============================================================================ */
export function NetQuiz5Block({ b, show, lineArt }) {
  const choices = b.choices || []
  const correctIdx = Number(b.correct ?? 0)
  return (
    <div className="grid grid-cols-3 gap-2.5">
      {choices.map((ch, i) => {
        const isRight = i === correctIdx
        return (
          <div
            key={i}
            className={`flex flex-col items-center rounded-xl border-2 p-2 ${
              show && isRight
                ? 'border-rose-600 bg-rose-50/60'
                : lineArt
                  ? 'border-black bg-white'
                  : 'border-slate-200 bg-white'
            }`}
          >
            <div className="mb-1 flex w-full items-center justify-between text-[0.86em] font-extrabold">
              <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full border ${show && isRight ? 'border-rose-600 bg-rose-600 text-white' : 'border-indigo-300 bg-indigo-50 text-indigo-800'}`}>
                {String.fromCharCode(65 + i)}
              </span>
              {show && isRight && <span className="ans text-[0.82em]">✓ Đúng</span>}
            </div>
            <div className="h-[115px] w-full">
              <Nets3d5Svg p={ch.params} lineArt={lineArt} show={false} />
            </div>
            {ch.label && <div className="mt-1 text-[0.82em] font-bold text-slate-700">{ch.label}</div>}
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================================
 * 4. THỬ THÁCH ĐẾM & TÍNH THỂ TÍCH KHỐI GHÉP / VẬT CHÌM TRONG BỂ NƯỚC
 * ============================================================================ */
export function VolumeChallenge5Block({ b, upd, show, lineArt }) {
  const a = Number(b.a) || 5
  const bb = Number(b.b) || 4
  const h1 = Number(b.h1) || 3
  const h2 = Number(b.h2) || 4.5
  const volStone = Math.round(a * bb * (h2 - h1) * 100) / 100
  const stroke = lineArt ? '#000' : '#1e3a8a'

  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
      <div className="flex flex-col items-center">
        {b.mode === 'stone' ? (
          <svg viewBox="0 0 260 155" className="h-[145px] w-full">
            {/* Bể nước trước và sau khi thả hòn đá */}
            <rect x="20" y="28" width="90" height="86" fill="none" stroke={stroke} strokeWidth="2" />
            <rect x="21" y="68" width="88" height="45" fill={lineArt ? '#fff' : '#bae6fd'} stroke={stroke} strokeWidth="1" strokeDasharray={lineArt ? '3,2' : 'none'} />
            <text x="65" y="130" textAnchor="middle" fontSize="10" fontWeight="800" fill={stroke}>Mực nước: {fmtDecVN(h1, 1)} dm</text>

            <text x="128" y="76" textAnchor="middle" fontSize="16" fontWeight="800" fill={stroke}>→</text>

            <rect x="148" y="28" width="90" height="86" fill="none" stroke={stroke} strokeWidth="2" />
            <rect x="149" y="50" width="88" height="63" fill={lineArt ? '#fff' : '#7dd3fc'} stroke={stroke} strokeWidth="1" strokeDasharray={lineArt ? '3,2' : 'none'} />
            <ellipse cx="193" cy="100" rx="18" ry="10" fill={lineArt ? '#fff' : '#64748b'} stroke={stroke} strokeWidth="1.8" />
            <text x="193" y="130" textAnchor="middle" fontSize="10" fontWeight="800" fill="#dc2626">Dâng lên: {fmtDecVN(h2, 1)} dm</text>
            <text x="130" y="18" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>Đáy bể: {a} dm × {bb} dm</text>
          </svg>
        ) : (
          <div className="h-[155px] w-full">
            <Solid3d5Svg p={{ kind: 'box', a, b: bb, c: h1, unit: 'cm', showGrid: true }} lineArt={lineArt} show={show} />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1.5 text-[0.92em]">
        <div className="leading-relaxed">
          <Editable value={b.text} onChange={(v) => upd((x) => ({ ...x, text: v }))} />
        </div>
        {show ? (
          <div className="ans rounded-lg border border-rose-200 bg-rose-50/60 p-2 font-bold">
            {b.mode === 'stone' ? (
              <>
                <div>Chiều cao mực nước dâng thêm: {fmtDecVN(h2, 1)} − {fmtDecVN(h1, 1)} = {fmtDecVN(h2 - h1, 1)} (dm)</div>
                <div>Thể tích hòn đá: {a} × {bb} × {fmtDecVN(h2 - h1, 1)} = {fmtDecVN(volStone, 2)} (dm³)</div>
              </>
            ) : (
              <div>Thể tích khối hình là: {a} × {bb} × {h1} = {a * bb * h1} (cm³)</div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-2 pt-1">
            <div className="dline h-6" />
            <div className="dline h-6" />
            <div className="dline h-6" />
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
 * 5. BẢNG HÀNH TRÌNH CHUYỂN ĐỘNG (s, v, t)
 * ============================================================================ */
export function MotionTable5Block({ b, show, lineArt }) {
  const rows = b.rows || []
  const bd = lineArt ? 'border-black' : 'border-indigo-300'
  const thBg = lineArt ? 'bg-white text-black' : 'bg-indigo-100 text-indigo-950'

  return (
    <div className="overflow-x-auto">
      <table className={`w-full border-collapse text-center text-[0.9em] ${bd}`}>
        <thead>
          <tr>
            {['Phương tiện', 'Quãng đường (s)', 'Vận tốc (v)', 'Thời gian (t)'].map((h) => (
              <th key={h} className={`border px-2 py-1.5 font-extrabold ${bd} ${thBg}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className={`border px-2 py-1.5 font-bold ${bd}`}>{r.vehicle}</td>
              <td className={`border px-2 py-1.5 ${bd}`}>
                {r.hide === 's' ? (show ? <span className="ans font-extrabold">{r.s}</span> : <span className="text-slate-400">?</span>) : r.s}
              </td>
              <td className={`border px-2 py-1.5 ${bd}`}>
                {r.hide === 'v' ? (show ? <span className="ans font-extrabold">{r.v}</span> : <span className="text-slate-400">?</span>) : r.v}
              </td>
              <td className={`border px-2 py-1.5 ${bd}`}>
                {r.hide === 't' ? (show ? <span className="ans font-extrabold">{r.t}</span> : <span className="text-slate-400">?</span>) : r.t}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/* ============================================================================
 * 6. GIẢI MÃ BIỂU ĐỒ HÌNH QUẠT TRÒN
 * ============================================================================ */
export function PieDecode5Block({ b, upd, show, lineArt }) {
  const questions = b.questions || []
  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
      <div className="h-[175px] w-full">
        <PieChart5Svg p={{ title: b.chartTitle, slices: b.slices, hideIdx: b.hideIdx ?? 3 }} lineArt={lineArt} show={show} />
      </div>
      <div className="flex flex-col gap-2 text-[0.9em]">
        {questions.map((q, i) => (
          <div key={i}>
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
 * 7. CỖ MÁY NHÂN/CHIA NHANH (× 10, 100, 0,1 & : 10, 100, 0,01)
 * ============================================================================ */
export function ShiftMachine5Block({ b, upd, show, lineArt }) {
  const startVal = parseDecVN(b.start ?? '12,45')
  const hops = b.hops || [
    { label: '× 10', factor: 10 },
    { label: ': 100', factor: 0.01 },
    { label: '× 1 000', factor: 1000 },
    { label: '× 0,01', factor: 0.01 },
  ]
  const vals = [startVal]
  hops.forEach((h) => {
    const prev = vals[vals.length - 1]
    vals.push(Math.round(prev * (Number(h.factor) || 1) * 1e6) / 1e6)
  })

  return (
    <div className="flex flex-wrap items-center justify-center gap-1.5 py-1">
      <div className={`rounded-xl border-2 px-3 py-2 font-mono text-[1em] font-extrabold ${lineArt ? 'border-black bg-white' : 'border-indigo-500 bg-indigo-50 text-indigo-900'}`}>
        <Editable value={String(b.start ?? '12,45')} onChange={(v) => upd((x) => ({ ...x, start: v }))} />
      </div>
      {hops.map((h, i) => (
        <React.Fragment key={i}>
          <ArrowConnectorSvg label={h.label} width={44} lineArt={lineArt} />
          <div className={`min-w-[4.5em] rounded-xl border-2 px-2.5 py-2 text-center font-mono text-[0.98em] font-extrabold ${lineArt ? 'border-black bg-white' : 'border-amber-400 bg-amber-50/70'}`}>
            {show ? <span className="ans">{fmtDecVN(vals[i + 1], 4)}</span> : <span className="text-amber-700">?</span>}
          </div>
        </React.Fragment>
      ))}
    </div>
  )
}

/* ============================================================================
 * 8. BẢN ĐỒ TỈ LỆ MINI (1 : 10 000)
 * ============================================================================ */
export function MapScale5Block({ b, show, lineArt }) {
  const scale = Number(b.scale) || 10000
  const abCm = Number(b.abCm) || 4
  const bcCm = Number(b.bcCm) || 3
  const realAB = (abCm * scale) / 100
  const realBC = (bcCm * scale) / 100
  const stroke = lineArt ? '#000' : '#1e3a8a'

  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1.2fr_1fr]">
      <div className={`rounded-xl border-2 p-2 ${lineArt ? 'border-black bg-white' : 'border-sky-300 bg-sky-50/30'}`}>
        <div className="mb-1 flex items-center justify-between text-[0.78em] font-extrabold text-sky-900">
          <span>BẢN ĐỒ TUYẾN ĐƯỜNG CÔNG VIÊN</span>
          <span className="rounded bg-white px-1.5 py-0.5 border border-sky-200">Tỉ lệ 1 : {fmtVN(scale)}</span>
        </div>
        <svg viewBox="0 0 280 110" className="h-[105px] w-full">
          <path d="M 32 78 L 152 34 L 248 72" fill="none" stroke={stroke} strokeWidth="2.5" strokeDasharray="6,4" />
          <circle cx="32" cy="78" r="5" fill={lineArt ? '#000' : '#4f46e5'} />
          <circle cx="152" cy="34" r="5" fill={lineArt ? '#000' : '#0ea5e9'} />
          <circle cx="248" cy="72" r="5" fill={lineArt ? '#000' : '#dc2626'} />
          <text x="32" y="96" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>Cổng A</text>
          <text x="152" y="22" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>Hồ B</text>
          <text x="248" y="90" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={stroke}>Nhà sách C</text>
          <text x="86" y="48" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">{abCm} cm</text>
          <text x="206" y="46" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#dc2626">{bcCm} cm</text>
        </svg>
      </div>
      <div className="flex flex-col gap-2 text-[0.9em]">
        <div>
          <span className="font-extrabold text-indigo-700">a) </span>Độ dài thật đoạn đường AB là:{' '}
          {show ? <span className="ans font-extrabold">{fmtVN(realAB)} m</span> : <span className="dline inline-block w-24">&nbsp;</span>}
        </div>
        <div>
          <span className="font-extrabold text-indigo-700">b) </span>Độ dài thật đoạn đường BC là:{' '}
          {show ? <span className="ans font-extrabold">{fmtVN(realBC)} m</span> : <span className="dline inline-block w-24">&nbsp;</span>}
        </div>
        <div>
          <span className="font-extrabold text-indigo-700">c) </span>Tổng quãng đường từ A qua B đến C dài:{' '}
          {show ? <span className="ans font-extrabold">{fmtVN(realAB + realBC)} m ({fmtDecVN((realAB + realBC) / 1000, 2)} km)</span> : <span className="dline inline-block w-28">&nbsp;</span>}
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
 * 9. GÓC THỬ THÁCH "TƯ DUY CHUYỂN CẤP" (NÂNG CAO VÀO LỚP 6)
 * ============================================================================ */
export function Grade6Challenge5Block({ b, upd, show, lineArt }) {
  return (
    <div
      className="challenge-card rounded-xl border-[1.5px] border-dashed p-3"
      style={{
        borderColor: lineArt ? '#000000' : 'var(--goal-accent, #7c3aed)',
        backgroundColor: lineArt ? '#ffffff' : 'var(--goal-tint, rgba(124, 58, 237, 0.055))',
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      <div className="mb-1.5 flex items-center gap-2">
        <span
          className="goal-pill inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-head text-[0.76em] font-extrabold uppercase tracking-wider"
          style={{
            backgroundColor: lineArt ? '#ffffff' : 'var(--goal-accent, #7c3aed)',
            color: lineArt ? '#000000' : '#ffffff',
            border: lineArt ? '1.5px solid #000000' : 'none',
          }}
        >
          <Trophy size={12} /> GÓC THỬ THÁCH · TƯ DUY
        </span>
        <span className="text-[0.82em] font-bold" style={{ color: lineArt ? '#000000' : 'var(--goal-accent, #6d28d9)' }}>
          Vận dụng mở rộng Lớp 5
        </span>
      </div>
      <div className="text-[0.95em] font-semibold leading-relaxed text-slate-900">
        <Editable value={b.question} multiline onChange={(v) => upd((x) => ({ ...x, question: v }))} />
      </div>
      {show ? (
        <div className="ans mt-2 rounded-lg border border-rose-200 bg-white/90 p-2 text-[0.9em] font-bold">
          Hướng dẫn &amp; Đáp án: {b.answer}
        </div>
      ) : (
        <div className="mt-2 flex flex-col gap-2">
          <div className="dline h-6" />
          <div className="dline h-6" />
        </div>
      )}
    </div>
  )
}

/* ============================================================================
 * 10. KHUNG "TỰ ĐÁNH GIÁ & CHIẾN LƯỢC HỌC TẬP LỚP 5"
 * ============================================================================ */
export function SelfEval5Block({ b, upd, lineArt }) {
  const levels = [
    { label: 'Làm chủ kiến thức', desc: 'Hiểu sâu, tự tin giải đúng hết' },
    { label: 'Cần luyện thêm', desc: 'Hiểu cách làm, còn nhầm tính toán' },
    { label: 'Cần xem lại công thức', desc: 'Cần thầy/cô hướng dẫn thêm' },
  ]
  return (
    <div className={`rounded-xl border-2 p-2.5 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-indigo-50/30'}`}>
      <div className="mb-2 flex items-center justify-between">
        <span className="font-head text-[0.95em] font-extrabold text-indigo-900">Tự đánh giá &amp; Chiến lược học tập Lớp 5</span>
        <span className="text-[0.76em] font-bold text-slate-500">Đánh dấu ✓ vào ô phù hợp</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[0.84em]">
        {levels.map((lv) => (
          <div key={lv.label} className={`flex items-start gap-2 rounded-lg border p-2 ${lineArt ? 'border-black bg-white' : 'border-indigo-200 bg-white'}`}>
            <span className="mt-0.5 inline-block h-4 w-4 flex-none rounded border-2 border-slate-500" />
            <div>
              <div className="font-extrabold text-slate-900">{lv.label}</div>
              <div className="text-[0.86em] text-slate-500">{lv.desc}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-[0.85em]">
        <span className="flex-none font-extrabold text-indigo-800">Công thức dễ nhầm cần nhớ:</span>
        <div className="flex-1">
          <Editable value={b.tipNote || ''} placeholder="…………………………………………………………………………" onChange={(v) => upd((x) => ({ ...x, tipNote: v }))} />
        </div>
      </div>
    </div>
  )
}
