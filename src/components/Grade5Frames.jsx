import React from 'react'
import Editable from './Editable'
import { normalizeVi } from '../data/themes'

export const G5_FRAME_GROUPS = [
  { id: 'formula5', label: 'Sổ tay Công thức Lớp 5 (5)' },
  { id: 'study5', label: 'Highlight · Cornell · Phân tích (4)' },
  { id: 'header5', label: 'Tiêu đề 3D · Dữ liệu · Chuyển cấp (4)' },
  { id: 'work5', label: 'Dải phân cách & Ô nháp kĩ thuật (3)' },
]

const RAW_G5_FRAMES = [
  // 1. Sổ tay Công thức Lớp 5 (5)
  ['g5_f_tri_trap', 'formula5', 'Thẻ Công thức Tam giác & Hình thang', 'S△ = (a × h) : 2 · Sthang = (a + b) × h : 2', 340, 96, 'Tam giác: S = (a × h) : 2 · Hình thang: S = (a + b) × h : 2'],
  ['g5_f_circle', 'formula5', 'Thẻ Công thức Hình tròn (π ≈ 3,14)', 'C = 3,14 × d · S = 3,14 × r × r', 330, 92, 'Hình tròn: C = 3,14 × d = 3,14 × 2 × r · S = 3,14 × r × r'],
  ['g5_f_solid3d', 'formula5', 'Thẻ Công thức Hình khối 3D', 'Sxq, Stp, V hình hộp CN & lập phương', 340, 102, 'HHCN: Sxq = (a + b) × 2 × c · V = a × b × c | Lập phương: V = a × a × a'],
  ['g5_f_motion', 'formula5', 'Thẻ Tam giác Công thức v – s – t', 'v = s : t · s = v × t · t = s : v', 330, 96, 'Chuyển động đều: v = s : t · s = v × t · t = s : v (cùng đơn vị đo)'],
  ['g5_f_pct_ratio', 'formula5', 'Thẻ Tỉ số % & Tổng/Hiệu – Tỉ', 'Cách tìm tỉ số % và giá trị %', 340, 96, 'Tỉ số % của a và b: (a : b) × 100% · Tìm m% của A: A × m : 100'],

  // 2. Highlight, Cornell & Rô-bốt phân tích (4)
  ['g5_f_highlight', 'study5', 'Khung Highlight Hiện đại', 'Đánh dấu mẹo giải nhanh & lỗi hay nhầm', 310, 82, 'Lưu ý quan trọng: Kiểm tra cùng đơn vị đo trước khi thay vào công thức!'],
  ['g5_f_cornell', 'study5', 'Bảng Cornell Notes Lớp 5', 'Cột công thức bên trái · Diễn giải bên phải', 340, 145, 'Công thức | Ví dụ & Ghi chú'],
  ['g5_f_robot_an', 'study5', 'Khung thoại Rô-bốt Phân tích', 'Gợi ý chiến lược giải bài toán khó', 310, 92, 'Rô-bốt phân tích: Đổi thời gian sang số thập phân trước khi tính vận tốc nhé!'],
  ['g5_f_washi_pro', 'study5', 'Thẻ Washi Caro Học thuật', 'Ghi nhớ bảng đổi đơn vị đo Lớp 5', 300, 108, '1 km² = 100 ha · 1 ha = 10 000 m² · 1 m³ = 1 000 dm³ (lít)'],

  // 3. Tiêu đề 3D, Dashboard & Ôn thi Chuyển cấp (4)
  ['g5_f_hdr_3d', 'header5', 'Tiêu đề Xưởng 3D Isometric', 'Khung vát góc kĩ thuật Navy – Cyan', 340, 58, 'PHẦN I. HÌNH HỌC & ĐO LƯỜNG 3D'],
  ['g5_f_hdr_dash', 'header5', 'Thẻ Tiêu đề Dashboard Dữ liệu', 'Có thanh tiến độ % hiện đại ở góc', 340, 60, 'PHÂN TÍCH DỮ LIỆU & TỈ SỐ PHẦN TRĂM'],
  ['g5_f_hdr_exam', 'header5', 'Tiêu đề Đề Ôn thi Chuyển cấp 6', 'Thanh học thuật Indigo – Vàng đồng', 340, 58, 'CHUYÊN ĐỀ ÔN THI VÀO LỚP 6'],
  ['g5_f_hdr_speed', 'header5', 'Tiêu đề Đường đua Chuyển động', 'Kèm vạch chia tốc độ km/h', 340, 58, 'CHUYÊN ĐỀ TOÁN CHUYỂN ĐỘNG ĐỀU'],

  // 4. Dải phân cách kĩ thuật & Ô nháp chia cột (3)
  ['g5_f_div_tech', 'work5', 'Dải phân cách Kĩ thuật', 'Vạch chia tỉ lệ sắc nét giữa các phần', 390, 28, ''],
  ['g5_f_div_arrow', 'work5', 'Dải phân cách Đường bay v–s–t', 'Đường bay nét đứt tinh tế', 390, 28, ''],
  ['g5_f_scratch2', 'work5', 'Ô nháp Chia cột Đặt tính', 'Cột Nháp tính toán · Cột Kiểm tra lại', 340, 140, 'ĐẶT TÍNH NHÁP | THỬ LẠI KẾT QUẢ'],
]

