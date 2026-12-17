// Kho sinh bài tập động chuẩn SGK Toán 5 – Kết nối tri thức với cuộc sống (Tập 1: Chủ đề 1–6, Bài 1–35).
import { uid } from './id'
import { fmtDecVN, fmtVN, gcd, readDecimalVi, readNumberVi } from './math'

const mk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })

function fillEqs(prompt, list) {
  return mk('fill', prompt, {
    items: list.map(([left, ans, unit = '']) => ({ k: 'eq', left, unit, ans: String(ans) })),
  })
}

function cmpItems(prompt, list) {
  return mk('compare', prompt, {
    items: list.map(([l, r, sym]) => ({ l: String(l), r: String(r), ans: sym })),
  })
}

function tfItems(prompt, list) {
  return mk('truefalse', prompt, {
    items: list.map(([text, ans]) => ({ text, ans: !!ans })),
  })
}

function wordSimple(prompt, text, sum, stmt, calc, finalAns, extra = {}) {
  return mk('word', prompt || 'Giải bài toán:', {
    text, sum, solutionStatement: stmt, calculation: calc, finalAnswer: finalAns,
    lines: extra.steps === 2 ? 6 : 4, sumLines: sum.length, ...extra,
  })
}

function makeDec(rng, intMin, intMax, fracDigits = 2) {
  const ip = rng.int(intMin, intMax)
  const scale = Math.pow(10, fracDigits)
  const fp = rng.int(1, scale - 1)
  return Math.round((ip + fp / scale) * scale) / scale
}

