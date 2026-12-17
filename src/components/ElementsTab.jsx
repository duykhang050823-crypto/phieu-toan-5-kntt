import React, { useMemo, useState } from 'react'
import { BookOpen, Frame, Search, Sparkles, Sticker, X } from 'lucide-react'
import { normalizeVi } from '../data/themes'
import { G5_STICKER_CATS, G5_STICKERS, G5StickerSvg } from '../data/grade5Stickers'
import { G5_FRAME_GROUPS, G5_FRAME_PRESETS } from './Grade5Frames'
import { MATH_VIZ_PRESETS } from './MathVisualizers'
import { ADD_TYPES_CLASSIC, ADD_TYPES_NEW } from './SheetPreview'

const SUB_TABS = [
  { id: 'math5', label: 'Khối Toán 5', icon: BookOpen },
  { id: 'games', label: 'Bài sinh động', icon: Sparkles },
  { id: 'frames', label: 'Khung & Hình', icon: Frame },
  { id: 'stickers', label: 'Sticker Lớp 5', icon: Sticker },
]

// 12 Khối sư phạm SVG Toán 5 – KNTT
const PEDAGOGICAL_12 = [
  { id: 'g5_decplace', mode: 'block', label: '1. Bảng Hàng Số thập phân', desc: 'Trăm | Chục | Đơn vị | , | Phần mười | trăm | nghìn' },
  { id: 'g5_decvertical', mode: 'block', label: '2a. Đặt tính Số thập phân', desc: 'Cộng/trừ thẳng dấu phẩy , · Nhân/chia có bước tính' },
  { id: 'g5_timevertical', mode: 'block', label: '2b. Đặt tính Số đo thời gian', desc: 'Giờ–phút–giây (+ − × :) có dòng đổi đơn vị chuẩn' },
  { id: 'triTrap5', mode: 'viz', label: '3. Hình Tam giác & Hình Thang (đường cao h)', desc: 'SVG nhọn/vuông/tù & hình thang có đường cao nét đứt' },
  { id: 'circle5', mode: 'viz', label: '4. Đường tròn & Hình tròn (r, d)', desc: 'Tâm O, bán kính r, đường kính d, nửa tròn & hình ghép' },
  { id: 'g5_ratioword', mode: 'block', label: '5. Sơ đồ Tổng – Tỉ & Hiệu – Tỉ', desc: 'Tự chia số phần theo tỉ số a/b + ngoặc tổng/hiệu' },
  { id: 'solid3d5', mode: 'viz', label: '6. Hình hộp CN & Lập phương 3D', desc: 'Phối cảnh nét đứt cạnh khuất + lưới chia 1 cm³' },
  { id: 'nets3d5', mode: 'viz', label: '7. Hình khai triển (Nets) 3D', desc: 'Lập phương, hình hộp chữ nhật và hình trụ' },
  { id: 'g5_piechart', mode: 'block', label: '8. Biểu đồ Hình quạt tròn (Pie Chart)', desc: 'Nhập 3–5 mục % tự chia góc · Chế độ ẩn 1 phần (?)' },
  { id: 'g5_motion', mode: 'block', label: '9. Tóm tắt Toán Chuyển động đều (v–s–t)', desc: 'Sơ đồ tuyến đường A → B, mũi tên vận tốc & bảng s–v–t' },
  { id: 'g5_unitconv5', mode: 'block', label: '10. Bảng Đổi đơn vị Lớp 5', desc: 'km²–ha–m² · m³–dm³ (lít)–cm³ · Thời gian thập phân' },
  { id: 'g5_calc', mode: 'block', label: '11. Mô phỏng Máy tính cầm tay', desc: 'Chuỗi phím [7][8][0][×][5][%][=] & màn hình LCD' },
  { id: 'g5_mixedray', mode: 'block', label: '12. Hỗn số & Tia số thập phân', desc: 'Tia số 10 vạch (0→1 / 6→7) có ô ? & chuyển đổi' },
]