export const G5_FRAME_PRESETS = RAW_G5_FRAMES.map(([id, group, label, desc, w, h, text]) => ({
  id, group, label, desc, w, h, text,
  searchKey: normalizeVi(`${label} ${desc} ${group}`),
}))

export function G5FrameContent({ item, onUpdate, lineArt }) {
  const f = item.frameId || item.shape
  const st = item.style || {}
  const fs = st.fontSize ? `${st.fontSize}pt` : '11.5pt'
  const txtCol = lineArt ? '#000000' : (st.color || '#0f172a')

  // 1. Sổ tay Công thức Lớp 5
  const formulaMap = {
    g5_f_tri_trap: { tag: 'SỔ TAY CÔNG THỨC: TAM GIÁC & HÌNH THANG', col: '#4338ca', bg: '#eef2ff' },
    g5_f_circle: { tag: 'SỔ TAY CÔNG THỨC: ĐƯỜNG TRÒN & HÌNH TRÒN', col: '#0369a1', bg: '#f0f9ff' },
    g5_f_solid3d: { tag: 'SỔ TAY CÔNG THỨC: HÌNH KHỐI 3D (Sxq, Stp, V)', col: '#0f766e', bg: '#f0fdfa' },
    g5_f_motion: { tag: 'SỔ TAY CÔNG THỨC: CHUYỂN ĐỘNG ĐỀU (v – s – t)', col: '#be123c', bg: '#fff1f2' },
    g5_f_pct_ratio: { tag: 'SỔ TAY CÔNG THỨC: TỈ SỐ PHẦN TRĂM (%)', col: '#6d28d9', bg: '#f5f3ff' },
  }
  if (formulaMap[f]) {
    const m = formulaMap[f]
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2" style={{ borderColor: lineArt ? '#000' : m.col, background: lineArt ? '#fff' : (st.bg || m.bg) }}>
        <div className="px-2.5 py-1 font-head text-[0.74em] font-extrabold tracking-wide" style={{ background: lineArt ? '#fff' : m.col, color: lineArt ? '#000' : '#fff', borderBottom: lineArt ? '1.5px solid #000' : 'none' }}>
          {m.tag}
        </div>
        <div className="flex flex-1 items-center px-3 py-1.5 font-bold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 2. Highlight / Cornell / Robot / Washi
  if (f === 'g5_f_highlight') {
    return (
      <div className="flex h-full w-full items-center rounded-xl border border-slate-300 bg-white px-3.5 py-2" style={{ borderLeft: `6px solid ${lineArt ? '#000' : '#4f46e5'}`, borderColor: lineArt ? '#000' : undefined }}>
        <div className="w-full rounded px-1.5 py-0.5 font-bold" style={{ background: lineArt ? '#fff' : 'linear-gradient(180deg, transparent 54%, #e0e7ff 54%)', fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  if (f === 'g5_f_cornell') {
    const [lh, rh] = String(item.text || 'Công thức | Ví dụ & Ghi chú').split('|')
    return (
      <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#4338ca' }}>
        <div className="grid grid-cols-[35%_1fr] border-b-2 text-[0.8em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#4338ca', background: lineArt ? '#fff' : '#eef2ff' }}>
          <div className="border-r-2 px-2 py-1" style={{ borderColor: lineArt ? '#000' : '#4338ca' }}>{lh?.trim()}</div>
          <div className="px-2 py-1">{rh?.trim()}</div>
        </div>
        <div className="grid flex-1 grid-cols-[35%_1fr]">
          <div className="border-r-2 p-2" style={{ borderColor: lineArt ? '#000' : '#4338ca' }} />
          <div className="flex flex-col justify-around px-2 py-1">
            <div className="dline" /><div className="dline" /><div className="dline" />
          </div>
        </div>
      </div>
    )
  }

  if (f === 'g5_f_robot_an') {
    return (
      <div className="flex h-full w-full items-center gap-2.5 rounded-2xl border-2 px-3 py-2" style={{ borderColor: lineArt ? '#000' : '#0891b2', background: lineArt ? '#fff' : '#ecfeff' }}>
        <svg viewBox="0 0 40 40" className="h-9 w-9 flex-none">
          <rect x="6" y="10" width="28" height="22" rx="6" fill={lineArt ? '#fff' : '#e0f2fe'} stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2" />
          <circle cx="15" cy="20" r="3" fill={lineArt ? '#000' : '#0284c7'} />
          <circle cx="25" cy="20" r="3" fill={lineArt ? '#000' : '#0284c7'} />
          <path d="M15 27h10" stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="10" x2="20" y2="4" stroke={lineArt ? '#000' : '#0369a1'} strokeWidth="2" />
          <circle cx="20" cy="4" r="2.2" fill={lineArt ? '#000' : '#f59e0b'} />
        </svg>
        <div className="flex-1 font-semibold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  if (f === 'g5_f_washi_pro') {
    return (
      <div className="relative flex h-full w-full items-center rounded-xl border-2 bg-white px-3.5 pt-4 pb-2" style={{ borderColor: lineArt ? '#000' : '#475569' }}>
        <div className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-1 rounded border" style={{ borderColor: lineArt ? '#000' : '#6366f1', background: lineArt ? '#fff' : 'repeating-linear-gradient(45deg,#e0e7ff,#e0e7ff 5px,#c7d2fe 5px,#c7d2fe 10px)' }} />
        <div className="w-full font-bold" style={{ fontSize: fs, color: txtCol }}>
          <Editable value={item.text} multiline onCommit={(text) => onUpdate({ text })} />
        </div>
      </div>
    )
  }

  // 3. Tiêu đề
  if (['g5_f_hdr_3d', 'g5_f_hdr_dash', 'g5_f_hdr_exam', 'g5_f_hdr_speed'].includes(f)) {
    const col = { g5_f_hdr_3d: '#1e3a8a', g5_f_hdr_dash: '#4f46e5', g5_f_hdr_exam: '#312e81', g5_f_hdr_speed: '#be123c' }[f]
    return (
      <div className="flex h-full w-full items-center justify-between rounded-xl border-2 px-3.5" style={{ borderColor: lineArt ? '#000' : col, background: lineArt ? '#fff' : col, color: lineArt ? '#000' : '#fff' }}>
        <div className="font-head font-extrabold tracking-wide" style={{ fontSize: fs }}>
          <Editable value={item.text} onCommit={(text) => onUpdate({ text })} />
        </div>
        {f === 'g5_f_hdr_dash' && (
          <div className="flex items-center gap-1.5 text-[0.72em] font-extrabold">
            <span className="inline-block h-2 w-12 overflow-hidden rounded-full bg-white/30">
              <span className="block h-full w-3/4 bg-emerald-300" />
            </span>
            <span>75%</span>
          </div>
        )}
      </div>
    )
  }

  // 4. Dải phân cách & Ô nháp
  if (f === 'g5_f_div_tech' || f === 'g5_f_div_arrow') {
    const c = lineArt ? '#000' : '#4338ca'
    return (
      <svg viewBox="0 0 390 28" className="h-full w-full">
        <line x1="8" y1="14" x2="382" y2="14" stroke={c} strokeWidth="1.6" strokeDasharray={f === 'g5_f_div_arrow' ? '6,4' : 'none'} />
        {f === 'g5_f_div_tech' ? (
          Array.from({ length: 13 }, (_, i) => <line key={i} x1={20 + i * 29} y1={i % 2 === 0 ? 7 : 10} x2={20 + i * 29} y2={i % 2 === 0 ? 21 : 18} stroke={c} strokeWidth="1.4" />)
        ) : (
          <>
            <circle cx="14" cy="14" r="4" fill={c} />
            <polygon points="384,14 373,9 373,19" fill={c} />
          </>
        )}
      </svg>
    )
  }

  // g5_f_scratch2
  const [c1, c2] = String(item.text || 'ĐẶT TÍNH NHÁP | THỬ LẠI KẾT QUẢ').split('|')
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border-2 bg-white" style={{ borderColor: lineArt ? '#000' : '#334155' }}>
      <div className="grid grid-cols-2 border-b-2 text-center text-[0.78em] font-extrabold" style={{ borderColor: lineArt ? '#000' : '#334155', background: lineArt ? '#fff' : '#f1f5f9' }}>
        <div className="border-r-2 py-1" style={{ borderColor: lineArt ? '#000' : '#334155' }}>{c1?.trim()}</div>
        <div className="py-1">{c2?.trim()}</div>
      </div>
      <div className="grid flex-1 grid-cols-2">
        <div className="border-r-2 border-dashed border-slate-300" />
        <div />
      </div>
    </div>
  )
}
