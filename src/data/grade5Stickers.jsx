import React from 'react'
import { normalizeVi } from './themes'

// 60 Sticker SVG Lớp 5 – KNTT (Trong suốt 100%, nét sắc, in màu & photocopy đen trắng đều rõ)
// Chia đúng 6 nhóm × 10 sticker/nhóm.

export const G5_STICKER_CATS = [
  { id: 'all', label: 'Tất cả (60)' },
  { id: 'geo3d', label: 'Hình 3D & Phẳng (10)' },
  { id: 'motion', label: 'Chuyển động (10)' },
  { id: 'data', label: 'Thống kê & % (10)' },
  { id: 'science', label: 'Khoa học T5 (10)' },
  { id: 'badges', label: 'Huy hiệu Lớp 5 (10)' },
  { id: 'study', label: 'Sổ tay Học thuật (10)' },
]

// [id, cat, label, svgFn]
const mkSvg = (body) => ({ lineArt }) => {
  const s = lineArt ? '#000000' : undefined
  return (
    <svg viewBox="0 0 64 64" className={`h-full w-full ${lineArt ? 'svg-lineart' : ''}`} fill="none" xmlns="http://www.w3.org/2000/svg">
      {body(s)}
    </svg>
  )
}

const RAW_G5_STICKERS = [
  // ===== 1. HÌNH KHỐI 3D & HÌNH HỌC PHẲNG (10) =====
  ['g5_cube3d', 'geo3d', 'Khối lập phương 3D', mkSvg(() => (
    <>
      <polygon points="14,22 32,12 50,22 32,32" fill="#e0e7ff" stroke="#312e81" strokeWidth="2.2" />
      <polygon points="14,22 32,32 32,52 14,42" fill="#c7d2fe" stroke="#312e81" strokeWidth="2.2" />
      <polygon points="50,22 32,32 32,52 50,42" fill="#a5b4fc" stroke="#312e81" strokeWidth="2.2" />
      <line x1="32" y1="12" x2="32" y2="32" stroke="#312e81" strokeWidth="1.2" strokeDasharray="3 2" />
    </>
  ))],
  ['g5_box3d', 'geo3d', 'Hình hộp chữ nhật 3D', mkSvg(() => (
    <>
      <polygon points="10,26 24,16 54,16 40,26" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="2.2" />
      <rect x="10" y="26" width="30" height="24" fill="#eff6ff" stroke="#1e3a8a" strokeWidth="2.2" />
      <polygon points="40,26 54,16 54,40 40,50" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="2.2" />
      <line x1="24" y1="16" x2="24" y2="40" stroke="#1e3a8a" strokeWidth="1.2" strokeDasharray="3 2" />
    </>
  ))],
  ['g5_cylinder', 'geo3d', 'Hình trụ 3D', mkSvg(() => (
    <>
      <path d="M16 18v28c0 4.4 7.2 8 16 8s16-3.6 16-8V18" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.2" />
      <ellipse cx="32" cy="18" rx="16" ry="7" fill="#99f6e4" stroke="#0f766e" strokeWidth="2.2" />
      <path d="M16 46c0-4.4 7.2-8 16-8s16 3.6 16 8" stroke="#0f766e" strokeWidth="1.2" strokeDasharray="3 2" />
    </>
  ))],
  ['g5_rubik', 'geo3d', 'Khối Rubik', mkSvg(() => (
    <>
      <rect x="12" y="12" width="40" height="40" rx="4" fill="#fff" stroke="#0f172a" strokeWidth="2.2" />
      <rect x="14" y="14" width="12" height="12" fill="#4f46e5" /><rect x="26" y="14" width="12" height="12" fill="#f59e0b" /><rect x="38" y="14" width="12" height="12" fill="#10b981" />
      <rect x="14" y="26" width="12" height="12" fill="#ef4444" /><rect x="26" y="26" width="12" height="12" fill="#38bdf8" /><rect x="38" y="26" width="12" height="12" fill="#f59e0b" />
      <rect x="14" y="38" width="12" height="12" fill="#10b981" /><rect x="26" y="38" width="12" height="12" fill="#ef4444" /><rect x="38" y="38" width="12" height="12" fill="#4f46e5" />
      <path d="M26 12v40M38 12v40M12 26h40M12 38h40" stroke="#0f172a" strokeWidth="2" />
    </>
  ))],
  ['g5_net', 'geo3d', 'Hình khai triển mở phẳng', mkSvg(() => (
    <>
      <rect x="20" y="10" width="12" height="12" fill="#e0e7ff" stroke="#312e81" strokeWidth="2" />
      <rect x="8" y="22" width="12" height="12" fill="#c7d2fe" stroke="#312e81" strokeWidth="2" />
      <rect x="20" y="22" width="12" height="12" fill="#eef2ff" stroke="#312e81" strokeWidth="2" />
      <rect x="32" y="22" width="12" height="12" fill="#c7d2fe" stroke="#312e81" strokeWidth="2" />
      <rect x="44" y="22" width="12" height="12" fill="#eef2ff" stroke="#312e81" strokeWidth="2" />
      <rect x="20" y="34" width="12" height="12" fill="#e0e7ff" stroke="#312e81" strokeWidth="2" />
    </>
  ))],
  ['g5_tri_h', 'geo3d', 'Tam giác có đường cao', mkSvg(() => (
    <>
      <polygon points="10,50 54,50 28,14" fill="#fef3c7" stroke="#92400e" strokeWidth="2.2" />
      <line x1="28" y1="14" x2="28" y2="50" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 3" />
      <polyline points="28,43 35,43 35,50" stroke="#dc2626" strokeWidth="1.8" />
    </>
  ))],
  ['g5_trap', 'geo3d', 'Hình thang', mkSvg(() => (
    <>
      <polygon points="18,18 46,18 56,48 8,48" fill="#dcfce7" stroke="#166534" strokeWidth="2.2" />
      <line x1="18" y1="18" x2="18" y2="48" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="4 3" />
      <polyline points="18,41 25,41 25,48" stroke="#dc2626" strokeWidth="1.6" />
    </>
  ))],
  ['g5_circle_o', 'geo3d', 'Đường tròn tâm O', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="22" fill="#ede9fe" stroke="#5b21b6" strokeWidth="2.4" />
      <line x1="32" y1="32" x2="54" y2="32" stroke="#dc2626" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="3" fill="#dc2626" />
      <text x="24" y="36" fontSize="11" fontWeight="800" fill="#5b21b6">O</text>
    </>
  ))],
  ['g5_compass_geo', 'geo3d', 'Com-pa kĩ thuật', mkSvg(() => (
    <>
      <circle cx="32" cy="14" r="5" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.2" />
      <line x1="32" y1="6" x2="32" y2="9" stroke="#1e293b" strokeWidth="2.4" />
      <line x1="29" y1="18" x2="16" y2="54" stroke="#1e293b" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="35" y1="18" x2="48" y2="54" stroke="#0284c7" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M22 36h20" stroke="#475569" strokeWidth="2" />
    </>
  ))],
  ['g5_setsquare', 'geo3d', 'Ê ke đo độ', mkSvg(() => (
    <>
      <polygon points="12,52 54,52 12,12" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" />
      <polygon points="20,44 36,44 20,28" fill="#ffffff" stroke="#0369a1" strokeWidth="1.8" />
    </>
  ))],

  // ===== 2. CHUYỂN ĐỘNG, TỐC ĐỘ & PHƯƠNG TIỆN (10) =====
  ['g5_stopwatch', 'motion', 'Đồng hồ bấm giây', mkSvg(() => (
    <>
      <circle cx="32" cy="35" r="20" fill="#fff" stroke="#1e3a8a" strokeWidth="2.5" />
      <path d="M27 10h10M32 10v5M46 21l4-4" stroke="#1e3a8a" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="32" y1="35" x2="42" y2="26" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="35" r="2.5" fill="#1e3a8a" />
    </>
  ))],
  ['g5_speedo', 'motion', 'Đồng hồ tốc độ', mkSvg(() => (
    <>
      <path d="M10 44a22 22 0 1 1 44 0z" fill="#f1f5f9" stroke="#0f172a" strokeWidth="2.4" />
      <path d="M16 40a16 16 0 0 1 32 0" stroke="#4f46e5" strokeWidth="3" strokeDasharray="4 4" />
      <line x1="32" y1="42" x2="45" y2="28" stroke="#dc2626" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="42" r="3.5" fill="#0f172a" />
    </>
  ))],
  ['g5_train', 'motion', 'Tàu cao tốc', mkSvg(() => (
    <>
      <path d="M8 42h44c4 0 6-4 4-8l-8-12c-2-3-5-4-9-4H8v24z" fill="#e0f2fe" stroke="#1d4ed8" strokeWidth="2.2" />
      <path d="M12 32h38" stroke="#0284c7" strokeWidth="3" />
      <rect x="14" y="23" width="10" height="6" rx="1.5" fill="#bae6fd" stroke="#1d4ed8" strokeWidth="1.5" />
      <rect x="28" y="23" width="10" height="6" rx="1.5" fill="#bae6fd" stroke="#1d4ed8" strokeWidth="1.5" />
      <line x1="6" y1="48" x2="58" y2="48" stroke="#334155" strokeWidth="2.4" />
    </>
  ))],
  ['g5_jet', 'motion', 'Máy bay phản lực', mkSvg(() => (
    <>
      <path d="M10 34l42-14-12 22-8-5-8 9 1-11-15-1z" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M10 46c8-2 14-5 20-9" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="4 3" />
    </>
  ))],
  ['g5_ship', 'motion', 'Tàu thủy', mkSvg(() => (
    <>
      <polygon points="10,38 54,38 48,50 16,50" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="20" y="26" width="24" height="12" rx="2" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
      <rect x="28" y="16" width="8" height="10" fill="#f97316" stroke="#9a3412" strokeWidth="1.8" />
      <path d="M8 54q12-4 24 0t24 0" stroke="#0284c7" strokeWidth="2" />
    </>
  ))],
  ['g5_bike', 'motion', 'Xe đạp đua', mkSvg(() => (
    <>
      <circle cx="17" cy="42" r="10" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="47" cy="42" r="10" stroke="#1e293b" strokeWidth="2.4" />
      <path d="M17 42l12-16h14l4 16M29 26l4 16h-16M43 26l4-6h5" stroke="#4f46e5" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ))],
  ['g5_evcar', 'motion', 'Ô tô điện', mkSvg(() => (
    <>
      <path d="M10 38h44v-8l-8-10H20l-10 10v8z" fill="#d1fae5" stroke="#065f46" strokeWidth="2.2" />
      <circle cx="20" cy="42" r="6" fill="#334155" stroke="#0f172a" strokeWidth="2" />
      <circle cx="44" cy="42" r="6" fill="#334155" stroke="#0f172a" strokeWidth="2" />
      <path d="M33 23l-3 6h4l-2 5" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
    </>
  ))],
  ['g5_rocket', 'motion', 'Tên lửa vũ trụ', mkSvg(() => (
    <>
      <path d="M32 8c8 8 10 20 8 32H24c-2-12 0-24 8-32z" fill="#e0e7ff" stroke="#312e81" strokeWidth="2.2" />
      <circle cx="32" cy="24" r="4.5" fill="#38bdf8" stroke="#312e81" strokeWidth="1.8" />
      <polygon points="24,34 15,44 24,42" fill="#f97316" stroke="#9a3412" strokeWidth="1.8" />
      <polygon points="40,34 49,44 40,42" fill="#f97316" stroke="#9a3412" strokeWidth="1.8" />
      <path d="M28 42l4 12 4-12" fill="#fbbf24" stroke="#b45309" strokeWidth="1.8" />
    </>
  ))],
  ['g5_sign60', 'motion', 'Biển báo 60 km/h', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="23" fill="#fff" stroke="#dc2626" strokeWidth="5" />
      <text x="32" y="34" textAnchor="middle" fontSize="18" fontWeight="900" fill="#0f172a">60</text>
      <text x="32" y="45" textAnchor="middle" fontSize="8" fontWeight="800" fill="#475569">km/h</text>
    </>
  ))],
  ['g5_flag', 'motion', 'Cờ đích đua', mkSvg(() => (
    <>
      <line x1="16" y1="10" x2="16" y2="56" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      <rect x="16" y="12" width="34" height="22" fill="#fff" stroke="#0f172a" strokeWidth="2" />
      <rect x="16" y="12" width="8.5" height="7.3" fill="#0f172a" /><rect x="33" y="12" width="8.5" height="7.3" fill="#0f172a" />
      <rect x="24.5" y="19.3" width="8.5" height="7.3" fill="#0f172a" /><rect x="41.5" y="19.3" width="8.5" height="7.3" fill="#0f172a" />
      <rect x="16" y="26.6" width="8.5" height="7.3" fill="#0f172a" /><rect x="33" y="26.6" width="8.5" height="7.3" fill="#0f172a" />
    </>
  ))],

  // ===== 3. THỐNG KÊ, TÀI CHÍNH & DỮ LIỆU (10) =====
  ['g5_pie', 'data', 'Biểu đồ hình quạt tròn', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="22" fill="#e0e7ff" stroke="#312e81" strokeWidth="2.2" />
      <path d="M32 32V10A22 22 0 0 1 54 32Z" fill="#4f46e5" stroke="#312e81" strokeWidth="2" />
      <path d="M32 32H54A22 22 0 0 1 32 54Z" fill="#0ea5e9" stroke="#312e81" strokeWidth="2" />
      <path d="M32 32V54A22 22 0 0 1 13 43Z" fill="#f59e0b" stroke="#312e81" strokeWidth="2" />
    </>
  ))],
  ['g5_growth', 'data', 'Biểu đồ cột tăng trưởng', mkSvg(() => (
    <>
      <rect x="12" y="36" width="9" height="16" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.8" />
      <rect x="26" y="26" width="9" height="26" fill="#6366f1" stroke="#312e81" strokeWidth="1.8" />
      <rect x="40" y="16" width="9" height="36" fill="#10b981" stroke="#065f46" strokeWidth="1.8" />
      <path d="M12 28l14-8 14-8 6 2" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="8" y1="52" x2="56" y2="52" stroke="#0f172a" strokeWidth="2" />
    </>
  ))],
  ['g5_calc_ico', 'data', 'Máy tính cầm tay', mkSvg(() => (
    <>
      <rect x="14" y="8" width="36" height="48" rx="5" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.2" />
      <rect x="20" y="14" width="24" height="11" rx="2" fill="#d1fae5" stroke="#065f46" strokeWidth="1.6" />
      <g fill="#fff" stroke="#334155" strokeWidth="1.4">
        <rect x="20" y="30" width="6" height="5" /><rect x="29" y="30" width="6" height="5" /><rect x="38" y="30" width="6" height="5" />
        <rect x="20" y="38" width="6" height="5" /><rect x="29" y="38" width="6" height="5" /><rect x="38" y="38" width="6" height="5" />
        <rect x="20" y="46" width="15" height="5" /><rect x="38" y="46" width="6" height="5" fill="#4f46e5" />
      </g>
    </>
  ))],
  ['g5_tagpct', 'data', 'Thẻ giảm giá %', mkSvg(() => (
    <>
      <path d="M12 24V12h12l28 28-12 12-28-28z" fill="#ffe4e6" stroke="#be123c" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="20" cy="20" r="2.8" fill="#be123c" />
      <text x="34" y="40" textAnchor="middle" fontSize="14" fontWeight="900" fill="#be123c">%</text>
    </>
  ))],
  ['g5_piggy', 'data', 'Tiết kiệm & Lãi suất', mkSvg(() => (
    <>
      <ellipse cx="33" cy="36" rx="19" ry="14" fill="#fce7f3" stroke="#be185d" strokeWidth="2.2" />
      <rect x="49" y="32" width="6" height="8" rx="2" fill="#fbcfe8" stroke="#be185d" strokeWidth="2" />
      <circle cx="42" cy="32" r="2" fill="#be185d" />
      <line x1="27" y1="25" x2="37" y2="25" stroke="#be185d" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="15" r="5" fill="#fde047" stroke="#b45309" strokeWidth="1.8" />
    </>
  ))],
  ['g5_loupe', 'data', 'Kính lúp phân tích', mkSvg(() => (
    <>
      <circle cx="28" cy="28" r="16" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.6" />
      <line x1="40" y1="40" x2="54" y2="54" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
      <path d="M21 32l5-6 4 4 6-8" stroke="#4f46e5" strokeWidth="2.2" strokeLinecap="round" />
    </>
  ))],
  ['g5_mapfold', 'data', 'Bản đồ gấp', mkSvg(() => (
    <>
      <polygon points="8,16 24,12 24,48 8,52" fill="#dcfce7" stroke="#166534" strokeWidth="2" />
      <polygon points="24,12 40,18 40,54 24,48" fill="#fef3c7" stroke="#166534" strokeWidth="2" />
      <polygon points="40,18 56,12 56,48 40,54" fill="#dbeafe" stroke="#166534" strokeWidth="2" />
      <path d="M14 36l16-8 16 6" stroke="#dc2626" strokeWidth="2" strokeDasharray="3 2" />
    </>
  ))],
  ['g5_compass', 'data', 'La bàn định vị', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="22" fill="#fffbeb" stroke="#92400e" strokeWidth="2.4" />
      <polygon points="32,14 37,32 32,29 27,32" fill="#dc2626" stroke="#991b1b" strokeWidth="1.4" />
      <polygon points="32,50 37,32 32,35 27,32" fill="#1e3a8a" stroke="#1e293b" strokeWidth="1.4" />
    </>
  ))],
  ['g5_notebook', 'data', 'Sổ tay Studygram', mkSvg(() => (
    <>
      <rect x="14" y="10" width="36" height="44" rx="4" fill="#eef2ff" stroke="#312e81" strokeWidth="2.2" />
      <line x1="22" y1="10" x2="22" y2="54" stroke="#4f46e5" strokeWidth="2" />
      <line x1="27" y1="22" x2="44" y2="22" stroke="#6366f1" strokeWidth="2" />
      <line x1="27" y1="30" x2="44" y2="30" stroke="#6366f1" strokeWidth="2" />
      <line x1="27" y1="38" x2="39" y2="38" stroke="#6366f1" strokeWidth="2" />
    </>
  ))],
  ['g5_highlighter', 'data', 'Bút dạ quang Highlight', mkSvg(() => (
    <>
      <polygon points="16,44 42,18 50,26 24,52" fill="#fde047" stroke="#854d0e" strokeWidth="2.2" />
      <polygon points="16,44 10,54 24,52" fill="#fef08a" stroke="#854d0e" strokeWidth="2" />
      <line x1="38" y1="22" x2="46" y2="30" stroke="#854d0e" strokeWidth="2" />
    </>
  ))],

  // ===== 4. KHOA HỌC & THỰC TIỄN TOÁN 5 (10) =====
  ['g5_solar', 'science', 'Tấm pin mặt trời', mkSvg(() => (
    <>
      <polygon points="10,44 20,20 54,20 44,44" fill="#1e40af" stroke="#0f172a" strokeWidth="2.2" />
      <path d="M15 32h34M27 20l-10 24M39 20l-10 24" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="32" y1="44" x2="32" y2="54" stroke="#334155" strokeWidth="3" />
      <line x1="22" y1="54" x2="42" y2="54" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
    </>
  ))],
  ['g5_fishtank', 'science', 'Bể cá hình hộp', mkSvg(() => (
    <>
      <rect x="10" y="18" width="44" height="32" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.2" />
      <path d="M10 28q11-4 22 0t22 0v22H10z" fill="#7dd3fc" stroke="#0284c7" strokeWidth="1.6" />
      <ellipse cx="32" cy="39" rx="7" ry="4" fill="#f97316" stroke="#9a3412" strokeWidth="1.5" />
      <polygon points="39,39 45,35 45,43" fill="#f97316" stroke="#9a3412" strokeWidth="1.5" />
    </>
  ))],
  ['g5_windmill', 'science', 'Cối xay gió điện', mkSvg(() => (
    <>
      <line x1="32" y1="26" x2="32" y2="56" stroke="#334155" strokeWidth="3" />
      <circle cx="32" cy="26" r="4" fill="#0ea5e9" stroke="#0369a1" strokeWidth="2" />
      <path d="M32 22L28 8h8zM35 28l15 6-4 6zM29 28l-15 6 4 6z" fill="#e0f2fe" stroke="#0369a1" strokeWidth="1.8" />
    </>
  ))],
  ['g5_pyramid', 'science', 'Kim tự tháp', mkSvg(() => (
    <>
      <polygon points="32,12 10,50 40,50" fill="#fde68a" stroke="#92400e" strokeWidth="2.2" />
      <polygon points="32,12 40,50 54,44" fill="#f59e0b" stroke="#92400e" strokeWidth="2.2" />
    </>
  ))],
  ['g5_bridge', 'science', 'Cầu dây văng', mkSvg(() => (
    <>
      <line x1="6" y1="46" x2="58" y2="46" stroke="#1e293b" strokeWidth="3" />
      <line x1="22" y1="14" x2="22" y2="54" stroke="#dc2626" strokeWidth="3" />
      <line x1="42" y1="14" x2="42" y2="54" stroke="#dc2626" strokeWidth="3" />
      <path d="M22 18L8 46M22 18L32 46M42 18L32 46M42 18L56 46" stroke="#64748b" strokeWidth="1.4" />
    </>
  ))],
  ['g5_flask', 'science', 'Tháp chất lỏng', mkSvg(() => (
    <>
      <path d="M24 10h16M27 10v14L14 50c-1 2 0 4 3 4h30c3 0 4-2 3-4L37 24V10" fill="#eef2ff" stroke="#312e81" strokeWidth="2.2" />
      <path d="M18 42h28l4 8H14z" fill="#38bdf8" stroke="#0369a1" strokeWidth="1.4" />
    </>
  ))],
  ['g5_beaker', 'science', 'Cốc đong 1 dm³ (lít)', mkSvg(() => (
    <>
      <path d="M16 14h32l-4 38H20z" fill="#f0f9ff" stroke="#0369a1" strokeWidth="2.2" />
      <path d="M18 30h28l-2 22H20z" fill="#bae6fd" />
      <path d="M22 24h8M22 32h10M22 40h8" stroke="#0369a1" strokeWidth="1.8" />
      <text x="36" y="45" fontSize="9" fontWeight="800" fill="#0369a1">1 l</text>
    </>
  ))],
  ['g5_dice', 'science', 'Xúc xắc xác suất', mkSvg(() => (
    <>
      <rect x="12" y="12" width="40" height="40" rx="8" fill="#fff" stroke="#1e293b" strokeWidth="2.4" />
      <circle cx="22" cy="22" r="3" fill="#dc2626" /><circle cx="42" cy="22" r="3" fill="#dc2626" />
      <circle cx="32" cy="32" r="3" fill="#dc2626" />
      <circle cx="22" cy="42" r="3" fill="#dc2626" /><circle cx="42" cy="42" r="3" fill="#dc2626" />
    </>
  ))],
  ['g5_coin', 'science', 'Đồng xu sấp/ngửa', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="21" fill="#fde047" stroke="#b45309" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="16" stroke="#d97706" strokeWidth="1.4" strokeDasharray="3 2" />
      <text x="32" y="38" textAnchor="middle" fontSize="16" fontWeight="900" fill="#92400e">S/N</text>
    </>
  ))],
  ['g5_spinner', 'science', 'Vòng quay tỉ số', mkSvg(() => (
    <>
      <circle cx="32" cy="34" r="20" fill="#fff" stroke="#312e81" strokeWidth="2.2" />
      <path d="M32 34V14A20 20 0 0 1 52 34Z" fill="#6366f1" />
      <path d="M32 34H52A20 20 0 0 1 32 54Z" fill="#38bdf8" />
      <path d="M32 34V54A20 20 0 0 1 12 34Z" fill="#fbbf24" />
      <path d="M32 34H12A20 20 0 0 1 32 14Z" fill="#34d399" />
      <polygon points="32,8 27,16 37,16" fill="#dc2626" />
    </>
  ))],

  // ===== 5. HUY HIỆU CHINH PHỤC & HỌC SINH GIỎI LỚP 5 (10) =====
  ['g5_bdg_dec', 'badges', 'Bậc thầy Số thập phân', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="23" fill="#eef2ff" stroke="#4338ca" strokeWidth="2.6" />
      <text x="32" y="31" textAnchor="middle" fontSize="13" fontWeight="900" fill="#4338ca">0,01</text>
      <text x="32" y="43" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#1e293b">BẬC THẦY</text>
    </>
  ))],
  ['g5_bdg_3d', 'badges', 'Chuyên gia 3D', mkSvg(() => (
    <>
      <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" fill="#cffafe" stroke="#0891b2" strokeWidth="2.4" />
      <text x="32" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0e7490">3D</text>
      <text x="32" y="46" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#0f172a">PRO</text>
    </>
  ))],
  ['g5_bdg_speed', 'badges', 'Tốc độ Ánh sáng', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="23" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
      <polygon points="35,14 22,34 31,34 28,50 43,29 33,29" fill="#f59e0b" stroke="#92400e" strokeWidth="1.8" />
    </>
  ))],
  ['g5_bdg_g6', 'badges', 'Sẵn sàng vào Lớp 6', mkSvg(() => (
    <>
      <rect x="8" y="14" width="48" height="36" rx="10" fill="#4338ca" stroke="#1e1b4b" strokeWidth="2.2" />
      <text x="32" y="31" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fde047">SẴN SÀNG</text>
      <text x="32" y="43" textAnchor="middle" fontSize="10" fontWeight="900" fill="#fff">LỚP 6!</text>
    </>
  ))],
  ['g5_trophy', 'badges', 'Cúp Vàng Toán 5', mkSvg(() => (
    <>
      <path d="M18 12h28v14c0 9-6 15-14 15s-14-6-14-15V12z" fill="#fde047" stroke="#b45309" strokeWidth="2.2" />
      <path d="M18 16H10c0 8 4 12 8 12M46 16h8c0 8-4 12-8 12" stroke="#b45309" strokeWidth="2.2" />
      <rect x="28" y="41" width="8" height="8" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
      <rect x="20" y="49" width="24" height="6" rx="2" fill="#d97706" stroke="#92400e" strokeWidth="2" />
      <text x="32" y="30" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400e">T5</text>
    </>
  ))],
  ['g5_star5', 'badges', 'Ngôi sao Kim loại', mkSvg(() => (
    <polygon points="32,8 39,24 56,26 43,37 47,54 32,45 17,54 21,37 8,26 25,24" fill="#fbbf24" stroke="#92400e" strokeWidth="2.2" strokeLinejoin="round" />
  ))],
  ['g5_gradcap', 'badges', 'Mũ tốt nghiệp Tiểu học', mkSvg(() => (
    <>
      <polygon points="32,14 58,26 32,38 6,26" fill="#312e81" stroke="#0f172a" strokeWidth="2.2" />
      <path d="M18 32v12c0 4 6 7 14 7s14-3 14-7V32" fill="#4f46e5" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="54" y1="28" x2="54" y2="44" stroke="#f59e0b" strokeWidth="2.4" />
      <circle cx="54" cy="46" r="3" fill="#f59e0b" />
    </>
  ))],
  ['g5_stamp_ok', 'badges', 'Tem Xuất sắc!', mkSvg(() => (
    <>
      <rect x="6" y="18" width="52" height="28" rx="6" fill="#fff1f2" stroke="#be123c" strokeWidth="2.6" strokeDasharray="4 2" />
      <text x="32" y="36" textAnchor="middle" fontSize="11" fontWeight="900" fill="#be123c">XUẤT SẮC!</text>
    </>
  ))],
  ['g5_stamp_logic', 'badges', 'Tem Lập luận chặt chẽ', mkSvg(() => (
    <>
      <rect x="6" y="16" width="52" height="32" rx="6" fill="#ecfdf5" stroke="#047857" strokeWidth="2.4" />
      <text x="32" y="30" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#047857">LẬP LUẬN</text>
      <text x="32" y="41" textAnchor="middle" fontSize="8.5" fontWeight="900" fill="#047857">CHẶT CHẼ!</text>
    </>
  ))],
  ['g5_stamp_unit', 'badges', 'Tem Chú ý đơn vị đo', mkSvg(() => (
    <>
      <polygon points="32,10 56,50 8,50" fill="#fef3c7" stroke="#d97706" strokeWidth="2.4" strokeLinejoin="round" />
      <text x="32" y="35" textAnchor="middle" fontSize="15" fontWeight="900" fill="#b45309">!</text>
      <text x="32" y="46" textAnchor="middle" fontSize="7" fontWeight="900" fill="#92400e">ĐƠN VỊ</text>
    </>
  ))],

  // ===== 6. PHỤ KIỆN SỔ TAY HỌC THUẬT (10) =====
  ['g5_clip_blk', 'study', 'Kẹp bướm đen', mkSvg(() => (
    <>
      <path d="M22 24c0-10 4-16 10-16s10 6 10 16" stroke="#64748b" strokeWidth="2.4" />
      <polygon points="16,24 48,24 52,52 12,52" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
      <line x1="16" y1="46" x2="48" y2="46" stroke="#94a3b8" strokeWidth="2" />
    </>
  ))],
  ['g5_pin', 'study', 'Ghim bấm kim loại', mkSvg(() => (
    <>
      <circle cx="32" cy="18" r="9" fill="#ef4444" stroke="#991b1b" strokeWidth="2.2" />
      <rect x="26" y="27" width="12" height="10" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
      <line x1="32" y1="37" x2="32" y2="56" stroke="#334155" strokeWidth="2.8" strokeLinecap="round" />
    </>
  ))],
  ['g5_washi', 'study', 'Băng dính Washi caro', mkSvg(() => (
    <>
      <rect x="8" y="22" width="48" height="20" rx="2" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2" />
      <path d="M16 22v20M24 22v20M32 22v20M40 22v20M48 22v20M8 32h48" stroke="#6366f1" strokeWidth="1.2" />
    </>
  ))],
  ['g5_note_tag', 'study', 'Nhãn dán Ghi nhớ', mkSvg(() => (
    <>
      <rect x="6" y="18" width="52" height="28" rx="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="2.2" />
      <text x="32" y="36" textAnchor="middle" fontSize="11" fontWeight="900" fill="#854d0e">GHI NHỚ</text>
    </>
  ))],
  ['g5_form_tag', 'study', 'Nhãn dán Công thức', mkSvg(() => (
    <>
      <rect x="6" y="18" width="52" height="28" rx="8" fill="#e0e7ff" stroke="#4338ca" strokeWidth="2.2" />
      <text x="32" y="36" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#312e81">CÔNG THỨC</text>
    </>
  ))],
  ['g5_arrow', 'study', 'Mũi tên chỉ dẫn', mkSvg(() => (
    <path d="M10 38c10-16 26-16 40-10m0 0l-9-7m9 7l-10 6" stroke="#4f46e5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  ))],
  ['g5_bulb', 'study', 'Bóng đèn ý tưởng', mkSvg(() => (
    <>
      <path d="M22 36c-5-4-7-10-4-17a14 14 0 0 1 28 0c3 7 1 13-4 17l-2 6H24l-2-6z" fill="#fef08a" stroke="#b45309" strokeWidth="2.2" />
      <rect x="25" y="42" width="14" height="8" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
    </>
  ))],
  ['g5_check', 'study', 'Dấu tích chuẩn xác', mkSvg(() => (
    <>
      <circle cx="32" cy="32" r="22" fill="#d1fae5" stroke="#059669" strokeWidth="2.5" />
      <path d="M20 33l8 8 16-18" stroke="#047857" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ))],
  ['g5_pi', 'study', 'Khung số π ≈ 3,14', mkSvg(() => (
    <>
      <rect x="8" y="14" width="48" height="36" rx="8" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="2.4" />
      <text x="32" y="37" textAnchor="middle" fontSize="13.5" fontWeight="900" fill="#5b21b6">π ≈ 3,14</text>
    </>
  ))],
  ['g5_robot5', 'study', 'Rô-bốt Toán 5', mkSvg(() => (
    <>
      <rect x="14" y="18" width="36" height="32" rx="8" fill="#e0e7ff" stroke="#312e81" strokeWidth="2.4" />
      <circle cx="25" cy="32" r="4" fill="#312e81" /><circle cx="39" cy="32" r="4" fill="#312e81" />
      <path d="M24 42h16" stroke="#312e81" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="32" y1="18" x2="32" y2="10" stroke="#312e81" strokeWidth="2.4" />
      <circle cx="32" cy="9" r="3.2" fill="#f59e0b" />
    </>
  ))],
]

export const G5_STICKERS = RAW_G5_STICKERS.map(([id, cat, label, render]) => ({
  id,
  cat,
  label,
  render,
  searchKey: normalizeVi(`${label} ${cat}`),
}))

const G5_STICKER_MAP = Object.fromEntries(G5_STICKERS.map((s) => [s.id, s]))

export function G5StickerSvg({ id, size = '100%', lineArt = false }) {
  const st = G5_STICKER_MAP[id] || G5_STICKERS[0]
  return (
    <div style={{ width: size, height: size, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      {st.render({ lineArt })}
    </div>
  )
}
