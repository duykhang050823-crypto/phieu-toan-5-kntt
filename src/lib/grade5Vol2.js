// Kho sinh bài tập động chuẩn SGK Toán 5 – Kết nối tri thức với cuộc sống (Tập 2: Chủ đề 7–12, Bài 36–75).
import { uid } from './id'
import { fmtDecVN, fmtVN } from './math'

const mk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })

function fillEqs(prompt, list) {
  return mk('fill', prompt, {
    items: list.map(([left, ans, unit = '']) => ({ k: 'eq', left, unit, ans: String(ans) })),
  })
}

function wordSimple(prompt, text, sum, stmt, calc, finalAns, extra = {}) {
  return mk('word', prompt || 'Giải bài toán:', {
    text, sum, solutionStatement: stmt, calculation: calc, finalAnswer: finalAns,
    lines: extra.steps === 2 ? 6 : 4, sumLines: sum.length, ...extra,
  })
}

export function generateGrade5Vol2(kind, goal, rng) {
  // ===== CHỦ ĐỀ 7: TỈ SỐ VÀ CÁC BÀI TOÁN LIÊN QUAN (BÀI 36–44) =====
  if (kind === 'g5v2_ratio_pct') {
    const a = rng.int(3, 9), b = rng.int(4, 11)
    const p1 = rng.pick([15, 24, 35, 48, 62, 75]), p2 = rng.pick([20, 25, 40, 50, 80])
    const f1 = fillEqs('Viết tỉ số và tỉ số phần trăm thích hợp:', [
      [`Tỉ số của ${a} và ${b} là:`, `[[${a}/${b}]]`],
      [`Phân số [[${p1}/100]] viết dưới dạng tỉ số phần trăm là:`, `${p1}%`],
      [`Tỉ số phần trăm ${p2}% viết thành phân số thập phân là:`, `[[${p2}/100]]`],
      ['Phân số [[3/4]] viết dưới dạng tỉ số phần trăm là:', '75%'],
    ])
    const pie = mk('g5_piechart', 'Quan sát biểu đồ tỉ số phần trăm sau rồi trả lời câu hỏi:', {
      chartTitle: 'Tỉ lệ các loại cây trong vườn',
      hideIdx: 3,
      slices: [
        { label: 'Cam', pct: 40, color: '#4f46e5' },
        { label: 'Bưởi', pct: 25, color: '#0ea5e9' },
        { label: 'Nhãn', pct: 20, color: '#f59e0b' },
        { label: 'Xoài', pct: 15, color: '#10b981' },
      ],
      questions: [
        { q: 'Cây xoài chiếm bao nhiêu phần trăm tổng số cây?', ans: '100% − (40% + 25% + 20%) = 15%' },
        { q: 'Loại cây nào được trồng nhiều nhất trong vườn?', ans: 'Cây cam (40%)' },
      ],
    })
    return [f1, pie]
  }

  if (kind === 'g5v2_map_scale') {
    const scale = rng.pick([1000, 10000, 100000, 1000000])
    const mapCm = rng.int(3, 12)
    const realCm = mapCm * scale
    const realUnit = scale >= 100000 ? 'km' : 'm'
    const realVal = scale >= 100000 ? realCm / 100000 : realCm / 100
    const f = fillEqs('Hoàn thành các bài toán về Tỉ lệ bản đồ:', [
      [`Bản đồ tỉ lệ 1 : ${fmtVN(scale)}, độ dài ${mapCm} cm ứng với thật là`, fmtDecVN(realVal, 2), realUnit],
      ['Bản đồ tỉ lệ 1 : 10 000, độ dài thật 500 m ứng với trên bản đồ là', '5', 'cm'],
      ['Bản đồ tỉ lệ 1 : 1 000 000, độ dài thật 120 km ứng với trên bản đồ là', '12', 'cm'],
      ['Bản đồ tỉ lệ 1 : 500, chiều dài thật 25 m ứng với trên bản đồ là', '5', 'cm'],
    ])
    const wp = wordSimple(
      'Giải bài toán về Tỉ lệ bản đồ:',
      `Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ Hà Nội đến Hải Phòng đo được ${mapCm} cm. Tính độ dài thật của quãng đường đó theo đơn vị ki-lô-mét.`,
      ['Tỉ lệ bản đồ: 1 : 1 000 000', `Độ dài trên bản đồ: ${mapCm} cm`, 'Độ dài thật: ? km'],
      'Độ dài thật của quãng đường là:',
      `${mapCm} × 1 000 000 = ${fmtVN(mapCm * 1000000)} (cm) = ${mapCm * 10} (km)`,
      `Đáp số: ${mapCm * 10} km.`,
    )
    return [f, wp]
  }

  if (kind === 'g5v2_sum_ratio') {
    const p1 = rng.pick([2, 3]), p2 = rng.pick([4, 5])
    const one = rng.int(12, 35)
    const total = (p1 + p2) * one
    const rw = mk('g5_ratioword', 'Giải bài toán Tìm hai số khi biết tổng và tỉ số (có sơ đồ đoạn thẳng):', {
      mode: 'sum', p1, p2, totalVal: total, label1: 'Số bé', label2: 'Số lớn', unit: '',
      text: `Tổng của hai số là ${total}. Tỉ số của hai số đó là [[${p1}/${p2}]]. Tìm hai số đó.`,
      lines: 6,
    })
    const one2 = rng.int(15, 40)
    const tot2 = 5 * one2
    const rw2 = mk('g5_ratioword', 'Bài toán thực tế (Tổng – Tỉ):', {
      mode: 'sum', p1: 2, p2: 3, totalVal: tot2, label1: 'Gạo nếp', label2: 'Gạo tẻ', unit: 'kg',
      text: `Một cửa hàng bán được tất cả ${tot2} kg gạo nếp và gạo tẻ. Biết số gạo nếp bằng [[2/3]] số gạo tẻ. Hỏi cửa hàng bán được bao nhiêu ki-lô-gam mỗi loại?`,
      lines: 6,
    })
    return goal === 'kp' ? [rw] : [rw, rw2]
  }

  if (kind === 'g5v2_diff_ratio') {
    const p1 = rng.pick([2, 3]), p2 = p1 + rng.pick([2, 3])
    const one = rng.int(10, 30)
    const diff = (p2 - p1) * one
    const rw = mk('g5_ratioword', 'Giải bài toán Tìm hai số khi biết hiệu và tỉ số (có sơ đồ đoạn thẳng):', {
      mode: 'diff', p1, p2, totalVal: diff, label1: 'Số bé', label2: 'Số lớn', unit: '',
      text: `Hiệu của hai số là ${diff}. Tỉ số của hai số đó là [[${p1}/${p2}]]. Tìm hai số đó.`,
      lines: 6,
    })
    const one2 = rng.int(8, 22)
    const diff2 = 3 * one2
    const rw2 = mk('g5_ratioword', 'Bài toán thực tế (Hiệu – Tỉ):', {
      mode: 'diff', p1: 1, p2: 4, totalVal: diff2, label1: 'Tuổi con', label2: 'Tuổi bố', unit: 'tuổi',
      text: `Bố hơn con ${diff2} tuổi. Biết tuổi con bằng [[1/4]] tuổi bố. Tính tuổi của mỗi người hiện nay.`,
      lines: 6,
    })
    return goal === 'kp' ? [rw] : [rw, rw2]
  }

  if (kind === 'g5v2_find_pct' || kind === 'g5v2_pct_of_num' || kind === 'g5v2_ch7_rev' || kind === 'g5v2_fin_ratio') {
    const totalHs = rng.pick([40, 50, 80, 200])
    const pct = rng.pick([15, 20, 25, 35, 40, 60])
    const part = (totalHs * pct) / 100
    const f = fillEqs('Tính tỉ số phần trăm và giá trị phần trăm:', [
      [`Tỉ số phần trăm của ${part} và ${totalHs} là:`, `${pct}%`],
      [`${pct}% của ${totalHs} là:`, fmtDecVN(part, 2)],
      ['Tỉ số phần trăm của 18 và 40 là:', '45%'],
      ['15% của 320 kg là:', '48', 'kg'],
    ])
    const price = rng.pick([200000, 350000, 400000, 500000])
    const disc = rng.pick([10, 15, 20, 25])
    const off = (price * disc) / 100
    const wp = wordSimple(
      'Giải bài toán Tỉ số phần trăm (Giảm giá):',
      `Một chiếc ba lô học sinh có giá niêm yết là ${fmtVN(price)} đồng. Nhân dịp đầu năm học mới, cửa hàng giảm giá ${disc}%. Hỏi sau khi giảm giá, chiếc ba lô đó có giá bao nhiêu tiền?`,
      [`Giá niêm yết: ${fmtVN(price)} đồng`, `Giảm giá: ${disc}%`, 'Giá sau giảm: ? đồng'],
      'Số tiền được giảm giá là:',
      `${fmtVN(price)} × ${disc} : 100 = ${fmtVN(off)} (đồng)`,
      `Đáp số: ${fmtVN(price - off)} đồng.`,
      { steps: 2, solutionStatement2: 'Giá bán chiếc ba lô sau khi giảm giá là:', calculation2: `${fmtVN(price)} − ${fmtVN(off)} = ${fmtVN(price - off)} (đồng)` },
    )
    return [f, wp]
  }

  if (kind === 'g5v2_calculator' || kind === 'g5v2_calc_exp') {
    const n1 = rng.pick([450, 620, 780, 840]), p1 = rng.pick([5, 10, 15, 25])
    const a = rng.int(12, 48), b = rng.int(15, 35)
    const calc = mk('g5_calc', 'Sử dụng máy tính cầm tay ấn lần lượt các phím sau rồi ghi kết quả hiển thị trên màn hình:', {
      items: [
        { label: 'a)', keys: [...String(n1).split(''), '×', ...String(p1).split(''), '%', '='], ans: fmtDecVN((n1 * p1) / 100, 2) },
        { label: 'b)', keys: [...String(a).split(''), ',', '5', '×', ...String(b).split(''), '='], ans: fmtDecVN((a + 0.5) * b, 2) },
        { label: 'c)', keys: ['1', '2', '6', ':', '2', ',', '4', '='], ans: '52,5' },
        { label: 'd)', keys: ['4', '8', '0', '+', '1', '2', '0', '×', '2', '='], ans: '720' },
      ],
    })
    return [calc]
  }

  // ===== CHỦ ĐỀ 8: THỂ TÍCH. ĐƠN VỊ ĐO THỂ TÍCH (BÀI 45–48) =====
  if (kind === 'g5v2_vol_intro' || kind === 'g5v2_cm3_dm3' || kind === 'g5v2_m3' || kind === 'g5v2_ch8_rev') {
    const a = rng.int(3, 5), b = rng.int(2, 4), c = rng.int(2, 3)
    const viz = mk('vizrow', 'Quan sát các hình khối ghép bởi hình lập phương nhỏ cạnh 1 cm rồi viết thể tích:', {
      cols: 2,
      items: [
        { vizType: 'solid3d5', h: 165, params: { kind: 'box', a, b, c, unit: 'cm', showGrid: true }, caption: `Hình A (${a}×${b}×${c})`, answerText: `V = ${a * b * c} cm³` },
        { vizType: 'solid3d5', h: 165, params: { kind: 'cube', a: 3, unit: 'cm', showGrid: true }, caption: 'Hình lập phương B', answerText: 'V = 3 × 3 × 3 = 27 cm³' },
      ],
    })
    const m3 = rng.int(2, 9), dm3 = rng.int(12, 85)
    const u = mk('g5_unitconv5', 'Viết số thích hợp vào ô trống (Đơn vị đo thể tích):', {
      group: 'volume',
      items: [
        { label: 'a)', left: `${m3} m³`, ans: fmtVN(m3 * 1000), unit: 'dm³' },
        { label: 'b)', left: `${dm3} dm³`, ans: fmtVN(dm3 * 1000), unit: 'cm³' },
        { label: 'c)', left: `${m3} m³ ${dm3 * 10} dm³`, ans: fmtDecVN(m3 + (dm3 * 10) / 1000, 3), unit: 'm³' },
        { label: 'd)', left: `${dm3 * 100} cm³`, ans: fmtDecVN((dm3 * 100) / 1000, 2), unit: 'lít' },
      ],
    })
    return [viz, u]
  }

  // ===== CHỦ ĐỀ 9: DIỆN TÍCH & THỂ TÍCH MỘT SỐ HÌNH KHỐI (BÀI 49–55) =====
  if (kind === 'g5v2_nets_3d') {
    const a = rng.int(3, 6), b = rng.int(2, 4), c = rng.int(2, 3)
    const viz = mk('vizrow', 'Quan sát các hình khai triển (Nets) dưới đây, gọi tên hình khối và tính diện tích toàn phần:', {
      cols: 3,
      items: [
        { vizType: 'nets3d5', h: 155, params: { kind: 'cube', a, unit: 'cm' }, caption: 'Hình khai triển 1', answerText: `Hình lập phương (Stp = ${6 * a * a} cm²)` },
        { vizType: 'nets3d5', h: 155, params: { kind: 'box', a: a + 2, b, c, unit: 'cm' }, caption: 'Hình khai triển 2', answerText: `Hình hộp CN (Stp = ${2 * ((a + 2) * b + b * c + (a + 2) * c)} cm²)` },
        { vizType: 'nets3d5', h: 155, params: { kind: 'cylinder', a, unit: 'cm' }, caption: 'Hình khai triển 3', answerText: 'Hình trụ' },
      ],
    })
    return [viz]
  }

  if (kind === 'g5v2_box_area' || kind === 'g5v2_cube_area' || kind === 'g5v2_box_vol' || kind === 'g5v2_cube_vol' || kind === 'g5v2_vol_est' || kind === 'g5v2_ch9_rev' || kind === 'g5v2_fin_geo') {
    const a = rng.int(5, 10), b = rng.int(3, 6), c = rng.int(2, 5)
    const s = rng.int(4, 8)
    const sxqBox = 2 * (a + b) * c
    const stpBox = sxqBox + 2 * a * b
    const volBox = a * b * c
    const viz = mk('vizrow', 'Quan sát hình hộp chữ nhật và hình lập phương 3D rồi tính Sxq, Stp và Thể tích V:', {
      cols: 2,
      items: [
        { vizType: 'solid3d5', h: 170, params: { kind: 'box', a, b, c, unit: 'dm' }, caption: 'Hình hộp chữ nhật', answerText: `Sxq=${sxqBox} dm²; Stp=${stpBox} dm²; V=${volBox} dm³` },
        { vizType: 'solid3d5', h: 170, params: { kind: 'cube', a: s, unit: 'cm' }, caption: 'Hình lập phương', answerText: `Sxq=${4 * s * s} cm²; Stp=${6 * s * s} cm²; V=${s * s * s} cm³` },
      ],
    })
    const wp = wordSimple(
      'Giải bài toán Hình khối:',
      `Một bể cá cảnh bằng kính (không có nắp) dạng hình hộp chữ nhật có chiều dài ${a} dm, chiều rộng ${b} dm và chiều cao ${c} dm. Tính diện tích kính làm bể và thể tích tối đa của bể (theo lít).`,
      [`Dài: ${a} dm; Rộng: ${b} dm; Cao: ${c} dm`, 'Bể không nắp → Skính = Sxq + Sđáy; V = ? lít'],
      'Diện tích kính làm bể cá là:',
      `2 × (${a} + ${b}) × ${c} + ${a} × ${b} = ${sxqBox + a * b} (dm²)`,
      `Đáp số: ${sxqBox + a * b} dm² kính; ${volBox} lít nước.`,
      { steps: 2, solutionStatement2: 'Thể tích nước tối đa bể chứa được là:', calculation2: `${a} × ${b} × ${c} = ${volBox} (dm³) = ${volBox} (lít)` },
    )
    return [viz, wp]
  }

  // ===== CHỦ ĐỀ 10: SỐ ĐO THỜI GIAN, VẬN TỐC & CHUYỂN ĐỘNG ĐỀU (BÀI 56–62) =====
  if (kind === 'g5v2_time_units') {
    const u = mk('g5_unitconv5', 'Viết số hoặc số thập phân thích hợp vào ô trống (Số đo thời gian):', {
      group: 'time',
      items: [
        { label: 'a)', left: '2 giờ 30 phút', ans: '2,5', unit: 'giờ' },
        { label: 'b)', left: '1 giờ 15 phút', ans: '1,25', unit: 'giờ' },
        { label: 'c)', left: '3 phút 45 giây', ans: '3,75', unit: 'phút' },
        { label: 'd)', left: '1,5 giờ', ans: '90', unit: 'phút' },
      ],
    })
    const f = fillEqs('Đổi các đơn vị đo thời gian sau:', [
      ['48 phút = ? giờ', '0,8', 'giờ'],
      ['2 ngày 12 giờ = ? ngày', '2,5', 'ngày'],
      ['36 giây = ? phút', '0,6', 'phút'],
      ['3 thế kỉ 25 năm = ? năm', '325', 'năm'],
    ])
    return [u, f]
  }

  if (kind === 'g5v2_time_addsub') {
    const vert = mk('g5_decvertical', 'Đặt tính rồi tính (cộng, trừ số đo thời gian, đổi đơn vị nếu cần):', {
      mode: 'time',
      items: [
        { kind: 'time', op: '+', u1: 'giờ', u2: 'phút', a1: rng.int(1, 4), a2: rng.pick([35, 45, 50]), b1: rng.int(1, 3), b2: rng.pick([25, 30, 40]) },
        { kind: 'time', op: '+', u1: 'phút', u2: 'giây', a1: rng.int(4, 10), a2: rng.pick([40, 45, 55]), b1: rng.int(2, 6), b2: rng.pick([25, 35, 40]) },
        { kind: 'time', op: '−', u1: 'giờ', u2: 'phút', a1: rng.int(5, 9), a2: rng.pick([15, 20, 25]), b1: rng.int(2, 4), b2: rng.pick([35, 45, 50]) },
        { kind: 'time', op: '−', u1: 'phút', u2: 'giây', a1: rng.int(8, 14), a2: rng.pick([10, 20]), b1: rng.int(3, 6), b2: rng.pick([35, 45]) },
      ],
    })
    return [vert]
  }

  if (kind === 'g5v2_time_muldiv') {
    const vert = mk('g5_decvertical', 'Đặt tính rồi tính (nhân, chia số đo thời gian với một số):', {
      mode: 'time',
      items: [
        { kind: 'time', op: '×', u1: 'giờ', u2: 'phút', a1: rng.int(1, 3), a2: rng.pick([25, 35, 40]), factor: rng.pick([3, 4]) },
        { kind: 'time', op: '×', u1: 'phút', u2: 'giây', a1: rng.int(3, 7), a2: rng.pick([20, 35, 45]), factor: rng.pick([2, 3, 5]) },
        { kind: 'time', op: ':', u1: 'giờ', u2: 'phút', a1: 7, a2: 30, factor: 3 },
        { kind: 'time', op: ':', u1: 'phút', u2: 'giây', a1: 13, a2: 20, factor: 4 },
      ],
    })
    return [vert]
  }

  if (kind === 'g5v2_velocity' || kind === 'g5v2_dist_time' || kind === 'g5v2_motion_exp' || kind === 'g5v2_ch10_rev' || kind === 'g5v2_fin_motion') {
    const v = rng.pick([40, 45, 48, 50, 60])
    const t = rng.pick([1.5, 2, 2.5, 3])
    const s = v * t
    const findMode = kind === 'g5v2_velocity' ? 'v' : (rng.pick(['s', 't']))
    const m1 = mk('g5_motion', 'Giải bài toán Chuyển động đều (dựa vào sơ đồ tuyến đường & bảng s – v – t):', {
      find: findMode, s, v, t, sUnit: 'km', tUnit: 'giờ', vUnit: 'km/giờ', from: 'A', to: 'B',
      text: findMode === 'v'
        ? `Một ô tô đi quãng đường AB dài ${fmtDecVN(s, 1)} km hết ${fmtDecVN(t, 1)} giờ. Tính vận tốc của ô tô đó (theo km/giờ).`
        : findMode === 's'
          ? `Một xe máy đi từ A đến B với vận tốc ${v} km/giờ trong thời gian ${fmtDecVN(t, 1)} giờ. Tính độ dài quãng đường AB.`
          : `Một ô tô đi trên quãng đường AB dài ${fmtDecVN(s, 1)} km với vận tốc ${v} km/giờ. Hỏi ô tô đó đi hết quãng đường AB trong bao lâu?`,
      lines: 4,
    })
    const m2 = mk('g5_motion', 'Bài tập vận dụng (vận tốc m/giây):', {
      find: findMode === 'v' ? 's' : 'v', s: 180, v: 12, t: 15, sUnit: 'm', tUnit: 'giây', vUnit: 'm/giây', from: 'Xuất phát', to: 'Đích',
      text: findMode === 'v'
        ? 'Một vận động viên chạy với vận tốc 12 m/giây trong 15 giây. Tính quãng đường vận động viên chạy được.'
        : 'Một vận động viên chạy được quãng đường 180 m hết 15 giây. Tính vận tốc chạy của vận động viên đó.',
      lines: 4,
    })
    return goal === 'kp' ? [m1] : [m1, m2]
  }

  // ===== CHỦ ĐỀ 11: THỐNG KÊ & XÁC SUẤT (BÀI 63–67) =====
  if (kind === 'g5v2_data_collect' || kind === 'g5v2_pie_chart' || kind === 'g5v2_event_ratio' || kind === 'g5v2_stats_exp' || kind === 'g5v2_ch11_rev' || kind === 'g5v2_fin_stats') {
    const total = rng.pick([200, 300, 400])
    const pie = mk('g5_piechart', 'Quan sát Biểu đồ hình quạt tròn dưới đây rồi trả lời các câu hỏi:', {
      chartTitle: `Sở thích môn thể thao của ${total} học sinh khối 5`,
      hideIdx: 3,
      slices: [
        { label: 'Bóng đá', pct: 40, color: '#4f46e5' },
        { label: 'Cầu lông', pct: 25, color: '#0ea5e9' },
        { label: 'Bơi lội', pct: 20, color: '#f59e0b' },
        { label: 'Cờ vua', pct: 15, color: '#10b981' },
      ],
      questions: [
        { q: 'Số học sinh thích Cờ vua chiếm bao nhiêu phần trăm?', ans: '100% − (40% + 25% + 20%) = 15%' },
        { q: `Có bao nhiêu học sinh khối 5 thích môn Bóng đá?`, ans: `${total} × 40 : 100 = ${(total * 40) / 100} (học sinh)` },
        { q: 'Số học sinh thích Bơi lội nhiều hơn số học sinh thích Cờ vua bao nhiêu bạn?', ans: `${(total * 20) / 100} − ${(total * 15) / 100} = ${(total * 5) / 100} (học sinh)` },
      ],
    })
    const nTurn = 20, nHead = rng.int(8, 13)
    const prob = fillEqs('Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện:', [
      [`Tung đồng xu ${nTurn} lần, có ${nHead} lần xuất hiện mặt ngửa. Tỉ số là:`, `[[${nHead}/${nTurn}]]`],
      [`Số lần xuất hiện mặt sấp là ${nTurn - nHead} lần. Tỉ số mặt sấp là:`, `[[${nTurn - nHead}/${nTurn}]]`],
      ['Gieo xúc xắc 30 lần, có 6 lần ra mặt 6 chấm. Tỉ số phần trăm là:', '20%'],
      ['Rút thẻ 25 lần, có 10 lần rút được thẻ đỏ. Tỉ số phần trăm là:', '40%'],
    ])
    return [pie, prob]
  }

  // ===== CHỦ ĐỀ 12: ÔN TẬP CUỐI NĂM (BÀI 68–75) =====
  const vert = mk('g5_decvertical', 'Đặt tính rồi tính (Ôn tập cuối năm):', {
    mode: 'dec',
    items: [
      { a: '34,75', b: '18,6', op: '+' },
      { a: '62,4', b: '27,85', op: '−' },
      { a: '4,25', b: '3,6', op: '×' },
      { a: '37,8', b: '1,5', op: ':' },
    ],
  })
  const rw = mk('g5_ratioword', 'Giải bài toán Tổng – Tỉ:', {
    mode: 'sum', p1: 2, p2: 3, totalVal: 175, label1: 'Chiều rộng', label2: 'Chiều dài', unit: 'm',
    text: 'Nửa chu vi một khu vườn hình chữ nhật là 175 m. Chiều rộng bằng [[2/3]] chiều dài. Tính chiều rộng và chiều dài khu vườn.',
    lines: 5,
  })
  const mot = mk('g5_motion', 'Giải bài toán Chuyển động đều:', {
    find: 't', s: 135, v: 45, t: 3, sUnit: 'km', tUnit: 'giờ', vUnit: 'km/giờ', from: 'A', to: 'B',
    text: 'Một ô tô đi quãng đường AB dài 135 km với vận tốc 45 km/giờ. Hỏi ô tô đi hết quãng đường AB trong bao nhiêu giờ?',
    lines: 4,
  })
  return [vert, rw, mot]
}