export function generateGrade5Vol1(kind, goal, rng) {
  // ===== CHỦ ĐỀ 1: ÔN TẬP VÀ BỔ SUNG (BÀI 1–9) =====
  if (kind === 'g5_nat_rev') {
    const n1 = rng.int(12, 85) * 100000 + rng.int(1, 9) * 1000 + rng.int(10, 99)
    const n2 = rng.int(2, 9) * 1000000 + rng.int(1, 8) * 100000 + rng.int(1, 9) * 100 + rng.int(1, 9)
    const n3 = rng.int(10, 45) * 1000000 + rng.int(1, 9) * 10000 + rng.int(100, 999)
    const b1 = mk('placeclass', 'Hoàn thành bảng cấu tạo, viết và đọc số tự nhiên:', {
      rows: [
        { num: String(n1), hide: 'read', read: readNumberVi(n1) },
        { num: String(n2), hide: 'num', read: readNumberVi(n2) },
        { num: String(n3), hide: 'digits', read: readNumberVi(n3) },
      ],
    })
    const a = rng.int(1, 9) * 100000 + rng.int(1, 9) * 1000 + rng.int(1, 9) * 100 + rng.int(10, 99)
    const tr = Math.floor((a % 1000) / 100) * 100
    const b2 = fillEqs('Viết số thích hợp vào chỗ chấm (phân tích cấu tạo số):', [
      [`${fmtVN(a)} = ${fmtVN(a - tr)} + ?`, fmtVN(tr)],
      [`Làm tròn số ${fmtVN(n1)} đến hàng trăm nghìn được`, fmtVN(Math.round(n1 / 100000) * 100000)],
      [`Số tự nhiên liền sau của ${fmtVN(n2)} là`, fmtVN(n2 + 1)],
      [`Giá trị chữ số 5 trong số 25 480 120 là`, '5 000 000'],
    ])
    const b3 = cmpItems('Điền dấu >, <, = thích hợp:', [
      [fmtVN(n1), fmtVN(n2), n1 > n2 ? '>' : n1 < n2 ? '<' : '='],
      ['1 000 000', '999 999', '>'],
      [fmtVN(n3), fmtVN(n3 - 100), '>'],
      ['450 000 + 50 000', '500 000', '='],
    ])
    return goal === 'kp' ? [b1, b2] : [b1, b2, b3]
  }

  if (kind === 'g5_nat_ops') {
    const a1 = rng.int(12000, 48000), b1 = rng.int(8000, 35000)
    const a2 = rng.int(50000, 95000), b2 = rng.int(12000, 42000)
    const m1 = rng.int(125, 420), m2 = rng.int(14, 38)
    const q = rng.int(105, 240), d = rng.int(14, 36)
    const vert = mk('vertical', 'Đặt tính rồi tính:', {
      items: [
        { a: String(a1), b: String(b1), op: '+' },
        { a: String(a2), b: String(b2), op: '−' },
        { a: String(m1), b: String(m2), op: '×' },
      ],
    })
    const ldiv = mk('longdiv', 'Đặt tính rồi tính (phép chia):', {
      items: [
        { dividend: String(q * d), divisor: String(d) },
        { dividend: String((q + 12) * 25), divisor: '25' },
      ],
    })
    const k = rng.int(12, 45)
    const conv = mk('convenient', 'Tính bằng cách thuận tiện nhất:', {
      items: [
        { label: 'a)', expr: `25 × ${k} × 4`, step1: `(25 × 4) × ${k}`, step2: `100 × ${k}`, step3: fmtVN(100 * k) },
        { label: 'b)', expr: `${k * 10} × 37 + ${k * 10} × 63`, step1: `${k * 10} × (37 + 63)`, step2: `${k * 10} × 100`, step3: fmtVN(k * 1000) },
      ],
    })
    return [vert, ldiv, conv]
  }

  if (kind === 'g5_frac_rev') {
    const k1 = rng.int(2, 6), k2 = rng.int(3, 7), k3 = rng.int(2, 5)
    const reduce = mk('fracops', 'Rút gọn các phân số sau về phân số tối giản:', {
      mode: 'reduce',
      items: [
        { label: 'a)', n: 3 * k1, d: 4 * k1, factor: k1 },
        { label: 'b)', n: 2 * k2, d: 5 * k2, factor: k2 },
        { label: 'c)', n: 5 * k3, d: 6 * k3, factor: k3 },
        { label: 'd)', n: 4 * k1, d: 7 * k1, factor: k1 },
      ],
    })
    const viz = mk('vizrow', 'Viết phân số chỉ phần đã tô màu của mỗi hình:', {
      cols: 3,
      items: [
        { vizType: 'fracModel4', params: { shape: 'bar', den: 5, num: 3 }, caption: 'Hình A', answerText: '3/5' },
        { vizType: 'fracModel4', params: { shape: 'circle', den: 8, num: 5 }, caption: 'Hình B', answerText: '5/8' },
        { vizType: 'fracModel4', params: { shape: 'bar', den: 6, num: 4 }, caption: 'Hình C', answerText: '4/6 = 2/3' },
      ],
    })
    const cmp = mk('g4_balance', 'So sánh các phân số sau (điền >, <, =):', {
      items: [
        { kind: 'frac', n1: 3, d1: 4, n2: 7, d2: 12 },
        { kind: 'frac', n1: 5, d1: 6, n2: 7, d2: 8 },
        { kind: 'frac', n1: 4, d1: 5, n2: 12, d2: 15 },
        { kind: 'frac', n1: 8, d1: 7, n2: 8, d2: 9 },
      ],
    })
    return [viz, reduce, cmp]
  }

  if (kind === 'g5_dec_frac') {
    const ray = mk('g5_mixedray', 'Điền phân số thập phân thích hợp vào dấu ? trên tia số:', {
      start: 0, mode: 'decfrac', blanks: [3, 6, 8], items: [],
    })
    const a = rng.pick([1, 2, 3, 4]), b = rng.pick([3, 7, 9, 11]), c = rng.pick([3, 5, 7, 9])
    const f1 = fillEqs('Chuyển các phân số sau thành phân số thập phân:', [
      [`[[${a}/5]] = ?/10 (tử số là)`, a * 2],
      [`[[${b}/25]] = ?/100 (tử số là)`, b * 4],
      [`[[${c}/20]] = ?/100 (tử số là)`, c * 5],
      [`[[${a}/125]] = ?/1 000 (tử số là)`, a * 8],
    ])
    const tf = tfItems('Khoanh Đ (Đúng) hoặc S (Sai) cho phân số thập phân:', [
      ['Phân số thập phân có mẫu số là 10; 100; 1 000; ...', true],
      ['Phân số [[17/20]] là phân số thập phân.', false],
      ['Phân số [[351/1000]] là phân số thập phân.', true],
      ['Phân số [[3/4]] viết thành phân số thập phân là [[75/100]].', true],
    ])
    return [ray, f1, tf]
  }

  if (kind === 'g5_frac_ops_rev' || kind === 'g5_frac_addsub_diff') {
    const isDiff = kind === 'g5_frac_addsub_diff'
    const ops = mk('fracops', isDiff ? 'Quy đồng mẫu số rồi tính (cộng, trừ hai phân số khác mẫu):' : 'Tính rồi rút gọn kết quả về phân số tối giản:', {
      mode: 'arith',
      items: isDiff
        ? [
            { label: 'a)', n1: 1, d1: 3, op: '+', n2: 2, d2: 5 },
            { label: 'b)', n1: 3, d1: 4, op: '+', n2: 1, d2: 6 },
            { label: 'c)', n1: 5, d1: 6, op: '−', n2: 2, d2: 5 },
            { label: 'd)', n1: 7, d1: 8, op: '−', n2: 1, d2: 3 },
          ]
        : [
            { label: 'a)', n1: 5, d1: 6, op: '+', n2: 1, d2: 3 },
            { label: 'b)', n1: 7, d1: 8, op: '−', n2: 1, d2: 4 },
            { label: 'c)', n1: 4, d1: 5, op: '×', n2: 3, d2: 8 },
            { label: 'd)', n1: 9, d1: 10, op: ':', n2: 3, d2: 5 },
          ],
    })
    const totalBooks = rng.pick([60, 72, 84, 96])
    const partB = (totalBooks * 3) / 4
    const w = wordSimple(
      'Giải bài toán:',
      `Hưởng ứng phong trào quyên góp sách, lớp 5A quyên góp được ${totalBooks} quyển sách. Lớp 5B quyên góp được số sách bằng [[3/4]] số sách của lớp 5A. Hỏi cả hai lớp quyên góp được bao nhiêu quyển sách?`,
      [`Lớp 5A: ${totalBooks} quyển`, 'Lớp 5B: bằng [[3/4]] lớp 5A', 'Cả hai lớp: ? quyển'],
      'Số quyển sách lớp 5B quyên góp là:',
      `${totalBooks} × 3 : 4 = ${partB} (quyển)`,
      `Đáp số: ${totalBooks + partB} quyển sách.`,
      { steps: 2, solutionStatement2: 'Cả hai lớp quyên góp được số quyển sách là:', calculation2: `${totalBooks} + ${partB} = ${totalBooks + partB} (quyển)` },
    )
    return [ops, w]
  }

  if (kind === 'g5_mixed_num') {
    const start = rng.int(2, 8)
    const w1 = rng.int(2, 6), n1 = rng.int(1, 9)
    const w2 = rng.int(1, 5), n2 = rng.int(1, 4), d2 = 5
    const w3 = rng.int(2, 7), n3 = rng.int(11, 89)
    const ray = mk('g5_mixedray', 'Nêu hỗn số thích hợp với mỗi vạch dấu ? và chuyển hỗn số thành phân số:', {
      start, mode: 'mixed', blanks: [3, 7],
      items: [
        { label: 'a)', w: w1, n: n1, d: 10, ans: `[[${w1 * 10 + n1}/10]]` },
        { label: 'b)', w: w2, n: n2, d: d2, ans: `[[${w2 * d2 + n2}/${d2}]]` },
        { label: 'c)', w: w3, n: n3, d: 100, ans: `[[${w3 * 100 + n3}/100]]` },
        { label: 'd)', w: w1 + 1, n: 3, d: 4, ans: `[[${(w1 + 1) * 4 + 3}/4]]` },
      ],
    })
    const f1 = fillEqs('Chuyển các phân số thập phân sau thành hỗn số:', [
      [`[[${w1 * 10 + 7}/10]] =`, `[[${w1} 7/10]]`],
      [`[[${w2 * 100 + 23}/100]] =`, `[[${w2} 23/100]]`],
      [`[[${w3 * 10 + 9}/10]] =`, `[[${w3} 9/10]]`],
      [`[[1 205/1000]] =`, `[[1 205/1000]]`],
    ])
    return [ray, f1]
  }

  if (kind === 'g5_geo_meas_rev' || kind === 'g5_ch1_rev') {
    const u1 = mk('g5_unitconv5', 'Viết số thích hợp vào ô trống:', {
      group: 'area',
      items: [
        { label: 'a)', left: '4 tấn 250 kg', ans: '4 250', unit: 'kg' },
        { label: 'b)', left: '3 giờ 20 phút', ans: '200', unit: 'phút' },
        { label: 'c)', left: '5 m² 18 dm²', ans: '518', unit: 'dm²' },
        { label: 'd)', left: '7 thế kỉ', ans: '700', unit: 'năm' },
      ],
    })
    const l = rng.int(18, 32), w = rng.int(10, 16)
    const wp = wordSimple(
      'Giải bài toán:',
      `Một mảnh vườn hình chữ nhật có chiều dài ${l} m, chiều rộng ${w} m. Người ta dùng [[3/4]] diện tích mảnh vườn để trồng rau. Tính diện tích phần đất trồng rau.`,
      [`Chiều dài: ${l} m; Chiều rộng: ${w} m`, 'Trồng rau: [[3/4]] diện tích'],
      'Diện tích mảnh vườn hình chữ nhật là:',
      `${l} × ${w} = ${l * w} (m²)`,
      `Đáp số: ${fmtDecVN((l * w * 3) / 4, 2)} m².`,
      { steps: 2, solutionStatement2: 'Diện tích phần đất trồng rau là:', calculation2: `${l * w} × 3 : 4 = ${fmtDecVN((l * w * 3) / 4, 2)} (m²)` },
    )
    return [u1, wp]
  }

  // ===== CHỦ ĐỀ 2: SỐ THẬP PHÂN (BÀI 10–14) =====
  if (kind === 'g5_dec_intro' || kind === 'g5_hk1_dec') {
    const d1 = fmtDecVN(makeDec(rng, 12, 95, 3), 3)
    const d2 = fmtDecVN(makeDec(rng, 102, 485, 2), 2)
    const d3 = fmtDecVN(makeDec(rng, 1, 25, 3), 3)
    const tbl = mk('g5_decplace', 'Hoàn thành bảng Hàng của số thập phân, viết số và đọc số:', {
      rows: [
        { num: d1, hide: 'read', read: readDecimalVi(d1) },
        { num: d2, hide: 'num', read: readDecimalVi(d2) },
        { num: d3, hide: 'digits', read: readDecimalVi(d3) },
      ],
    })
    const ray = mk('g5_mixedray', 'Viết số thập phân thích hợp vào dấu ? trên tia số:', {
      start: 0, mode: 'decimal', blanks: [4, 6, 8], items: [],
    })
    const f = fillEqs('Chuyển các phân số thập phân thành số thập phân:', [
      ['[[7/10]] =', '0,7'],
      ['[[45/100]] =', '0,45'],
      ['[[128/100]] =', '1,28'],
      ['[[39/1000]] =', '0,039'],
    ])
    return [tbl, ray, f]
  }

  if (kind === 'g5_dec_cmp') {
    const a = makeDec(rng, 12, 45, 2)
    const b = Math.round((a + 0.08) * 100) / 100
    const c = makeDec(rng, 5, 18, 3)
    const d = Math.round((c - 0.1) * 1000) / 1000
    const cmp = cmpItems('So sánh các số thập phân (điền >, <, =):', [
      [fmtDecVN(a, 2), fmtDecVN(b, 2), '<'],
      [fmtDecVN(c, 3), fmtDecVN(d, 3), '>'],
      [`${fmtDecVN(a, 1)}0`, fmtDecVN(a, 1), '='],
      ['102,30', '102,3000', '='],
    ])
    const nums = [makeDec(rng, 3, 4, 3), makeDec(rng, 3, 4, 3), makeDec(rng, 2, 3, 3), makeDec(rng, 3, 4, 3)]
    const sorted = [...nums].sort((x, y) => x - y).map((x) => fmtDecVN(x, 3)).join('; ')
    const f = fillEqs('Sắp xếp và rút gọn số thập phân:', [
      [`Xếp từ bé đến lớn: ${nums.map((x) => fmtDecVN(x, 3)).join('; ')}`, sorted],
      ['Bỏ chữ số 0 tận cùng của 13,0500 được', '13,05'],
      ['Bỏ chữ số 0 tận cùng của 25,3000 được', '25,3'],
      ['Viết thêm chữ số 0 để 8,9 có 3 chữ số thập phân', '8,900'],
    ])
    return [cmp, f]
  }

  if (kind === 'g5_meas_to_dec') {
    const m = rng.int(2, 9), cm = rng.int(5, 85)
    const kg = rng.int(1, 8), g = rng.int(25, 750)
    const m2 = rng.int(2, 9), dm2 = rng.int(6, 75)
    const u = mk('g5_unitconv5', 'Viết số đo đại lượng dưới dạng số thập phân:', {
      group: 'area',
      items: [
        { label: 'a)', left: `${m} m ${cm} cm`, ans: fmtDecVN(m + cm / 100, 2), unit: 'm' },
        { label: 'b)', left: `${kg} kg ${g} g`, ans: fmtDecVN(kg + g / 1000, 3), unit: 'kg' },
        { label: 'c)', left: `${m2} m² ${dm2} dm²`, ans: fmtDecVN(m2 + dm2 / 100, 2), unit: 'm²' },
        { label: 'd)', left: `${rng.int(120, 850)} g`, ans: fmtDecVN(rng.int(120, 850) / 1000, 3), unit: 'kg' },
      ],
    })
    // Fix item d để số liệu khớp chính xác giữa left và ans
    const g4 = rng.int(125, 875)
    u.items[3] = { label: 'd)', left: `${g4} g`, ans: fmtDecVN(g4 / 1000, 3), unit: 'kg' }
    const cmp = cmpItems('So sánh các số đo sau (điền >, <, =):', [
      [`${m} m ${cm} cm`, `${fmtDecVN(m + cm / 100, 2)} m`, '='],
      ['6 kg 75 g', '6,75 kg', '<'],
      ['5 m² 8 dm²', '5,08 m²', '='],
      ['1 km 75 m', '1,2 km', '<'],
    ])
    return [u, cmp]
  }

  if (kind === 'g5_dec_round' || kind === 'g5_ch2_rev') {
    const r1 = makeDec(rng, 12, 65, 2)
    const r2 = makeDec(rng, 3, 18, 3)
    const r3 = makeDec(rng, 25, 95, 3)
    const f = fillEqs('Làm tròn các số thập phân sau:', [
      [`Làm tròn ${fmtDecVN(r1, 2)} đến số tự nhiên gần nhất:`, String(Math.round(r1))],
      [`Làm tròn ${fmtDecVN(r2, 3)} đến hàng phần mười:`, fmtDecVN(Math.round(r2 * 10) / 10, 1)],
      [`Làm tròn ${fmtDecVN(r3, 3)} đến hàng phần trăm:`, fmtDecVN(Math.round(r3 * 100) / 100, 2)],
      ['Làm tròn số Pi 3,14159 đến hàng phần trăm:', '3,14'],
    ])
    const tbl = mk('g5_decplace', 'Ôn tập cấu tạo số thập phân:', {
      rows: [
        { num: fmtDecVN(r2, 3), hide: 'read', read: readDecimalVi(fmtDecVN(r2, 3)) },
        { num: fmtDecVN(r3, 3), hide: 'digits', read: readDecimalVi(fmtDecVN(r3, 3)) },
      ],
    })
    return [f, tbl]
  }

  // ===== CHỦ ĐỀ 3: MỘT SỐ ĐƠN VỊ ĐO DIỆN TÍCH (BÀI 15–18) =====
  if (kind === 'g5_km2_ha' || kind === 'g5_area_units' || kind === 'g5_area_exp' || kind === 'g5_ch3_rev' || kind === 'g5_hk1_meas') {
    const km2 = rng.int(2, 12), ha = rng.int(3, 25)
    const u = mk('g5_unitconv5', 'Viết số hoặc số thập phân thích hợp vào ô trống (Đơn vị đo diện tích):', {
      group: 'area',
      items: [
        { label: 'a)', left: `${km2} km²`, ans: fmtVN(km2 * 100), unit: 'ha' },
        { label: 'b)', left: `${ha} ha`, ans: fmtVN(ha * 10000), unit: 'm²' },
        { label: 'c)', left: `${ha * 10 + 5} ha`, ans: fmtDecVN((ha * 10 + 5) / 100, 2), unit: 'km²' },
        { label: 'd)', left: `${rng.int(2, 8)} m² 15 dm²`, ans: '', unit: 'm²' },
      ],
    })
    const m2v = rng.int(2, 8)
    u.items[3] = { label: 'd)', left: `${m2v} m² 15 dm²`, ans: fmtDecVN(m2v + 0.15, 2), unit: 'm²' }

    const side = rng.pick([200, 300, 400, 500])
    const areaM2 = side * side
    const areaHa = areaM2 / 10000
    const wp = wordSimple(
      'Giải bài toán:',
      `Người ta xây dựng một khu công viên sinh thái trên khu đất hình vuông cạnh ${side} m. Hỏi khu đất đó có diện tích bao nhiêu mét vuông, bao nhiêu héc-ta?`,
      [`Khu đất hình vuông cạnh: ${side} m`, 'Diện tích: ? m²; ? ha'],
      'Diện tích khu đất hình vuông là:',
      `${side} × ${side} = ${fmtVN(areaM2)} (m²)`,
      `Đáp số: ${fmtVN(areaM2)} m²; ${fmtDecVN(areaHa, 2)} ha.`,
      { steps: 2, solutionStatement2: 'Đổi sang đơn vị héc-ta:', calculation2: `${fmtVN(areaM2)} m² = ${fmtDecVN(areaHa, 2)} ha` },
    )
    return [u, wp]
  }

  // ===== CHỦ ĐỀ 4: CÁC PHÉP TÍNH VỚI SỐ THẬP PHÂN (BÀI 19–24) =====
  if (kind === 'g5_dec_add') {
    const pairs = Array.from({ length: 4 }, () => [makeDec(rng, 2, 35, rng.pick([1, 2])), makeDec(rng, 1, 25, 2)])
    const vert = mk('g5_decvertical', 'Đặt tính rồi tính (đặt thẳng cột dấu phẩy):', {
      mode: 'dec',
      items: pairs.map(([a, b]) => ({ a: fmtDecVN(a, 2), b: fmtDecVN(b, 2), op: '+' })),
    })
    const k = rng.int(1, 5)
    const conv = mk('convenient', 'Tính bằng cách thuận tiện nhất:', {
      items: [
        { label: 'a)', expr: `${k},4 + 8,75 + ${9 - k},6`, step1: `(${k},4 + ${9 - k},6) + 8,75`, step2: '10 + 8,75', step3: '18,75' },
        { label: 'b)', expr: '4,8 + 0,73 + 5,2', step1: '(4,8 + 5,2) + 0,73', step2: '10 + 0,73', step3: '10,73' },
      ],
    })
    const w1 = makeDec(rng, 3, 8, 2), w2 = makeDec(rng, 2, 6, 1)
    const wp = wordSimple(
      'Giải bài toán:',
      `Mai cùng mẹ đi siêu thị mua quả dưa hấu cân nặng ${fmtDecVN(w1, 2)} kg và quả mít cân nặng ${fmtDecVN(w2, 1)} kg. Hỏi cả hai quả cân nặng bao nhiêu ki-lô-gam?`,
      [`Dưa hấu: ${fmtDecVN(w1, 2)} kg`, `Mít: ${fmtDecVN(w2, 1)} kg`, 'Cả hai quả: ? kg'],
      'Cả quả dưa hấu và quả mít cân nặng là:',
      `${fmtDecVN(w1, 2)} + ${fmtDecVN(w2, 1)} = ${fmtDecVN(w1 + w2, 2)} (kg)`,
      `Đáp số: ${fmtDecVN(w1 + w2, 2)} kg.`,
    )
    return [vert, conv, wp]
  }

  if (kind === 'g5_dec_sub') {
    const pairs = Array.from({ length: 4 }, () => {
      const b = makeDec(rng, 2, 20, 2)
      const a = Math.round((b + makeDec(rng, 3, 25, rng.pick([1, 2]))) * 100) / 100
      return [a, b]
    })
    const vert = mk('g5_decvertical', 'Đặt tính rồi tính (phép trừ số thập phân):', {
      mode: 'dec',
      items: pairs.map(([a, b]) => ({ a: fmtDecVN(a, 2), b: fmtDecVN(b, 2), op: '−' })),
    })
    const a = makeDec(rng, 4, 9, 2), b = makeDec(rng, 1, 3, 1)
    const wp = wordSimple(
      'Giải bài toán:',
      `Một thùng đựng ${fmtDecVN(a, 2)} l nước mắm. Người ta đã rót ra ${fmtDecVN(b, 1)} l nước mắm để bán. Hỏi trong thùng còn lại bao nhiêu lít nước mắm?`,
      [`Có: ${fmtDecVN(a, 2)} l`, `Rót ra: ${fmtDecVN(b, 1)} l`, 'Còn lại: ? l'],
      'Số lít nước mắm còn lại trong thùng là:',
      `${fmtDecVN(a, 2)} − ${fmtDecVN(b, 1)} = ${fmtDecVN(a - b, 2)} (l)`,
      `Đáp số: ${fmtDecVN(a - b, 2)} l nước mắm.`,
    )
    return [vert, wp]
  }

  if (kind === 'g5_dec_mul') {
    const vert = mk('g5_decvertical', 'Đặt tính rồi tính (phép nhân số thập phân):', {
      mode: 'dec',
      items: [
        { a: fmtDecVN(makeDec(rng, 2, 9, 1), 1), b: String(rng.int(4, 9)), op: '×' },
        { a: fmtDecVN(makeDec(rng, 1, 5, 2), 2), b: String(rng.int(12, 25)), op: '×' },
        { a: fmtDecVN(makeDec(rng, 2, 8, 1), 1), b: fmtDecVN(makeDec(rng, 1, 4, 1), 1), op: '×' },
        { a: fmtDecVN(makeDec(rng, 1, 6, 2), 2), b: fmtDecVN(makeDec(rng, 1, 3, 1), 1), op: '×' },
      ],
    })
    const l = makeDec(rng, 4, 9, 1), w = makeDec(rng, 2, 5, 1)
    const wp = wordSimple(
      'Giải bài toán:',
      `Một căn phòng hình chữ nhật có chiều dài ${fmtDecVN(l, 1)} m, chiều rộng ${fmtDecVN(w, 1)} m. Tính diện tích căn phòng đó.`,
      [`Chiều dài: ${fmtDecVN(l, 1)} m`, `Chiều rộng: ${fmtDecVN(w, 1)} m`, 'Diện tích: ? m²'],
      'Diện tích căn phòng hình chữ nhật là:',
      `${fmtDecVN(l, 1)} × ${fmtDecVN(w, 1)} = ${fmtDecVN(l * w, 2)} (m²)`,
      `Đáp số: ${fmtDecVN(l * w, 2)} m².`,
    )
    return [vert, wp]
  }

  if (kind === 'g5_dec_div') {
    const q1 = makeDec(rng, 2, 9, 1), d1 = rng.pick([2, 4, 5, 8])
    const q2 = makeDec(rng, 1, 5, 2), d2 = rng.pick([4, 5, 6])
    const q3 = rng.int(4, 15), d3 = rng.pick([0.5, 1.5, 2.5])
    const q4 = makeDec(rng, 1, 6, 1), d4 = rng.pick([1.2, 1.5, 2.5])
    const vert = mk('g5_decvertical', 'Đặt tính rồi tính (phép chia số thập phân):', {
      mode: 'dec',
      items: [
        { a: fmtDecVN(q1 * d1, 2), b: String(d1), op: ':' },
        { a: fmtDecVN(q2 * d2, 2), b: String(d2), op: ':' },
        { a: fmtDecVN(q3 * d3, 2), b: fmtDecVN(d3, 1), op: ':' },
        { a: fmtDecVN(q4 * d4, 2), b: fmtDecVN(d4, 1), op: ':' },
      ],
    })
    const totalOil = q3 * 0.75
    const wp = wordSimple(
      'Giải bài toán:',
      `Một cửa hàng chia đều ${fmtDecVN(totalOil, 2)} l dầu vào các chai, mỗi chai đựng 0,75 l dầu. Hỏi chia được tất cả bao nhiêu chai dầu?`,
      [`Tổng lượng dầu: ${fmtDecVN(totalOil, 2)} l`, 'Mỗi chai: 0,75 l', 'Số chai: ? chai'],
      'Số chai dầu chia được là:',
      `${fmtDecVN(totalOil, 2)} : 0,75 = ${q3} (chai)`,
      `Đáp số: ${q3} chai dầu.`,
    )
    return [vert, wp]
  }

  if (kind === 'g5_dec_muldiv_10' || kind === 'g5_ch4_rev' || kind === 'g5_hk1_dec_ops') {
    const d1 = makeDec(rng, 1, 25, 2), d2 = makeDec(rng, 10, 95, 1)
    const mental = fillEqs('Tính nhẩm (dời dấu phẩy khi nhân/chia với 10; 100; 1 000 hoặc 0,1; 0,01; 0,001):', [
      [`${fmtDecVN(d1, 2)} × 10`, fmtDecVN(d1 * 10, 2)],
      [`${fmtDecVN(d1, 2)} × 100`, fmtDecVN(d1 * 100, 2)],
      [`${fmtDecVN(d2, 1)} × 0,1`, fmtDecVN(d2 * 0.1, 3)],
      [`${fmtDecVN(d2, 1)} : 100`, fmtDecVN(d2 / 100, 4)],
      [`${fmtDecVN(d1, 2)} : 0,1`, fmtDecVN(d1 / 0.1, 2)],
      [`${fmtDecVN(d1, 2)} : 0,01`, fmtDecVN(d1 / 0.01, 2)],
    ])
    const vert = mk('g5_decvertical', 'Đặt tính rồi tính:', {
      mode: 'dec',
      items: [
        { a: fmtDecVN(makeDec(rng, 12, 45, 2), 2), b: fmtDecVN(makeDec(rng, 5, 18, 1), 1), op: '+' },
        { a: fmtDecVN(makeDec(rng, 25, 60, 1), 1), b: fmtDecVN(makeDec(rng, 6, 18, 2), 2), op: '−' },
        { a: fmtDecVN(makeDec(rng, 2, 9, 1), 1), b: fmtDecVN(makeDec(rng, 1, 4, 1), 1), op: '×' },
        { a: '24,8', b: '1,6', op: ':' },
      ],
    })
    return [mental, vert]
  }

  // ===== CHỦ ĐỀ 5: MỘT SỐ HÌNH PHẲNG. CHU VI VÀ DIỆN TÍCH (BÀI 25–29) =====
  if (kind === 'g5_triangle') {
    const a1 = rng.int(6, 16), h1 = rng.int(4, 12)
    const a2 = rng.int(8, 18), h2 = rng.int(5, 10)
    const viz = mk('vizrow', 'Quan sát các hình tam giác dưới đây rồi tính diện tích mỗi hình:', {
      cols: 2,
      items: [
        { vizType: 'triTrap5', h: 155, params: { shape: 'tri_acute', a: a1, h: h1, unit: 'cm' }, caption: 'Tam giác nhọn ABC', answerText: `S = (${a1} × ${h1}) : 2 = ${fmtDecVN((a1 * h1) / 2, 2)} cm²` },
        { vizType: 'triTrap5', h: 155, params: { shape: 'tri_right', a: a2, h: h2, unit: 'dm' }, caption: 'Tam giác vuông ABC', answerText: `S = (${a2} × ${h2}) : 2 = ${fmtDecVN((a2 * h2) / 2, 2)} dm²` },
      ],
    })
    const f = fillEqs('Tính diện tích hình tam giác biết độ dài đáy a và chiều cao h:', [
      [`a = ${a1} cm, h = ${h1} cm → S =`, fmtDecVN((a1 * h1) / 2, 2), 'cm²'],
      [`a = ${a2} dm, h = ${h2} dm → S =`, fmtDecVN((a2 * h2) / 2, 2), 'dm²'],
      ['a = 4,5 m, h = 2,4 m → S =', fmtDecVN((4.5 * 2.4) / 2, 2), 'm²'],
      ['a = 2 dm, h = 15 cm → S =', '150', 'cm²'],
    ])
    return [viz, f]
  }

  if (kind === 'g5_trapezoid') {
    const a1 = rng.int(12, 24), b1 = rng.int(6, 10), h1 = rng.int(5, 10)
    const a2 = rng.int(14, 22), b2 = rng.int(8, 12), h2 = rng.int(6, 10)
    const viz = mk('vizrow', 'Tính diện tích mỗi hình thang dưới đây:', {
      cols: 2,
      items: [
        { vizType: 'triTrap5', h: 155, params: { shape: 'trap_normal', a: a1, b: b1, h: h1, unit: 'cm' }, caption: 'Hình thang ABCD', answerText: `S = (${a1} + ${b1}) × ${h1} : 2 = ${fmtDecVN(((a1 + b1) * h1) / 2, 2)} cm²` },
        { vizType: 'triTrap5', h: 155, params: { shape: 'trap_right', a: a2, b: b2, h: h2, unit: 'm' }, caption: 'Hình thang vuông ABCD', answerText: `S = (${a2} + ${b2}) × ${h2} : 2 = ${fmtDecVN(((a2 + b2) * h2) / 2, 2)} m²` },
      ],
    })
    const area = ((a2 + b2) * h2) / 2
    const wp = wordSimple(
      'Giải bài toán:',
      `Một mảnh đất dạng hình thang có độ dài hai đáy là ${a2} m và ${b2} m, chiều cao là ${h2} m. Người ta trồng cỏ phủ kín mảnh đất đó, biết mỗi mét vuông cỏ giá 45 000 đồng. Tính số tiền mua cỏ.`,
      [`Đáy lớn: ${a2} m; Đáy bé: ${b2} m; Cao: ${h2} m`, 'Giá 1 m²: 45 000 đồng'],
      'Diện tích mảnh đất hình thang là:',
      `(${a2} + ${b2}) × ${h2} : 2 = ${fmtDecVN(area, 2)} (m²)`,
      `Đáp số: ${fmtVN(Math.round(area * 45000))} đồng.`,
      { steps: 2, solutionStatement2: 'Số tiền mua cỏ là:', calculation2: `${fmtDecVN(area, 2)} × 45 000 = ${fmtVN(Math.round(area * 45000))} (đồng)` },
    )
    return [viz, wp]
  }

  if (kind === 'g5_circle') {
    const r1 = rng.int(3, 8), r2 = rng.int(4, 10)
    const viz = mk('vizrow', 'Quan sát các hình tròn dưới đây rồi tính chu vi và diện tích:', {
      cols: 2,
      items: [
        { vizType: 'circle5', h: 155, params: { mode: 'radius', r: r1, unit: 'cm' }, caption: `Hình tròn bán kính ${r1} cm`, answerText: `C = ${fmtDecVN(2 * 3.14 * r1, 2)} cm; S = ${fmtDecVN(3.14 * r1 * r1, 2)} cm²` },
        { vizType: 'circle5', h: 155, params: { mode: 'diameter', r: r2, unit: 'dm' }, caption: `Hình tròn đường kính ${r2 * 2} dm`, answerText: `C = ${fmtDecVN(2 * 3.14 * r2, 2)} dm; S = ${fmtDecVN(3.14 * r2 * r2, 2)} dm²` },
      ],
    })
    const f = fillEqs('Hoàn thành bảng tính chu vi (C = 3,14 × d) và diện tích (S = 3,14 × r × r):', [
      [`Hình tròn r = ${r1} cm → Chu vi C =`, fmtDecVN(2 * 3.14 * r1, 2), 'cm'],
      [`Hình tròn r = ${r1} cm → Diện tích S =`, fmtDecVN(3.14 * r1 * r1, 2), 'cm²'],
      [`Hình tròn d = ${r2 * 2} dm → Chu vi C =`, fmtDecVN(2 * 3.14 * r2, 2), 'dm'],
      [`Hình tròn d = 10 m → Diện tích S =`, '78,5', 'm²'],
    ])
    return [viz, f]
  }

  // Bài 28, 29, 32, 33, 35: Ôn tập hình phẳng & Ôn tập học kì 1
  const r = rng.int(3, 6), a = rng.int(10, 16), b = rng.int(6, 9), h = rng.int(5, 8)
  const viz = mk('vizrow', 'Tính diện tích các hình phẳng sau:', {
    cols: 3,
    items: [
      { vizType: 'triTrap5', h: 145, params: { shape: 'tri_acute', a, h, unit: 'cm' }, caption: 'Hình tam giác', answerText: `S = ${fmtDecVN((a * h) / 2, 2)} cm²` },
      { vizType: 'triTrap5', h: 145, params: { shape: 'trap_normal', a, b, h, unit: 'cm' }, caption: 'Hình thang', answerText: `S = ${fmtDecVN(((a + b) * h) / 2, 2)} cm²` },
      { vizType: 'circle5', h: 145, params: { mode: 'sq_circle', r, unit: 'cm' }, caption: 'Phần tô màu', answerText: `S = ${fmtDecVN(4 * r * r - 3.14 * r * r, 2)} cm²` },
    ],
  })
  const decVert = mk('g5_decvertical', 'Đặt tính rồi tính (Ôn tập học kì I):', {
    mode: 'dec',
    items: [
      { a: fmtDecVN(makeDec(rng, 15, 45, 2), 2), b: fmtDecVN(makeDec(rng, 5, 20, 2), 2), op: '+' },
      { a: fmtDecVN(makeDec(rng, 40, 80, 2), 2), b: fmtDecVN(makeDec(rng, 10, 35, 2), 2), op: '−' },
      { a: fmtDecVN(makeDec(rng, 3, 12, 1), 1), b: String(rng.int(6, 15)), op: '×' },
      { a: '75,52', b: '16', op: ':' },
    ],
  })
  return [viz, decVert]
}