// 10 Dạng bài tập sinh động Lớp 5 (có Đáp án GV)
const GAMES_10 = [
  { id: 'g5_conv3in1', label: '1. Trạm Chuyển đổi "3 trong 1"', desc: 'PS thập phân ↔ Hỗn số ↔ Số thập phân ↔ %' },
  { id: 'g5_discount', label: '2. Phiếu Khuyến mại & Hoàn tiền (%)', desc: 'Thẻ sản phẩm giảm 15% / hoàn 5% tự tính giá' },
  { id: 'g5_netquiz', label: '3. Xưởng Gấp hình 3D (Hình khai triển)', desc: 'Khoanh chọn hình khai triển lập phương / hộp CN / trụ' },
  { id: 'g5_volchal', label: '4. Thử thách Thể tích khối ghép / Vật chìm', desc: 'Tính thể tích hòn đá thả vào bể nước 3D' },
  { id: 'g5_motiontbl', label: '5. Bảng Hành trình Chuyển động (s, v, t)', desc: 'Điền khuyết s, v, t kèm km/giờ & m/giây' },
  { id: 'g5_piedecode', label: '6. Giải mã Biểu đồ Hình quạt tròn', desc: 'Biểu đồ 4 phần + 3 câu hỏi đọc % và so sánh' },
  { id: 'g5_shiftmach', label: '7. Cỗ máy Nhân/Chia nhanh (×10, 0,1...)', desc: 'Chuỗi 4 chặng dời dấu phẩy liên hoàn' },
  { id: 'g5_mapscale', label: '8. Bản đồ Tỉ lệ mini (1 : 10 000)', desc: 'Sơ đồ công viên có thước cm → tính độ dài thật' },
  { id: 'g5_grade6chal', label: '9. Thử thách "Tư duy Chuyển cấp" (Lớp 6)', desc: 'Bài toán vận dụng cao ôn thi chuyển cấp THCS' },
  { id: 'g5_selfeval5', label: '10. Tự đánh giá & Chiến lược Lớp 5', desc: '3 mức độ làm chủ + ghi chú công thức dễ nhầm' },
]

export default function ElementsTab({ onAdd, onAddCanvas }) {
  const [subTab, setSubTab] = useState('math5')
  const [query, setQuery] = useState('')
  const [stickerCat, setStickerCat] = useState('all')

  const q = normalizeVi(query)

  const insertPed = (item) => {
    if (item.mode === 'block') {
      onAdd(item.id)
      return
    }
    const mv = MATH_VIZ_PRESETS.find((x) => x.vizType === item.id)
    if (mv) {
      onAddCanvas({ kind: 'mathviz', vizType: mv.vizType, w: mv.w, h: mv.h, params: { ...mv.params } })
    }
  }

  const filteredPed = useMemo(
    () => PEDAGOGICAL_12.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredGames = useMemo(
    () => GAMES_10.filter((x) => !q || normalizeVi(`${x.label} ${x.desc}`).includes(q)),
    [q],
  )
  const filteredFrames = useMemo(
    () => G5_FRAME_PRESETS.filter((x) => !q || x.searchKey.includes(q)),
    [q],
  )
  const filteredStickers = useMemo(
    () => G5_STICKERS.filter((s) => (stickerCat === 'all' || s.cat === stickerCat) && (!q || s.searchKey.includes(q))),
    [stickerCat, q],
  )

  return (
    <div className="flex flex-col gap-3">
      {/* Thanh tìm kiếm tiếng Việt không dấu */}
      <div className="relative">
        <Search size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm thành phần (vd: thap phan, hinh tron, 3D, van toc)…"
          aria-label="Tìm thành phần Toán 5"
          className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-8 pr-8 text-xs font-medium text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Xóa từ khóa"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* 4 Sub-tabs lọc nhanh chuẩn Studio */}
      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/70 p-1">
        {SUB_TABS.map(({ id, label, icon: I }) => {
          const on = subTab === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => setSubTab(id)}
              className={`flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-2 text-[11px] font-bold transition-all ${
                on
                  ? 'bg-white text-indigo-700 shadow-xs ring-1 ring-slate-200/80'
                  : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'
              }`}
            >
              <I size={13} />
              <span>{label}</span>
            </button>
          )
        })}
      </div>

      {/* TAB 1: KHỐI TOÁN 5 – KNTT (12 KHỐI SƯ PHẠM + ĐÁNH GIÁ) */}
      {subTab === 'math5' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">12 Khối sư phạm Toán 5 – KNTT</span>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">SGK T5</span>
            </div>
            <p className="mb-2.5 text-[11px] font-medium text-slate-500">Bấm chèn thẳng lên A4 · Tự đồng bộ Đáp án GV &amp; In Đen Trắng</p>
            <div className="flex flex-col gap-1.5">
              {filteredPed.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => insertPed(item)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-indigo-700">+ {item.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{item.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-xs font-extrabold tracking-tight text-slate-900">Đánh giá &amp; Khen thưởng Lớp 5</div>
            <div className="flex flex-col gap-1.5">
              <button type="button" onClick={() => onAdd('selfeval')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-indigo-300 hover:bg-white hover:shadow-xs">
                <span>+ Góc tự đánh giá &amp; Chinh phục</span><span className="text-[10px] font-semibold text-slate-400">3 mức</span>
              </button>
              <button type="button" onClick={() => onAdd('praise')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-indigo-300 hover:bg-white hover:shadow-xs">
                <span>+ Lời nhận xét của thầy/cô</span><span className="text-[10px] font-semibold text-slate-400">5 sao</span>
              </button>
              <button type="button" onClick={() => onAdd('footer')} className="flex h-9 cursor-pointer items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/70 px-2.5 text-xs font-bold text-indigo-800 transition-all hover:border-indigo-300 hover:bg-indigo-100/70">
                <span>+ Cụm chân trang đầy đủ</span><span className="text-[10px] font-bold text-indigo-600">Cả 2 khung</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 10 DẠNG BÀI TẬP SINH ĐỘNG + CƠ BẢN */}
      {subTab === 'games' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-tight text-slate-900">10 Dạng bài tập tư duy Lớp 5</span>
              <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">CHUYỂN CẤP</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {filteredGames.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onAdd(g.id)}
                  className="group flex cursor-pointer flex-col rounded-xl border border-slate-200/80 bg-slate-50/50 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-white hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-800 group-hover:text-sky-700">+ {g.label}</span>
                  <span className="text-[10.5px] font-medium text-slate-500">{g.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Dạng SGK &amp; Trò chơi mở rộng</div>
            <div className="grid grid-cols-2 gap-1.5">
              {[...ADD_TYPES_CLASSIC, ...ADD_TYPES_NEW].map(([t, l]) => (
                <button key={t} type="button" onClick={() => onAdd(t)}
                  className="min-h-[34px] cursor-pointer rounded-xl border border-slate-200/80 bg-slate-50/60 px-2 text-left text-[11px] font-semibold text-slate-700 transition-all hover:border-teal-300 hover:bg-white hover:text-teal-700 hover:shadow-xs">
                  + {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 16 KHUNG & HÌNH KHỐI TRANG TRÍ LỚP 5 + KÍ TỰ TOÁN */}
      {subTab === 'frames' && (
        <div className="flex flex-col gap-3">
          {G5_FRAME_GROUPS.map((grp) => {
            const list = filteredFrames.filter((f) => f.group === grp.id)
            if (!list.length) return null
            return (
              <div key={grp.id} className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">{grp.label}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {list.map((fr) => (
                    <button
                      key={fr.id}
                      type="button"
                      onClick={() => onAddCanvas({ kind: 'g5frame', frameId: fr.id, w: fr.w, h: fr.h, text: fr.text })}
                      className="group flex min-h-[48px] cursor-pointer flex-col justify-center rounded-xl border border-slate-200/80 bg-slate-50/60 px-2.5 py-1.5 text-left transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-sm"
                    >
                      <span className="text-[11px] font-bold leading-tight text-slate-800 group-hover:text-indigo-700">+ {fr.label}</span>
                      <span className="mt-0.5 truncate text-[9.5px] font-medium text-slate-500">{fr.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">Kí tự &amp; Đơn vị Toán 5 rời</div>
            <div className="flex flex-wrap gap-1.5">
              {['+', '−', '×', ':', '=', '>', '<', '?', '%', ',', 'cm²', 'ha', 'km²', 'cm³', 'dm³', 'm³', 'km/h', 'm/s'].map((sym) => (
                <button
                  key={sym}
                  type="button"
                  onClick={() => onAddCanvas({
                    kind: 'text',
                    text: sym,
                    w: sym.length > 1 ? 64 : 46,
                    h: 46,
                    style: { fontFamily: '"Baloo 2", sans-serif', fontSize: 20, bold: true, align: 'center', color: '#0f172a' },
                  })}
                  className="flex h-8 min-w-[34px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50/60 px-2 font-head text-sm font-bold text-slate-800 transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:bg-white hover:text-teal-700 hover:shadow-xs"
                >
                  {sym}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 60 STICKER SVG LỚP 5 (TRONG SUỐT 100%, 6 NHÓM) */}
      {subTab === 'stickers' && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-extrabold tracking-tight text-slate-900">60 Sticker SVG Lớp 5</span>
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">Trong suốt 100%</span>
          </div>
          <div className="thin-scroll mb-2.5 flex gap-1 overflow-x-auto pb-1">
            {G5_STICKER_CATS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setStickerCat(c.id)}
                className={`flex-none cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[10.5px] font-bold transition-all ${
                  stickerCat === c.id
                    ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-indigo-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {filteredStickers.map((st) => (
              <button
                key={st.id}
                type="button"
                title={st.label}
                onClick={() => onAddCanvas({ kind: 'g5sticker', stickerId: st.id, w: 80, h: 80 })}
                className="group flex h-[68px] cursor-pointer flex-col items-center justify-center rounded-xl border border-slate-200/70 bg-slate-50/40 p-1.5 transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-white hover:shadow-sm"
              >
                <G5StickerSvg id={st.id} size="36px" />
                <span className="mt-1 max-w-full truncate text-[9.5px] font-semibold text-slate-600 group-hover:text-indigo-700">{st.label}</span>
              </button>
            ))}
          </div>
          {filteredStickers.length === 0 && (
            <p className="py-4 text-center text-xs font-medium text-slate-400">Không tìm thấy sticker phù hợp.</p>
          )}
        </div>
      )}
    </div>
  )
}
