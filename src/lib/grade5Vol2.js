// Kho sinh bài tập động phân hóa 3 mục tiêu (Khám phá | Hoạt động | Luyện tập)
// chuẩn SGK Toán 5 – Kết nối tri thức với cuộc sống (Tập 2: Chủ đề 7–12, Bài 36–75).
import { uid } from './id'
import { fmtDecVN, fmtVN, simplifyFraction } from './math'

const mk = (type, prompt, extra = {}) => ({ id: uid(), type, prompt, icon: null, style: {}, ...extra })

const discover = (prompt, opts) => mk('g5_discover', prompt, opts)

const fillEqs = (prompt, list) =>
  mk('fill', prompt, {
    items: list.map(([left, ans, unit = '']) => ({ k: 'eq', left, unit, ans: String(ans) })),
  })

const cmpItems = (prompt, list) =>
  mk('compare', prompt, {
    items: list.map(([l, r, sym]) => ({ l: String(l), r: String(r), ans: sym })),
  })

const tfItems = (prompt, list) =>
  mk('truefalse', prompt, {
    items: list.map(([text, ans]) => ({ text, v: !!ans, ans: !!ans })),
  })

const mcqItem = (prompt, question, options, correct, shape = 'cloud') =>
  mk('mcq', prompt, {
    shape,
    question,
    options: options.map((text, idx) => ({ key: String.fromCharCode(65 + idx), text: String(text) })),
    correct,
  })

const matchPairs = (prompt, pairs) => {
  const n = pairs.length
  const perm = n === 4 ? [2, 0, 3, 1] : n === 3 ? [1, 2, 0] : pairs.map((_, i) => i)
  const left = pairs.map(([l]) => ({ icon: null, label: String(l) }))
  const right = perm.map((srcIdx) => ({ icon: null, label: String(pairs[srcIdx][1]) }))
  const map = pairs.map((_, i) => perm.indexOf(i))
  return mk('match', prompt, { left, right, map, fixedMap: true })
}

const wordSimple = (prompt, text, sum, stmt, calc, finalAns, extra = {}) =>
  mk('word', prompt || 'Giải bài toán:', {
    text,
    sum,
    solutionStatement: stmt,
    calculation: calc,
    finalAnswer: finalAns,
    lines: extra.steps === 3 ? 8 : extra.steps === 2 ? 6 : 4,
    sumLines: sum.length,
    ...extra,
  })

const fracStr = (n, d) => {
  const s = simplifyFraction(n, d)
  return s.d === 1 ? String(s.n) : `[[${s.n}/${s.d}]]`
}

export function generateGrade5Vol2(kind, goal, rng) {
  // =========================================================================
  // CHỦ ĐỀ 7: TỈ SỐ VÀ CÁC BÀI TOÁN LIÊN QUAN (BÀI 36–44)
  // =========================================================================

  // BÀI 36: Tỉ số. Tỉ số phần trăm
  if (kind === 'g5v2_ratio_pct') {
    const a = rng.int(3, 9), b = rng.int(4, 11)
    const p1 = rng.pick([15, 24, 35, 48, 62, 75]), p2 = rng.pick([20, 25, 40, 50, 80])

    if (goal === 'kp') {
      return [
        discover('Khám phá khái niệm Tỉ số và Tỉ số phần trăm (%):', {
          title: `Mô hình 100 ô vuông: ${p1} ô tô màu = ${p1}%`,
          visual: { kind: 'grid100', shaded: p1, caption: `[[${p1}/100]] = ${p1}% (đọc là: ${p1} phần trăm)` },
          steps: [
            `Tỉ số của a và b (b ≠ 0) viết là a : b hay [[a/b]]. Ví dụ: tỉ số của ${a} và ${b} là ${a} : ${b} hay [[${a}/${b}]].`,
            `Tỉ số phần trăm là tỉ số viết dưới dạng phân số có mẫu số là 100: [[${p1}/100]] = ${p1}%.`,
            'Đổi phân số sang tỉ số phần trăm: đưa về mẫu 100 (vd: [[3/4]] = [[75/100]] = 75%).',
          ],
          formula: 'Kí hiệu % đọc là "phần trăm". 100% biểu thị toàn bộ (1 đơn vị).',
          tryItem: { prompt: 'Viết phân số [[2/5]] dưới dạng tỉ số phần trăm:', ans: '40%' },
        }),
        mk('g5_conv3in1', 'Điền số còn thiếu vào bảng liên hệ Phân số thập phân – Số thập phân – Tỉ số %:', {
          rows: [
            { decFrac: `[[${p1}/100]]`, mixed: '—', dec: fmtDecVN(p1 / 100, 2), pct: `${p1}%`, hide: ['dec', 'pct'] },
            { decFrac: `[[${p2}/100]]`, mixed: '—', dec: fmtDecVN(p2 / 100, 2), pct: `${p2}%`, hide: ['decFrac', 'dec'] },
            { decFrac: '[[75/100]]', mixed: '—', dec: '0,75', pct: '75%', hide: ['decFrac', 'pct'] },
          ],
        }),
        tfItems('Nhận diện nhanh về Tỉ số & Tỉ số phần trăm (Đúng ghi Đ, sai ghi S):', [
          [`Tỉ số của ${a} và ${b} được viết là ${a} : ${b} hay [[${a}/${b}]].`, true],
          ['Tỉ số của 5 và 8 giống hệt tỉ số của 8 và 5.', false],
          ['50% của một lượng bằng đúng một nửa lượng đó.', true],
          ['Phân số [[1/4]] viết thành tỉ số phần trăm là 25%.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        fillEqs('Viết tỉ số và đổi giữa phân số – tỉ số phần trăm:', [
          [`Tỉ số của ${a} và ${b} là:`, `[[${a}/${b}]]`],
          [`Phân số [[${p1}/100]] viết dưới dạng tỉ số phần trăm là:`, `${p1}%`],
          [`Tỉ số phần trăm ${p2}% viết thành phân số tối giản là:`, fracStr(p2, 100)],
          ['Phân số [[3/4]] viết dưới dạng tỉ số phần trăm là:', '75%'],
          ['Phân số [[7/20]] viết dưới dạng tỉ số phần trăm là:', '35%'],
          ['Số thập phân 0,68 viết thành tỉ số phần trăm là:', '68%'],
        ]),
        mk('g5_piechart', 'Quan sát biểu đồ tỉ số phần trăm rồi trả lời câu hỏi:', {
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
        }),
        wordSimple(
          'Giải bài toán cơ bản về tỉ số:',
          `Trong lớp 5A có ${a + 10} bạn nam và ${b + 12} bạn nữ. Viết tỉ số của số bạn nam so với số bạn nữ và tỉ số của số bạn nữ so với cả lớp.`,
          [`Nam: ${a + 10} bạn; Nữ: ${b + 12} bạn`, `Cả lớp: ${a + b + 22} bạn`],
          'Tỉ số của số bạn nam và số bạn nữ là:',
          `${a + 10} : ${b + 12} = ${fracStr(a + 10, b + 12)}`,
          `Đáp số: ${fracStr(a + 10, b + 12)} và ${fracStr(b + 12, a + b + 22)}.`,
          { steps: 2, solutionStatement2: 'Tỉ số của số bạn nữ và cả lớp là:', calculation2: `${b + 12} : ${a + b + 22} = ${fracStr(b + 12, a + b + 22)}` },
        ),
      ]
    }

    // Luyện tập
    return [
      matchPairs('Nối các cặp Tỉ số – Phân số – Số thập phân – Tỉ số phần trăm tương ứng:', [
        ['[[1/4]]', '25%'],
        ['0,6', '60%'],
        ['[[3/8]]', '37,5%'],
        ['[[4/5]]', '80%'],
      ]),
      cmpItems('So sánh tỉ số phần trăm với phân số và số thập phân:', [
        ['45%', '0,45', '='],
        ['[[2/5]]', '38%', '>'],
        ['0,72', '75%', '<'],
        ['[[5/4]]', '125%', '='],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Tỉ số & Tỉ số phần trăm:', {
        question: 'Trên một giá sách, số sách văn học chiếm 35%, số sách khoa học chiếm 40%, còn lại là sách truyện tranh. Biết số truyện tranh là 50 quyển. Hỏi trên giá sách có tất cả bao nhiêu quyển sách?',
        answer: 'Truyện tranh chiếm: 100% − (35% + 40%) = 25% tổng số sách. Tổng số sách trên giá là: 50 : 25 × 100 = 200 (quyển).',
      }),
    ]
  }

  // BÀI 37: Tỉ lệ bản đồ và ứng dụng
  if (kind === 'g5v2_map_scale') {
    const scale = rng.pick([1000, 10000, 100000, 1000000])
    const mapCm = rng.int(3, 12)
    const realCm = mapCm * scale
    const realUnit = scale >= 100000 ? 'km' : 'm'
    const realVal = scale >= 100000 ? realCm / 100000 : realCm / 100

    if (goal === 'kp') {
      return [
        discover('Khám phá ý nghĩa Tỉ lệ bản đồ và cách quy đổi:', {
          title: 'Tỉ lệ bản đồ 1 : N cho biết điều gì?',
          visual: { kind: 'scaleBar', scale: `1 : ${fmtVN(scale)}`, mapLen: '1 cm trên bản đồ', realLen: `${fmtVN(scale)} cm (${scale >= 100000 ? `${scale / 100000} km` : `${scale / 100} m`}) ngoài thực tế` },
          steps: [
            `Tỉ lệ 1 : ${fmtVN(scale)} cho biết độ dài thực tế đã được thu nhỏ đi ${fmtVN(scale)} lần.`,
            'Muốn tìm độ dài thật: lấy độ dài trên bản đồ nhân với mẫu số tỉ lệ, rồi đổi sang m hoặc km.',
            'Muốn tìm độ dài trên bản đồ: đổi độ dài thật sang cm (hoặc mm) rồi chia cho mẫu số tỉ lệ.',
          ],
          formula: 'Độ dài thật = Độ dài bản đồ × Mẫu số tỉ lệ  |  Độ dài bản đồ = Độ dài thật (cùng đơn vị) : Mẫu số tỉ lệ.',
          tryItem: { prompt: 'Bản đồ tỉ lệ 1 : 10 000, đoạn 3 cm ứng với độ dài thật (m):', ans: '300 m' },
        }),
        mk('statstable', 'Hoàn thành bảng chuyển đổi độ dài trên bản đồ và độ dài thật:', {
          headers: ['Tỉ lệ bản đồ', '1 : 1 000', '1 : 10 000', '1 : 100 000', '1 : 1 000 000'],
          rows: [
            ['Độ dài trên bản đồ', '4 cm', '5 cm', '3 cm', '6 cm'],
            ['Độ dài thật (m hoặc km)', '?', '?', '?', '?'],
          ],
          questions: [
            { q: 'Viết lần lượt 4 độ dài thật tương ứng với 4 cột trên:', ans: '40 m; 500 m; 3 km; 60 km' },
          ],
        }),
        tfItems('Nhận diện nhanh về Tỉ lệ bản đồ (Đúng ghi Đ, sai ghi S):', [
          ['Tỉ lệ bản đồ 1 : 500 nghĩa là 1 cm trên bản đồ ứng với 5 m ngoài thực tế.', true],
          ['Muốn tìm độ dài trên bản đồ, ta lấy độ dài thật (km) chia thẳng cho mẫu số tỉ lệ mà không cần đổi đơn vị.', false],
          ['1 km = 100 000 cm.', true],
          ['Trên bản đồ tỉ lệ 1 : 1 000 000, 1 cm ứng với 10 km ngoài thực tế.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        fillEqs('Tính độ dài thật hoặc độ dài trên bản đồ:', [
          [`Tỉ lệ 1 : ${fmtVN(scale)}, bản đồ ${mapCm} cm → Thật:`, fmtDecVN(realVal, 2), realUnit],
          ['Tỉ lệ 1 : 10 000, thật 500 m → Bản đồ:', '5', 'cm'],
          ['Tỉ lệ 1 : 1 000 000, thật 120 km → Bản đồ:', '12', 'cm'],
          ['Tỉ lệ 1 : 500, chiều dài thật 25 m → Bản đồ:', '5', 'cm'],
        ]),
        mk('g5_mapscale', 'Quan sát Bản đồ Tỉ lệ mini công viên rồi tính độ dài thật các tuyến đường:', {
          scale: 10000, abCm: rng.int(3, 6), bcCm: rng.int(2, 5),
        }),
        wordSimple(
          'Giải bài toán về Tỉ lệ bản đồ:',
          `Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ Hà Nội đến Hải Phòng đo được ${mapCm} cm. Tính độ dài thật của quãng đường đó theo đơn vị ki-lô-mét.`,
          ['Tỉ lệ bản đồ: 1 : 1 000 000', `Độ dài trên bản đồ: ${mapCm} cm`, 'Độ dài thật: ? km'],
          'Độ dài thật của quãng đường là:',
          `${mapCm} × 1 000 000 = ${fmtVN(mapCm * 1000000)} (cm) = ${mapCm * 10} (km)`,
          `Đáp số: ${mapCm * 10} km.`,
        ),
      ]
    }

    // Luyện tập
    return [
      matchPairs('Nối tỉ lệ bản đồ và độ dài bản đồ với độ dài thật tương ứng:', [
        ['Tỉ lệ 1 : 500 · đo 8 cm', '40 m'],
        ['Tỉ lệ 1 : 2 000 · đo 5 cm', '100 m'],
        ['Tỉ lệ 1 : 100 000 · đo 7 cm', '7 km'],
        ['Tỉ lệ 1 : 500 000 · đo 4 cm', '20 km'],
      ]),
      wordSimple(
        'Bài toán vận dụng tổng hợp (Tính diện tích thật từ bản vẽ tỉ lệ):',
        'Trên bản vẽ tỉ lệ 1 : 1 000, một sân bóng đá hình chữ nhật có chiều dài 10 cm và chiều rộng 7 cm. Tính diện tích thật của sân bóng đá đó theo mét vuông và héc-ta.',
        ['Tỉ lệ 1 : 1 000 · Bản vẽ: 10 cm × 7 cm', 'Diện tích thật: ? m²; ? ha'],
        'Chiều dài thật và chiều rộng thật của sân bóng là:',
        'Dài: 10 × 1 000 = 10 000 cm = 100 m; Rộng: 7 × 1 000 = 7 000 cm = 70 m',
        'Đáp số: 7 000 m² = 0,7 ha.',
        { steps: 2, solutionStatement2: 'Diện tích thật của sân bóng đá là:', calculation2: '100 × 70 = 7 000 (m²) = 0,7 (ha)' },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy Tỉ lệ bản đồ & Chuyển động:', {
        question: 'Trên bản đồ tỉ lệ 1 : 2 000 000, quãng đường AB dài 6 cm. Một ô tô đi từ A đến B với vận tốc 48 km/giờ. Hỏi ô tô đi hết quãng đường AB trong bao lâu?',
        answer: 'Độ dài thật AB: 6 × 2 000 000 = 12 000 000 cm = 120 km. Thời gian ô tô đi hết AB: 120 : 48 = 2,5 (giờ) = 2 giờ 30 phút.',
      }),
    ]
  }

  // BÀI 38: Tìm hai số khi biết tổng và tỉ số (Tổng – Tỉ)
  if (kind === 'g5v2_sum_ratio') {
    const p1 = rng.pick([2, 3]), p2 = rng.pick([4, 5])
    const one = rng.int(12, 30)
    const total = (p1 + p2) * one
    const one2 = rng.int(15, 35)
    const tot2 = 5 * one2

    if (goal === 'kp') {
      return [
        discover('Khám phá 4 bước giải bài toán Tìm hai số khi biết Tổng và Tỉ số:', {
          title: `Sơ đồ đoạn thẳng mẫu: Tổng = ${total}, Tỉ số = [[${p1}/${p2}]]`,
          visual: { kind: 'ratioBar', mode: 'sum', p1, p2, label1: 'Số bé', label2: 'Số lớn', totalLabel: `Tổng: ${total}` },
          steps: [
            `Bước 1: Vẽ sơ đồ đoạn thẳng (Số bé ${p1} phần bằng nhau, Số lớn ${p2} phần bằng nhau).`,
            `Bước 2: Tìm tổng số phần bằng nhau: ${p1} + ${p2} = ${p1 + p2} (phần).`,
            `Bước 3: Tìm giá trị 1 phần: ${total} : ${p1 + p2} = ${one} → Số bé = ${one * p1}; Số lớn = ${one * p2}.`,
          ],
          formula: 'Giá trị 1 phần = Tổng : (Số phần số bé + Số phần số lớn).',
          tryItem: { prompt: 'Tổng hai số là 45, tỉ số [[2/3]]. Giá trị 1 phần là:', ans: '9' },
        }),
        fillEqs('Điền nhanh số phần và giá trị mỗi số (dạng Tổng – Tỉ):', [
          ['Tổng = 60, tỉ số [[1/3]] → Tổng số phần bằng nhau:', '4', 'phần'],
          ['Tổng = 60, tỉ số [[1/3]] → Số bé là:', '15'],
          ['Tổng = 100, tỉ số [[2/3]] → Số lớn là:', '60'],
          ['Tổng = 84, số lớn gấp 6 lần số bé → Số bé là:', '12'],
        ]),
        tfItems('Nhận diện nhanh dạng toán Tổng – Tỉ (Đúng ghi Đ, sai ghi S):', [
          ['"Số bé bằng [[2/5]] số lớn" nghĩa là số bé 2 phần, số lớn 5 phần.', true],
          ['Nếu chu vi hình chữ nhật là 80 m thì tổng chiều dài và chiều rộng là 80 m.', false],
          ['Nửa chu vi hình chữ nhật chính là tổng của chiều dài và chiều rộng.', true],
          ['Trung bình cộng của hai số là 25 thì tổng của hai số đó là 50.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_ratioword', 'Giải bài toán Tìm hai số khi biết tổng và tỉ số (dựa vào sơ đồ):', {
          mode: 'sum', p1, p2, totalVal: total, label1: 'Số bé', label2: 'Số lớn', unit: '',
          text: `Tổng của hai số là ${total}. Tỉ số của hai số đó là [[${p1}/${p2}]]. Tìm hai số đó.`,
          lines: 5,
        }),
        mk('g5_ratioword', 'Bài toán thực tế (Tổng – Tỉ):', {
          mode: 'sum', p1: 2, p2: 3, totalVal: tot2, label1: 'Gạo nếp', label2: 'Gạo tẻ', unit: 'kg',
          text: `Một cửa hàng bán được tất cả ${tot2} kg gạo nếp và gạo tẻ. Biết số gạo nếp bằng [[2/3]] số gạo tẻ. Hỏi cửa hàng bán được bao nhiêu ki-lô-gam mỗi loại?`,
          lines: 5,
        }),
        fillEqs('Tính nhẩm nhanh các cặp số có tổng và tỉ cho trước:', [
          ['Tổng 35, tỉ số [[2/5]] → Số bé và số lớn:', '10 và 25'],
          ['Tổng 90, số lớn gấp đôi số bé → Số lớn:', '60'],
          ['Tổng 120, tỉ số [[3/5]] → Số bé:', '45'],
        ]),
      ]
    }

    // Luyện tập
    const halfP = 5 * rng.int(12, 22)
    return [
      wordSimple(
        'Bài toán ẩn Tổng (Chu vi hình chữ nhật + Tổng – Tỉ):',
        `Một khu vườn hình chữ nhật có chu vi ${halfP * 2} m. Chiều rộng bằng [[2/3]] chiều dài. Tính diện tích khu vườn hình chữ nhật đó.`,
        [`Chu vi: ${halfP * 2} m → Nửa chu vi: ${halfP} m`, 'Rộng = [[2/3]] dài → Diện tích: ? m²'],
        'Nửa chu vi (tổng chiều dài và chiều rộng) khu vườn là:',
        `${halfP * 2} : 2 = ${halfP} (m)`,
        `Đáp số: ${fmtVN((halfP / 5) * 2 * ((halfP / 5) * 3))} m².`,
        {
          steps: 3,
          solutionStatement2: 'Chiều rộng và chiều dài khu vườn là:',
          calculation2: `Rộng = ${halfP} : (2 + 3) × 2 = ${(halfP / 5) * 2} m; Dài = ${halfP} − ${(halfP / 5) * 2} = ${(halfP / 5) * 3} m`,
          solutionStatement3: 'Diện tích khu vườn hình chữ nhật là:',
          calculation3: `${(halfP / 5) * 3} × ${(halfP / 5) * 2} = ${fmtVN((halfP / 5) * 2 * ((halfP / 5) * 3))} (m²)`,
        },
      ),
      fillEqs('Tìm tổng ẩn rồi giải nhanh Tổng – Tỉ:', [
        ['Trung bình cộng 2 số là 35, tỉ số [[2/5]] → Tổng 2 số là:', '70'],
        ['Từ câu trên, tìm số bé và số lớn:', '20 và 50'],
        ['Hai kho chứa 180 tấn thóc, kho A bằng 0,5 kho B → Kho A:', '60', 'tấn'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Tổng – Tỉ (3 đại lượng):', {
        question: 'Tổng số cây ba lớp 5A, 5B, 5C trồng được là 180 cây. Biết số cây lớp 5A bằng [[2/3]] số cây lớp 5B, số cây lớp 5C bằng tổng số cây lớp 5A và 5B. Hỏi mỗi lớp trồng được bao nhiêu cây?',
        answer: 'Coi lớp 5A là 2 phần, lớp 5B là 3 phần thì lớp 5C là 2 + 3 = 5 phần. Tổng số phần: 2 + 3 + 5 = 10 phần. Giá trị 1 phần: 180 : 10 = 18 cây. Vậy 5A: 36 cây; 5B: 54 cây; 5C: 90 cây.',
      }),
    ]
  }

  // BÀI 39: Tìm hai số khi biết hiệu và tỉ số (Hiệu – Tỉ)
  if (kind === 'g5v2_diff_ratio') {
    const p1 = rng.pick([2, 3]), p2 = p1 + rng.pick([2, 3])
    const one = rng.int(10, 28)
    const diff = (p2 - p1) * one
    const one2 = rng.int(8, 16)
    const diff2 = 3 * one2

    if (goal === 'kp') {
      return [
        discover('Khám phá 4 bước giải bài toán Tìm hai số khi biết Hiệu và Tỉ số:', {
          title: `Sơ đồ đoạn thẳng mẫu: Hiệu = ${diff}, Tỉ số = [[${p1}/${p2}]]`,
          visual: { kind: 'ratioBar', mode: 'diff', p1, p2, label1: 'Số bé', label2: 'Số lớn', totalLabel: `Hiệu: ${diff}` },
          steps: [
            `Bước 1: Vẽ sơ đồ đoạn thẳng (Số bé ${p1} phần, Số lớn ${p2} phần bằng nhau).`,
            `Bước 2: Tìm hiệu số phần bằng nhau: ${p2} − ${p1} = ${p2 - p1} (phần).`,
            `Bước 3: Tìm giá trị 1 phần: ${diff} : ${p2 - p1} = ${one} → Số bé = ${one * p1}; Số lớn = ${one * p2}.`,
          ],
          formula: 'Giá trị 1 phần = Hiệu : (Số phần số lớn − Số phần số bé).',
          tryItem: { prompt: 'Hiệu hai số là 24, tỉ số [[2/5]]. Giá trị 1 phần là:', ans: '8' },
        }),
        fillEqs('Điền hiệu số phần và tìm hai số (dạng Hiệu – Tỉ):', [
          ['Hiệu = 36, tỉ số [[1/4]] → Hiệu số phần bằng nhau:', '3', 'phần'],
          ['Hiệu = 36, tỉ số [[1/4]] → Số bé là:', '12'],
          ['Hiệu = 40, tỉ số [[3/5]] → Số lớn là:', '100'],
          ['Mẹ hơn con 28 tuổi, tuổi con bằng [[1/5]] tuổi mẹ → Tuổi con:', '7', 'tuổi'],
        ]),
        tfItems('Phân biệt nhanh Tổng – Tỉ và Hiệu – Tỉ (Đúng ghi Đ, sai ghi S):', [
          ['"Chiều dài hơn chiều rộng 15 m, chiều rộng bằng [[2/5]] chiều dài" là bài toán Hiệu – Tỉ.', true],
          ['Để tìm 1 phần trong bài Hiệu – Tỉ, ta lấy Hiệu chia cho Tổng số phần.', false],
          ['Hiệu số tuổi của hai người không bao giờ thay đổi theo thời gian.', true],
          ['Nếu số lớn gấp 4 lần số bé thì hiệu hai số bằng 3 lần số bé.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_ratioword', 'Giải bài toán Tìm hai số khi biết hiệu và tỉ số (có sơ đồ đoạn thẳng):', {
          mode: 'diff', p1, p2, totalVal: diff, label1: 'Số bé', label2: 'Số lớn', unit: '',
          text: `Hiệu của hai số là ${diff}. Tỉ số của hai số đó là [[${p1}/${p2}]]. Tìm hai số đó.`,
          lines: 5,
        }),
        mk('g5_ratioword', 'Bài toán thực tế về tuổi (Hiệu – Tỉ):', {
          mode: 'diff', p1: 1, p2: 4, totalVal: diff2, label1: 'Tuổi con', label2: 'Tuổi bố', unit: 'tuổi',
          text: `Bố hơn con ${diff2} tuổi. Biết tuổi con bằng [[1/4]] tuổi bố. Tính tuổi của mỗi người hiện nay.`,
          lines: 5,
        }),
        fillEqs('Tính nhanh theo dạng Hiệu – Tỉ:', [
          ['Hiệu = 18, tỉ số [[2/5]] → Số bé là:', '12'],
          ['Hiệu = 45, tỉ số [[2/7]] → Số lớn là:', '63'],
          ['Hiệu = 27, số lớn gấp 4 lần số bé → Số lớn là:', '36'],
        ]),
      ]
    }

    // Luyện tập
    return [
      wordSimple(
        'Bài toán Hiệu – Tỉ kết hợp tính diện tích:',
        'Một thửa ruộng hình chữ nhật có chiều dài hơn chiều rộng 24 m và chiều rộng bằng [[3/5]] chiều dài. Tính chu vi và diện tích thửa ruộng đó.',
        ['Dài − Rộng = 24 m; Rộng = [[3/5]] dài', 'Tính P và S thửa ruộng'],
        'Hiệu số phần bằng nhau và giá trị 1 phần là:',
        '5 − 3 = 2 (phần); Giá trị 1 phần: 24 : 2 = 12 (m)',
        'Đáp số: Chu vi: 192 m; Diện tích: 2 160 m².',
        {
          steps: 3,
          solutionStatement2: 'Chiều rộng và chiều dài thửa ruộng là:',
          calculation2: 'Rộng = 12 × 3 = 36 (m); Dài = 12 × 5 = 60 (m)',
          solutionStatement3: 'Chu vi và diện tích thửa ruộng là:',
          calculation3: 'P = (60 + 36) × 2 = 192 (m); S = 60 × 36 = 2 160 (m²)',
        },
      ),
      matchPairs('Nối mỗi đề bài với cặp hai số đúng (Hiệu – Tỉ):', [
        ['Hiệu 20, tỉ số [[1/3]]', '10 và 30'],
        ['Hiệu 30, tỉ số [[2/5]]', '20 và 50'],
        ['Hiệu 24, tỉ số [[3/7]]', '18 và 42'],
        ['Hiệu 18, tỉ số [[4/7]]', '24 và 42'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Hiệu – Tỉ (Bài toán tuổi sau 3 năm):', {
        question: 'Hiện nay mẹ hơn con 27 tuổi. Hỏi sau 3 năm nữa khi tuổi con bằng [[1/4]] tuổi mẹ thì hiện nay con bao nhiêu tuổi, mẹ bao nhiêu tuổi?',
        answer: 'Hiệu số tuổi không đổi là 27 tuổi. Sau 3 năm nữa, hiệu số phần là 4 − 1 = 3 phần → tuổi con sau 3 năm là 27 : 3 = 9 tuổi. Vậy hiện nay con 9 − 3 = 6 tuổi, mẹ 6 + 27 = 33 tuổi.',
      }),
    ]
  }

  // BÀI 40, 41, 44, 70: Tìm tỉ số %, Tìm giá trị %, Luyện tập chung CĐ 7, Ôn tập tỉ số %
  if (kind === 'g5v2_find_pct' || kind === 'g5v2_pct_of_num' || kind === 'g5v2_ch7_rev' || kind === 'g5v2_fin_ratio') {
    const totalHs = rng.pick([40, 50, 80, 200])
    const pct = rng.pick([15, 20, 25, 35, 40, 60])
    const part = (totalHs * pct) / 100
    const price = rng.pick([200000, 320000, 400000, 500000])
    const disc = rng.pick([10, 15, 20, 25])
    const off = (price * disc) / 100
    const isFindPct = kind === 'g5v2_find_pct'

    if (goal === 'kp') {
      return [
        discover(isFindPct ? 'Khám phá quy tắc Tìm tỉ số phần trăm của hai số:' : 'Khám phá quy tắc Tìm giá trị phần trăm của một số:', {
          title: isFindPct ? `Tìm tỉ số % của ${part} và ${totalHs}` : `Tìm ${pct}% của ${totalHs}`,
          visual: { kind: 'grid100', shaded: pct, caption: `${pct}% = [[${pct}/100]] = ${fmtDecVN(pct / 100, 2)}` },
          steps: isFindPct
            ? [
                `Bước 1: Tìm thương của hai số đó dưới dạng số thập phân: ${part} : ${totalHs} = ${fmtDecVN(pct / 100, 2)}.`,
                `Bước 2: Nhân thương đó với 100 rồi viết thêm kí hiệu % vào bên phải: ${fmtDecVN(pct / 100, 2)} × 100 = ${pct}%.`,
                'Lưu ý: Nếu thương có nhiều chữ số thập phân, ta thường lấy đến 4 chữ số thập phân rồi nhân 100.',
              ]
            : [
                `Muốn tìm ${pct}% của ${totalHs}, ta lấy ${totalHs} chia cho 100 rồi nhân với ${pct} (hoặc lấy ${totalHs} × ${pct} : 100).`,
                `Ví dụ: ${totalHs} × ${pct} : 100 = ${fmtDecVN(part, 2)}.`,
                'Ứng dụng thực tế: tính tiền giảm giá, tiền hoàn tiền, lãi suất tiết kiệm, số học sinh đạt loại tốt...',
              ],
          formula: isFindPct ? 'Tỉ số % của a và b = (a : b) × 100%.' : 'p% của A = A × p : 100 (hoặc A : 100 × p).',
          tryItem: { prompt: isFindPct ? 'Tìm tỉ số % của 9 và 20:' : 'Tìm 25% của 80:', ans: isFindPct ? '45%' : '20' },
        }),
        fillEqs('Điền số còn thiếu theo mẫu công thức phần trăm:', [
          ['18 : 40 = 0,45 → Tỉ số phần trăm của 18 và 40 là:', '45%'],
          ['12 : 25 = 0,48 → Tỉ số phần trăm của 12 và 25 là:', '48%'],
          ['10% của 250 = 250 : 100 × 10 =', '25'],
          ['50% của 180 kg =', '90', 'kg'],
        ]),
        tfItems('Kiểm tra nhanh kiến thức Tỉ số phần trăm (Đúng ghi Đ, sai ghi S):', [
          ['Muốn tìm tỉ số phần trăm của 3 và 5, ta tính 3 : 5 = 0,6 = 60%.', true],
          ['20% của 150 là 300.', false],
          ['Giảm giá 15% nghĩa là khách hàng chỉ phải trả 85% giá niêm yết.', true],
          ['Tìm 25% của một số chính là chia số đó cho 4.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        fillEqs('Thực hành tính tỉ số phần trăm và giá trị phần trăm:', [
          [`Tỉ số phần trăm của ${part} và ${totalHs} là:`, `${pct}%`],
          [`${pct}% của ${totalHs} là:`, fmtDecVN(part, 2)],
          ['Tỉ số phần trăm của 18 và 40 là:', '45%'],
          ['15% của 320 kg là:', '48', 'kg'],
          ['35% của 400 m² là:', '140', 'm²'],
          ['Tỉ số phần trăm của 27 và 60 là:', '45%'],
        ]),
        wordSimple(
          'Giải bài toán Tỉ số phần trăm cơ bản (Giảm giá):',
          `Một chiếc ba lô học sinh có giá niêm yết là ${fmtVN(price)} đồng. Nhân dịp đầu năm học mới, cửa hàng giảm giá ${disc}%. Hỏi sau khi giảm giá, chiếc ba lô đó có giá bao nhiêu tiền?`,
          [`Giá niêm yết: ${fmtVN(price)} đồng`, `Giảm giá: ${disc}%`, 'Giá sau giảm: ? đồng'],
          'Số tiền được giảm giá là:',
          `${fmtVN(price)} × ${disc} : 100 = ${fmtVN(off)} (đồng)`,
          `Đáp số: ${fmtVN(price - off)} đồng.`,
          { steps: 2, solutionStatement2: 'Giá bán chiếc ba lô sau khi giảm giá là:', calculation2: `${fmtVN(price)} − ${fmtVN(off)} = ${fmtVN(price - off)} (đồng)` },
        ),
        wordSimple(
          'Giải bài toán tỉ số phần trăm trong trường học:',
          `Trường Tiểu học Hòa Bình có ${totalHs * 2} học sinh, trong đó có ${part * 2} học sinh tham gia câu lạc bộ Thể thao. Hỏi số học sinh tham gia câu lạc bộ Thể thao chiếm bao nhiêu phần trăm số học sinh toàn trường?`,
          [`Toàn trường: ${totalHs * 2} HS; Tham gia CLB: ${part * 2} HS`],
          'Tỉ số phần trăm học sinh tham gia CLB Thể thao là:',
          `${part * 2} : ${totalHs * 2} = ${fmtDecVN(pct / 100, 2)} = ${pct}%`,
          `Đáp số: ${pct}%.`,
        ),
      ]
    }

    // Luyện tập
    return [
      mk('g5_discount', 'Vận dụng thực tế: Phiếu Khuyến mại & Hoàn tiền (%) tại Siêu thị:', {
        items: [
          { name: 'Balo Học sinh Lớp 5', price: 320000, pct: 15, kind: 'discount' },
          { name: 'Bộ Sách Ôn thi Lớp 6', price: 180000, pct: 10, kind: 'discount' },
          { name: 'Máy tính cầm tay', price: 400000, pct: 5, kind: 'cashback' },
        ],
      }),
      wordSimple(
        'Bài toán thực tế Lãi suất tiết kiệm:',
        'Bác An gửi tiết kiệm 50 000 000 đồng với lãi suất 6% một năm. Hỏi sau 1 năm bác An nhận được bao nhiêu tiền lãi và cả tiền gửi lẫn tiền lãi là bao nhiêu đồng?',
        ['Tiền gửi: 50 000 000 đồng; Lãi suất: 6%/năm'],
        'Số tiền lãi bác An nhận được sau 1 năm là:',
        '50 000 000 × 6 : 100 = 3 000 000 (đồng)',
        'Đáp số: Lãi 3 000 000 đồng; Cả gốc và lãi 53 000 000 đồng.',
        { steps: 2, solutionStatement2: 'Tổng số tiền gửi và tiền lãi sau 1 năm là:', calculation2: '50 000 000 + 3 000 000 = 53 000 000 (đồng)' },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy Phần trăm (Tìm một số khi biết giá trị %):', {
        question: 'Sau khi giảm giá 20%, một chiếc xe đạp được bán với giá 1 600 000 đồng. Hỏi giá ban đầu (chưa giảm giá) của chiếc xe đạp đó là bao nhiêu tiền?',
        answer: 'Giá sau khi giảm 20% ứng với: 100% − 20% = 80% giá ban đầu. Giá ban đầu của chiếc xe đạp là: 1 600 000 : 80 × 100 = 2 000 000 (đồng).',
      }),
    ]
  }

  // BÀI 42 & BÀI 43: Máy tính cầm tay & Thực hành trải nghiệm MTCT
  if (kind === 'g5v2_calculator' || kind === 'g5v2_calc_exp') {
    const n1 = rng.pick([450, 620, 780, 840]), p1 = rng.pick([5, 10, 15, 25])
    const a = rng.int(12, 48), b = rng.int(15, 35)

    if (goal === 'kp') {
      return [
        discover('Khám phá các phím chức năng cơ bản trên Máy tính cầm tay:', {
          title: 'Cách nhập số thập phân và phím phần trăm (%)',
          visual: {
            kind: 'verticalExample',
            lines: ['[ON/C] Bật / Xóa màn hình', '[ . ]  Nhập dấu phẩy thập phân', '[ % ]  Tính tỉ số phần trăm', '[ = ]  Hiện kết quả trên LCD'],
            note: 'Trên máy tính cầm tay, phím dấu chấm (.) thay cho dấu phẩy (,)',
          },
          steps: [
            'Để nhập số 45,6 ta ấn lần lượt: [4] [5] [.] [6].',
            `Để tìm ${p1}% của ${n1}, ta ấn: [${n1}] [×] [${p1}] [%] [=] → màn hình hiện ${fmtDecVN((n1 * p1) / 100, 2)}.`,
            'Trước mỗi phép tính mới, nhớ ấn phím [ON/C] hoặc [AC] để xóa kết quả cũ về 0.',
          ],
          formula: 'Khi dùng máy tính cầm tay để tính biểu thức có cộng và nhân, nhớ kiểm tra thứ tự thực hiện phép tính!',
          tryItem: { prompt: 'Ấn [2][5][0][×][2][0][%][=], màn hình LCD hiển thị:', ans: '50' },
        }),
        fillEqs('Ghép phím bấm và kết quả hiển thị trên màn hình LCD:', [
          ['Ấn [1][2][.][5][+][7][.][5][=] được:', '20'],
          ['Ấn [8][0][0][×][1][5][%][=] được:', '120'],
          ['Ấn [3][6][:][1][.][5][=] được:', '24'],
          ['Phím dùng để xóa toàn bộ phép tính cũ về 0 là:', 'AC hoặc ON/C'],
        ]),
        tfItems('Kiểm tra kĩ năng sử dụng máy tính cầm tay (Đúng ghi Đ, sai ghi S):', [
          ['Trên máy tính cầm tay, dấu thập phân được nhập bằng phím dấu chấm (.).', true],
          ['Muốn tính 15% của 400, ta bấm [4][0][0][×][1][5][%][=] được 60.', true],
          ['Phím [CE] dùng để tắt nguồn máy tính cầm tay.', false],
          ['Máy tính cầm tay giúp kiểm tra lại nhanh kết quả các phép tính có nhiều chữ số.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_calc', 'Sử dụng máy tính cầm tay ấn lần lượt các phím sau rồi ghi kết quả:', {
          items: [
            { label: 'a)', keys: [...String(n1).split(''), '×', ...String(p1).split(''), '%', '='], ans: fmtDecVN((n1 * p1) / 100, 2) },
            { label: 'b)', keys: [...String(a).split(''), ',', '5', '×', ...String(b).split(''), '='], ans: fmtDecVN((a + 0.5) * b, 2) },
            { label: 'c)', keys: ['1', '2', '6', ':', '2', ',', '4', '='], ans: '52,5' },
            { label: 'd)', keys: ['3', '4', '5', ',', '6', '−', '1', '2', '8', ',', '9', '5', '='], ans: '216,65' },
          ],
        }),
        fillEqs('Dùng máy tính cầm tay tính tỉ số phần trăm (lấy đến 2 chữ số phần thập phân):', [
          ['Tỉ số phần trăm của 25 và 80 là:', '31,25%'],
          ['Tỉ số phần trăm của 135 và 300 là:', '45%'],
          ['12,5% của 640 là:', '80'],
          ['3,14 × 12,5 × 12,5 =', '490,625'],
        ]),
        wordSimple(
          'Thực hành tính tiền điện / mua sắm bằng máy tính cầm tay:',
          `Một cửa hàng bán ${b} chiếc quạt điện, mỗi chiếc giá 485 000 đồng. Cửa hàng giảm giá 10% trên tổng hóa đơn. Dùng máy tính cầm tay tính tổng tiền ban đầu và số tiền khách phải trả.`,
          [`Số lượng: ${b} chiếc; Đơn giá: 485 000 đ; Giảm 10%`],
          'Tổng tiền hàng chưa giảm giá là:',
          `485 000 × ${b} = ${fmtVN(485000 * b)} (đồng)`,
          `Đáp số: ${fmtVN(Math.round(485000 * b * 0.9))} đồng.`,
          { steps: 2, solutionStatement2: 'Số tiền khách phải trả sau khi giảm 10% là:', calculation2: `${fmtVN(485000 * b)} × 90% = ${fmtVN(Math.round(485000 * b * 0.9))} (đồng)` },
        ),
      ]
    }

    // Luyện tập
    return [
      mk('g4_invoice', 'Thực hành trải nghiệm: Kiểm tra & Hoàn thành Hóa đơn siêu thị bằng MTCT:', {
        paid: 2000000,
        items: [
          { name: 'Nồi cơm điện gia đình', qty: 1, price: 895000 },
          { name: 'Ấm siêu tốc Inox', qty: 2, price: 245000 },
          { name: 'Bộ hộp thủy tinh', qty: 1, price: 365000 },
        ],
      }),
      mk('expr', 'Tính giá trị biểu thức (tính tay rồi dùng máy tính cầm tay kiểm tra lại):', {
        items: [
          { label: 'a)', expr: '48,5 × 3,6 + 125,4 : 1,2' },
          { label: 'b)', expr: '(642,8 − 184,4) : 4,8' },
        ],
      }),
      mk('g5_grade6chal', 'Thử thách Tư duy với Máy tính cầm tay:', {
        question: 'Bạn Nam muốn tính 245 × 36 trên máy tính cầm tay nhưng phím số [6] bị hỏng. Hãy nêu một cách ấn phím khác (không dùng phím [6]) để vẫn tìm được đúng kết quả.',
        answer: 'Có thể tách 36 = 4 × 9 hoặc 36 = 40 − 4. Ví dụ ấn: [2][4][5][×][4][×][9][=] = 8 820.',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 8: THỂ TÍCH. ĐƠN VỊ ĐO THỂ TÍCH (BÀI 45–48)
  // =========================================================================
  if (kind === 'g5v2_vol_intro' || kind === 'g5v2_cm3_dm3' || kind === 'g5v2_m3' || kind === 'g5v2_ch8_rev') {
    const a = rng.int(3, 5), b = rng.int(2, 4), c = rng.int(2, 3)
    const m3 = rng.int(2, 9), dm3 = rng.int(12, 85)

    if (goal === 'kp') {
      return [
        discover('Khám phá Thể tích & Quan hệ giữa m³, dm³ (lít), cm³:', {
          title: 'Mỗi đơn vị đo thể tích gấp 1 000 lần đơn vị bé hơn tiếp liền',
          visual: { kind: 'unitLadder', units: ['m³', 'dm³ (lít)', 'cm³'], stepLabel: '× 1 000', backLabel: ': 1 000' },
          steps: [
            '1 cm³ là thể tích hình lập phương cạnh 1 cm; 1 dm³ là thể tích hình lập phương cạnh 1 dm (1 dm³ = 1 lít).',
            '1 m³ là thể tích hình lập phương cạnh 1 m.',
            '1 m³ = 1 000 dm³ = 1 000 000 cm³; 1 dm³ = 1 000 cm³.',
          ],
          formula: '1 m³ = 1 000 dm³ = 1 000 lít · 1 dm³ = 1 000 cm³ · 1 cm³ = 0,001 dm³.',
          tryItem: { prompt: `Đổi nhanh: ${m3} m³ = ? dm³`, ans: `${fmtVN(m3 * 1000)} dm³` },
        }),
        mk('vizrow', 'Đếm số hình lập phương nhỏ cạnh 1 cm để xác định thể tích mỗi hình khối:', {
          cols: 2,
          items: [
            { vizType: 'solid3d5', h: 160, params: { kind: 'box', a, b, c, unit: 'cm', showGrid: true }, caption: `Hình A (${a} × ${b} × ${c})`, answerText: `V = ${a * b * c} cm³` },
            { vizType: 'solid3d5', h: 160, params: { kind: 'cube', a: 3, unit: 'cm', showGrid: true }, caption: 'Hình lập phương B (cạnh 3 cm)', answerText: 'V = 3 × 3 × 3 = 27 cm³' },
          ],
        }),
        tfItems('Nhận diện nhanh về đơn vị đo thể tích (Đúng ghi Đ, sai ghi S):', [
          ['1 dm³ = 1 lít.', true],
          ['1 m³ = 100 dm³.', false],
          ['2 m³ 50 dm³ = 2,05 m³.', true],
          ['Một hình được ghép bởi 18 hình lập phương 1 cm³ thì có thể tích 18 cm³.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_unitconv5', 'Viết số hoặc số thập phân thích hợp vào ô trống (Đơn vị đo thể tích):', {
          group: 'volume',
          items: [
            { label: 'a)', left: `${m3} m³`, ans: fmtVN(m3 * 1000), unit: 'dm³' },
            { label: 'b)', left: `${dm3} dm³`, ans: fmtVN(dm3 * 1000), unit: 'cm³' },
            { label: 'c)', left: `${m3} m³ ${dm3 * 10} dm³`, ans: fmtDecVN(m3 + (dm3 * 10) / 1000, 3), unit: 'm³' },
            { label: 'd)', left: `${dm3 * 100} cm³`, ans: fmtDecVN((dm3 * 100) / 1000, 2), unit: 'lít' },
          ],
        }),
        fillEqs('Đổi số đo thể tích dưới dạng phân số và số thập phân:', [
          ['[[3/4]] m³ = ? dm³', '750', 'dm³'],
          ['[[1/5]] dm³ = ? cm³', '200', 'cm³'],
          ['4 500 dm³ = ? m³', '4,5', 'm³'],
          ['0,25 m³ = ? lít', '250', 'lít'],
        ]),
        wordSimple(
          'Giải bài toán về đơn vị đo thể tích:',
          `Một bồn nước chứa được ${m3},5 m³ nước. Người ta đã dùng hết 1 250 lít nước để tưới cây. Hỏi trong bồn còn lại bao nhiêu lít nước?`,
          [`Bồn chứa: ${m3},5 m³ = ${fmtVN(m3 * 1000 + 500)} lít`, 'Đã dùng: 1 250 lít'],
          'Đổi thể tích nước trong bồn sang đơn vị lít:',
          `${m3},5 m³ = ${fmtVN(m3 * 1000 + 500)} dm³ = ${fmtVN(m3 * 1000 + 500)} lít`,
          `Đáp số: ${fmtVN(m3 * 1000 + 500 - 1250)} lít nước.`,
          { steps: 2, solutionStatement2: 'Số lít nước còn lại trong bồn là:', calculation2: `${fmtVN(m3 * 1000 + 500)} − 1 250 = ${fmtVN(m3 * 1000 + 500 - 1250)} (lít)` },
        ),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh các số đo thể tích khác đơn vị (điền >, <, =):', [
        ['2 m³ 45 dm³', '2,45 m³', '<'],
        ['3,5 dm³', '3 500 cm³', '='],
        ['1 250 lít', '1,2 m³', '>'],
        ['4 dm³ 8 cm³', '4,008 dm³', '='],
      ]),
      matchPairs('Nối hai số đo thể tích bằng nhau:', [
        ['1,5 m³', '1 500 lít'],
        ['250 cm³', '0,25 dm³'],
        ['[[4/5]] m³', '800 dm³'],
        ['3 m³ 60 dm³', '3,06 m³'],
      ]),
      mk('g4_boardrace', 'Đường đua Đổi đơn vị Thể tích (tính nhanh 8 chặng):', {
        tiles: [
          { q: '2 m³ = ? dm³', ans: '2 000 dm³' },
          { q: '0,4 dm³ = ? cm³', ans: '400 cm³' },
          { q: '500 lít = ? m³', ans: '0,5 m³' },
          { q: '3,2 lít = ? cm³', ans: '3 200 cm³' },
          { q: '[[1/4]] m³ = ? lít', ans: '250 lít' },
          { q: '7 500 cm³ = ? dm³', ans: '7,5 dm³' },
          { q: '1 m³ 5 dm³ = ? m³', ans: '1,005 m³' },
          { q: '0,08 m³ = ? dm³', ans: '80 dm³' },
        ],
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 9: DIỆN TÍCH & THỂ TÍCH MỘT SỐ HÌNH KHỐI (BÀI 49–55) & BÀI 71
  // =========================================================================

  // BÀI 49: Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ
  if (kind === 'g5v2_nets_3d') {
    const a = rng.int(3, 6), b = rng.int(2, 4), c = rng.int(2, 3)

    if (goal === 'kp') {
      return [
        discover('Khám phá Hình khai triển (Nets) của Hình lập phương, Hình hộp chữ nhật và Hình trụ:', {
          title: 'Trải phẳng các mặt của hình khối 3D',
          visual: { kind: 'nets3d5', params: { kind: 'cube', a, unit: 'cm' } },
          steps: [
            'Hình lập phương khai triển gồm 6 hình vuông bằng nhau.',
            'Hình hộp chữ nhật khai triển gồm 6 hình chữ nhật (3 cặp mặt đối diện bằng nhau).',
            'Hình trụ khai triển gồm 1 hình chữ nhật (mặt xung quanh) và 2 hình tròn bằng nhau (hai mặt đáy).',
          ],
          formula: 'Quan sát hình khai triển giúp nhận biết đúng kích thước từng mặt để tính diện tích toàn phần.',
          tryItem: { prompt: 'Hình khai triển gồm 2 hình tròn và 1 hình chữ nhật gấp được thành:', ans: 'Hình trụ' },
        }),
        mk('g5_netquiz', 'Xưởng Gấp hình 3D: Khoanh vào chữ đặt trước hình khai triển gấp được thành Hình lập phương:', {
          correct: 0,
          choices: [
            { label: 'Hình khai triển 1', params: { kind: 'cube', a, unit: 'cm' } },
            { label: 'Hình khai triển 2', params: { kind: 'box', a: a + 2, b, c, unit: 'cm' } },
            { label: 'Hình khai triển 3', params: { kind: 'cylinder', a, unit: 'cm' } },
          ],
        }),
        tfItems('Nhận diện nhanh đặc điểm hình khai triển 3D (Đúng ghi Đ, sai ghi S):', [
          ['Hình khai triển của hình lập phương luôn gồm 6 hình vuông bằng nhau.', true],
          ['Hình khai triển của hình trụ gồm 2 hình vuông và 1 hình tròn.', false],
          ['Hình hộp chữ nhật có 6 mặt, 8 đỉnh và 12 cạnh.', true],
          ['Diện tích của hình khai triển chính là diện tích toàn phần của hình khối đó.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('vizrow', 'Quan sát các hình khai triển, gọi tên hình khối và tính diện tích toàn phần:', {
          cols: 3,
          items: [
            { vizType: 'nets3d5', h: 155, params: { kind: 'cube', a, unit: 'cm' }, caption: 'Hình khai triển 1', answerText: `Hình lập phương (Stp = ${6 * a * a} cm²)` },
            { vizType: 'nets3d5', h: 155, params: { kind: 'box', a: a + 2, b, c, unit: 'cm' }, caption: 'Hình khai triển 2', answerText: `Hình hộp CN (Stp = ${2 * ((a + 2) * b + b * c + (a + 2) * c)} cm²)` },
            { vizType: 'nets3d5', h: 155, params: { kind: 'cylinder', a, unit: 'cm' }, caption: 'Hình khai triển 3', answerText: 'Hình trụ' },
          ],
        }),
        fillEqs('Tính diện tích tấm bìa cần dùng để cắt mỗi hình khai triển (không tính mép dán):', [
          [`Hình lập phương cạnh ${a} cm → Diện tích bìa:`, String(6 * a * a), 'cm²'],
          [`Hình hộp CN (${a + 2} cm × ${b} cm × ${c} cm) → Diện tích bìa:`, String(2 * ((a + 2) * b + b * c + (a + 2) * c)), 'cm²'],
          ['Hình lập phương không nắp cạnh 5 cm (5 mặt vuông) → Diện tích:', '125', 'cm²'],
        ]),
        wordSimple(
          'Giải bài toán cắt bìa làm hộp:',
          `Nam muốn cắt một hình khai triển để gấp thành hộp quà hình lập phương có nắp cạnh ${a * 2} cm. Hỏi Nam cần miếng bìa có diện tích ít nhất bao nhiêu xăng-ti-mét vuông?`,
          [`Hình lập phương có 6 mặt vuông cạnh ${a * 2} cm`],
          'Diện tích một mặt của hộp quà là:',
          `${a * 2} × ${a * 2} = ${4 * a * a} (cm²)`,
          `Đáp số: ${24 * a * a} cm².`,
          { steps: 2, solutionStatement2: 'Diện tích miếng bìa cần dùng (6 mặt) là:', calculation2: `${4 * a * a} × 6 = ${24 * a * a} (cm²)` },
        ),
      ]
    }

    // Luyện tập
    return [
      matchPairs('Nối hình khối 3D với mô tả hình khai triển đúng của nó:', [
        ['Hình lập phương (có nắp)', '6 hình vuông bằng nhau'],
        ['Hình hộp chữ nhật (không nắp)', '5 hình chữ nhật (4 mặt bên + 1 đáy)'],
        ['Hình trụ (đủ 2 đáy)', '1 hình chữ nhật và 2 hình tròn bằng nhau'],
        ['Hộp lập phương không nắp', '5 hình vuông bằng nhau'],
      ]),
      mk('g5_netquiz', 'Chọn nhanh hình khai triển gấp được thành Hình hộp chữ nhật:', {
        correct: 1,
        choices: [
          { label: 'Phương án A', params: { kind: 'cube', a: 4, unit: 'cm' } },
          { label: 'Phương án B', params: { kind: 'box', a: 6, b: 3, c: 2, unit: 'cm' } },
          { label: 'Phương án C', params: { kind: 'cylinder', a: 4, unit: 'cm' } },
        ],
      }),
      mk('g5_grade6chal', 'Thử thách Tư duy Không gian (Hình khai triển xúc xắc):', {
        question: 'Một hình lập phương có 6 mặt đánh số 1, 2, 3, 4, 5, 6 sao cho tổng hai mặt đối diện luôn bằng 7. Nếu mặt đáy là số 2 và mặt trước là số 3 thì mặt trên và mặt sau lần lượt là số mấy?',
        answer: 'Mặt trên đối diện mặt đáy (2) nên là 7 − 2 = 5. Mặt sau đối diện mặt trước (3) nên là 7 − 3 = 4.',
      }),
    ]
  }

  // BÀI 50–55 & BÀI 71: Sxq, Stp và Thể tích Hình hộp chữ nhật, Hình lập phương
  if (
    kind === 'g5v2_box_area' || kind === 'g5v2_cube_area' ||
    kind === 'g5v2_box_vol' || kind === 'g5v2_cube_vol' ||
    kind === 'g5v2_vol_est' || kind === 'g5v2_ch9_rev' || kind === 'g5v2_fin_geo'
  ) {
    const a = rng.int(5, 10), b = rng.int(3, 6), c = rng.int(2, 5)
    const s = rng.int(4, 8)
    const sxqBox = 2 * (a + b) * c
    const stpBox = sxqBox + 2 * a * b
    const volBox = a * b * c
    const isCube = kind === 'g5v2_cube_area' || kind === 'g5v2_cube_vol'
    const isVol = kind === 'g5v2_box_vol' || kind === 'g5v2_cube_vol' || kind === 'g5v2_vol_est'

    if (goal === 'kp') {
      return [
        discover(
          isCube
            ? 'Khám phá công thức Diện tích & Thể tích Hình lập phương:'
            : 'Khám phá công thức Diện tích & Thể tích Hình hộp chữ nhật:',
          {
            title: isCube ? `Hình lập phương cạnh a = ${s} cm` : `Hình hộp chữ nhật: dài ${a}, rộng ${b}, cao ${c} (dm)`,
            visual: { kind: 'solid3d5', params: isCube ? { kind: 'cube', a: s, unit: 'cm', showGrid: isVol } : { kind: 'box', a, b, c, unit: 'dm', showGrid: false } },
            steps: isCube
              ? [
                  `Diện tích 1 mặt vuông: a × a = ${s} × ${s} = ${s * s} cm².`,
                  `Diện tích xung quanh (4 mặt): Sxq = a × a × 4 = ${4 * s * s} cm²; Toàn phần (6 mặt): Stp = a × a × 6 = ${6 * s * s} cm².`,
                  `Thể tích hình lập phương: V = a × a × a = ${s * s * s} cm³.`,
                ]
              : [
                  `Diện tích xung quanh = Chu vi mặt đáy × Chiều cao: Sxq = (a + b) × 2 × c = ${sxqBox} dm².`,
                  `Diện tích toàn phần = Sxq + Diện tích 2 đáy: Stp = ${sxqBox} + 2 × (${a} × ${b}) = ${stpBox} dm².`,
                  `Thể tích hình hộp chữ nhật: V = a × b × c = ${a} × ${b} × ${c} = ${volBox} dm³.`,
                ],
            formula: isCube
              ? 'Hình lập phương cạnh a: Sxq = a × a × 4 · Stp = a × a × 6 · V = a × a × a.'
              : 'Hình hộp CN (a, b, c cùng đơn vị): Sxq = (a + b) × 2 × c · Stp = Sxq + a × b × 2 · V = a × b × c.',
            tryItem: {
              prompt: isCube ? 'Hình lập phương cạnh 5 cm có thể tích V =' : 'Hình hộp CN (4 cm × 3 cm × 2 cm) có V =',
              ans: isCube ? '125 cm³' : '24 cm³',
            },
          },
        ),
        mk('statstable', 'Hoàn thành bảng công thức tính cho Hình hộp chữ nhật & Hình lập phương:', {
          headers: ['Hình khối', 'Kích thước', 'Sxq', 'Stp', 'Thể tích V'],
          rows: [
            ['Hình lập phương', 'a = 4 cm', '?', '?', '?'],
            ['Hình hộp CN', 'a=5, b=3, c=2 (dm)', '?', '?', '?'],
          ],
          questions: [
            { q: 'Kết quả dòng 1 (Hình lập phương cạnh 4 cm):', ans: 'Sxq = 64 cm²; Stp = 96 cm²; V = 64 cm³' },
            { q: 'Kết quả dòng 2 (Hình hộp CN 5 dm × 3 dm × 2 dm):', ans: 'Sxq = 32 dm²; Stp = 62 dm²; V = 30 dm³' },
          ],
        }),
        tfItems('Kiểm tra nhanh công thức hình khối 3D (Đúng ghi Đ, sai ghi S):', [
          ['Muốn tính Sxq hình hộp chữ nhật, ta lấy chu vi mặt đáy nhân chiều cao (cùng đơn vị đo).', true],
          ['Thể tích hình lập phương cạnh 3 cm là 3 × 3 × 6 = 54 cm³.', false],
          ['Nếu cạnh hình lập phương tăng gấp đôi thì thể tích tăng gấp 8 lần.', true],
          ['Một bể cá không nắp có diện tích kính bằng Sxq + diện tích 1 mặt đáy.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('vizrow', 'Quan sát hình hộp chữ nhật và hình lập phương 3D rồi tính Sxq, Stp và V:', {
          cols: 2,
          items: [
            { vizType: 'solid3d5', h: 165, params: { kind: 'box', a, b, c, unit: 'dm' }, caption: 'Hình hộp chữ nhật', answerText: `Sxq=${sxqBox} dm²; Stp=${stpBox} dm²; V=${volBox} dm³` },
            { vizType: 'solid3d5', h: 165, params: { kind: 'cube', a: s, unit: 'cm' }, caption: 'Hình lập phương', answerText: `Sxq=${4 * s * s} cm²; Stp=${6 * s * s} cm²; V=${s * s * s} cm³` },
          ],
        }),
        fillEqs('Áp dụng công thức tính nhanh diện tích và thể tích:', [
          [`Hình hộp CN (${a} × ${b} × ${c} dm) → V =`, String(volBox), 'dm³'],
          [`Hình lập phương cạnh ${s} cm → Stp =`, String(6 * s * s), 'cm²'],
          ['Hình hộp CN dài 2,5 m; rộng 1,6 m; cao 1,2 m → V =', '4,8', 'm³'],
          ['Hình lập phương cạnh 2,5 dm → Sxq =', '25', 'dm²'],
        ]),
        wordSimple(
          'Giải bài toán Hình khối cơ bản (Bể cá không nắp):',
          `Một bể cá cảnh bằng kính (không có nắp) dạng hình hộp chữ nhật có chiều dài ${a} dm, chiều rộng ${b} dm và chiều cao ${c} dm. Tính diện tích kính làm bể và thể tích tối đa của bể (theo lít).`,
          [`Dài: ${a} dm; Rộng: ${b} dm; Cao: ${c} dm`, 'Bể không nắp → Skính = Sxq + Sđáy; V = ? lít'],
          'Diện tích kính làm bể cá là:',
          `2 × (${a} + ${b}) × ${c} + ${a} × ${b} = ${sxqBox + a * b} (dm²)`,
          `Đáp số: ${sxqBox + a * b} dm² kính; ${volBox} lít nước.`,
          { steps: 2, solutionStatement2: 'Thể tích nước tối đa bể chứa được là:', calculation2: `${a} × ${b} × ${c} = ${volBox} (dm³) = ${volBox} (lít)` },
        ),
      ]
    }

    // Luyện tập
    return [
      mk('g5_volchal', 'Vận dụng thực tế: Thử thách Tính thể tích hòn đá thả chìm vào bể nước:', {
        mode: 'stone', a: 5, b: 4, h1: 3, h2: 4.5,
        text: 'Một bể nước hình hộp chữ nhật có chiều dài 5 dm, chiều rộng 4 dm. Mực nước ban đầu cao 3 dm. Khi thả một hòn đá chìm hoàn toàn vào bể thì mực nước dâng lên tới 4,5 dm. Tính thể tích hòn đá đó.',
      }),
      wordSimple(
        'Bài toán thực tế tổng hợp (Quét vôi phòng học trừ diện tích cửa):',
        'Người ta muốn quét vôi bốn bức tường xung quanh và trần nhà bên trong một phòng học dạng hình hộp chữ nhật dài 8 m, rộng 6 m, cao 3,5 m. Biết tổng diện tích các cửa là 12,5 m². Tính diện tích cần quét vôi.',
        ['Dài 8 m; Rộng 6 m; Cao 3,5 m', 'Quét Sxq + Trần − Diện tích cửa (12,5 m²)'],
        'Diện tích xung quanh bốn bức tường phòng học là:',
        '(8 + 6) × 2 × 3,5 = 98 (m²)',
        'Đáp số: 133,5 m².',
        {
          steps: 3,
          solutionStatement2: 'Diện tích trần nhà phòng học là:',
          calculation2: '8 × 6 = 48 (m²)',
          solutionStatement3: 'Diện tích phần cần quét vôi là:',
          calculation3: '98 + 48 − 12,5 = 133,5 (m²)',
        },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy Hình khối:', {
        question: 'Một hình lập phương có diện tích toàn phần là 150 cm². Hãy tính độ dài cạnh và thể tích của hình lập phương đó.',
        answer: 'Diện tích một mặt là: 150 : 6 = 25 (cm²). Vì 5 × 5 = 25 nên cạnh hình lập phương là 5 cm. Thể tích là: 5 × 5 × 5 = 125 (cm³).',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 10: SỐ ĐO THỜI GIAN, VẬN TỐC & CHUYỂN ĐỘNG ĐỀU (BÀI 56–62) & BÀI 72, 73
  // =========================================================================

  // BÀI 56 & BÀI 72: Các đơn vị đo thời gian / Ôn tập đo lường
  if (kind === 'g5v2_time_units' || kind === 'g5v2_fin_meas') {
    if (goal === 'kp') {
      return [
        discover('Khám phá bảng đơn vị đo Thời gian & cách đổi sang số thập phân:', {
          title: 'Hệ đếm 60 (giờ – phút – giây) và năm nhuận',
          visual: { kind: 'unitLadder', units: ['thế kỉ', 'năm', 'ngày', 'giờ', 'phút', 'giây'], stepLabel: '× 100 / × 365 / × 24 / × 60', backLabel: ': 60' },
          steps: [
            '1 thế kỉ = 100 năm; 1 năm thường = 365 ngày; 1 năm nhuận = 366 ngày (tháng 2 có 29 ngày).',
            '1 ngày = 24 giờ; 1 giờ = 60 phút; 1 phút = 60 giây.',
            'Đổi phút sang giờ (số thập phân): lấy số phút chia cho 60. Vd: 15 phút = 0,25 giờ; 30 phút = 0,5 giờ; 45 phút = 0,75 giờ.',
          ],
          formula: '15 phút = 0,25 giờ · 30 phút = 0,5 giờ · 45 phút = 0,75 giờ · 12 phút = 0,2 giờ · 6 phút = 0,1 giờ.',
          tryItem: { prompt: 'Đổi nhanh 1 giờ 45 phút sang số thập phân (giờ):', ans: '1,75 giờ' },
        }),
        mk('statstable', 'Hoàn thành bảng quy đổi phút ↔ giờ thập phân quen thuộc:', {
          headers: ['Số phút', '6 phút', '15 phút', '30 phút', '45 phút', '48 phút'],
          rows: [['Số giờ (STP)', '0,1 giờ', '?', '?', '?', '?']],
          questions: [
            { q: 'Viết lần lượt 4 số thập phân còn thiếu trong bảng:', ans: '0,25 giờ; 0,5 giờ; 0,75 giờ; 0,8 giờ' },
          ],
        }),
        tfItems('Nhận diện nhanh kiến thức thời gian (Đúng ghi Đ, sai ghi S):', [
          ['2 giờ 30 phút = 2,3 giờ.', false],
          ['2 giờ 30 phút = 2,5 giờ.', true],
          ['Năm 2024 là năm nhuận nên tháng 2 có 29 ngày.', true],
          ['1,25 giờ = 1 giờ 15 phút = 75 phút.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_unitconv5', 'Viết số hoặc số thập phân thích hợp vào ô trống (Số đo thời gian):', {
          group: 'time',
          items: [
            { label: 'a)', left: '2 giờ 30 phút', ans: '2,5', unit: 'giờ' },
            { label: 'b)', left: '1 giờ 15 phút', ans: '1,25', unit: 'giờ' },
            { label: 'c)', left: '3 phút 45 giây', ans: '3,75', unit: 'phút' },
            { label: 'd)', left: '1,5 giờ', ans: '90', unit: 'phút' },
          ],
        }),
        fillEqs('Đổi các đơn vị đo thời gian sau:', [
          ['48 phút = ? giờ', '0,8', 'giờ'],
          ['2 ngày 12 giờ = ? ngày', '2,5', 'ngày'],
          ['36 giây = ? phút', '0,6', 'phút'],
          ['3 thế kỉ 25 năm = ? năm', '325', 'năm'],
        ]),
        wordSimple(
          'Giải bài toán về thời gian:',
          'Buổi sáng em bắt đầu học lúc 7 giờ 30 phút và tan học lúc 11 giờ 15 phút. Hỏi thời gian học buổi sáng của em là bao nhiêu giờ (viết dưới dạng số thập phân)?',
          ['Bắt đầu: 7 giờ 30 phút; Tan học: 11 giờ 15 phút'],
          'Thời gian học buổi sáng là:',
          '11 giờ 15 phút − 7 giờ 30 phút = 3 giờ 45 phút',
          'Đáp số: 3,75 giờ.',
          { steps: 2, solutionStatement2: 'Đổi sang đơn vị giờ (số thập phân):', calculation2: '3 giờ 45 phút = 3,75 giờ' },
        ),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh các số đo thời gian (điền >, <, =):', [
        ['1 giờ 30 phút', '1,3 giờ', '>'],
        ['2,25 giờ', '135 phút', '='],
        ['[[3/4]] giờ', '45 phút', '='],
        ['1,4 phút', '80 giây', '>'],
      ]),
      matchPairs('Nối các số đo thời gian bằng nhau:', [
        ['1,5 giờ', '90 phút'],
        ['45 phút', '0,75 giờ'],
        ['2 phút 15 giây', '135 giây'],
        ['1 ngày 6 giờ', '1,25 ngày'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Thời gian & Lịch:', {
        question: 'Bạn Minh sinh ngày 15 tháng 8 năm 2015. Hỏi từ năm 2015 đến hết năm 2028 có những năm nào là năm nhuận? Tính tổng số ngày của 4 năm liên tiếp từ 2023 đến 2026.',
        answer: 'Các năm nhuận (chia hết cho 4) là: 2016, 2020, 2024, 2028. Trong 4 năm 2023–2026 có 1 năm nhuận (2024) và 3 năm thường → Tổng số ngày: 365 × 3 + 366 = 1 461 ngày.',
      }),
    ]
  }

  // BÀI 57: Cộng, trừ số đo thời gian
  if (kind === 'g5v2_time_addsub') {
    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc Cộng, trừ số đo thời gian (nhớ & mượn 60):', {
          title: 'Đổi đơn vị khi phút ≥ 60 hoặc mượn 1 giờ = 60 phút',
          visual: {
            kind: 'verticalExample',
            lines: ['  2 giờ 45 phút', '+ 1 giờ 30 phút', '───────────────', '  3 giờ 75 phút', '= 4 giờ 15 phút'],
            note: '75 phút = 1 giờ 15 phút (cộng nhớ sang giờ)',
          },
          steps: [
            'Đặt tính thẳng cột theo từng loại đơn vị (giờ thẳng giờ, phút thẳng phút).',
            'Phép cộng: nếu đơn vị nhỏ ≥ 60 thì đổi sang đơn vị lớn hơn liền kề (60 phút = 1 giờ; 60 giây = 1 phút).',
            'Phép trừ: nếu đơn vị nhỏ của số bị trừ bé hơn số trừ, ta mượn 1 đơn vị lớn đổi thành 60 đơn vị nhỏ rồi trừ.',
          ],
          formula: 'Ví dụ mượn: 5 giờ 20 phút − 2 giờ 45 phút → Đổi 5 giờ 20 phút = 4 giờ 80 phút rồi trừ = 2 giờ 35 phút.',
          tryItem: { prompt: 'Tính nhanh: 3 giờ 40 phút + 1 giờ 35 phút =', ans: '5 giờ 15 phút' },
        }),
        fillEqs('Điền bước đổi đơn vị trước khi cộng/trừ số đo thời gian:', [
          ['4 giờ 75 phút = ? giờ 15 phút (điền số giờ):', '5', 'giờ'],
          ['6 giờ 15 phút = 5 giờ ? phút (điền số phút):', '75', 'phút'],
          ['3 phút 85 giây = 4 phút ? giây (điền số giây):', '25', 'giây'],
          ['8 phút 10 giây = 7 phút ? giây (điền số giây):', '70', 'giây'],
        ]),
        tfItems('Kiểm tra nhanh phép cộng, trừ số đo thời gian (Đúng ghi Đ, sai ghi S):', [
          ['2 giờ 40 phút + 1 giờ 20 phút = 4 giờ.', true],
          ['5 giờ 10 phút − 2 giờ 30 phút = 3 giờ 20 phút.', false],
          ['3 phút 45 giây + 2 phút 30 giây = 6 phút 15 giây.', true],
          ['1 ngày − 6 giờ 30 phút = 17 giờ 30 phút.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_decvertical', 'Đặt tính rồi tính (cộng, trừ số đo thời gian, đổi đơn vị nếu cần):', {
          mode: 'time',
          items: [
            { kind: 'time', op: '+', u1: 'giờ', u2: 'phút', a1: rng.int(1, 4), a2: rng.pick([35, 45, 50]), b1: rng.int(1, 3), b2: rng.pick([25, 30, 40]) },
            { kind: 'time', op: '+', u1: 'phút', u2: 'giây', a1: rng.int(4, 10), a2: rng.pick([40, 45, 55]), b1: rng.int(2, 6), b2: rng.pick([25, 35, 40]) },
            { kind: 'time', op: '−', u1: 'giờ', u2: 'phút', a1: rng.int(5, 9), a2: rng.pick([15, 20, 25]), b1: rng.int(2, 4), b2: rng.pick([35, 45, 50]) },
            { kind: 'time', op: '−', u1: 'phút', u2: 'giây', a1: rng.int(8, 14), a2: rng.pick([10, 20]), b1: rng.int(3, 6), b2: rng.pick([35, 45]) },
          ],
        }),
        wordSimple(
          'Giải bài toán có lời văn (Thời gian di chuyển):',
          'Chuyến tàu hỏa xuất phát từ ga Hà Nội lúc 6 giờ 45 phút và đến ga Vinh lúc 12 giờ 20 phút. Hỏi chuyến tàu đó đi hết bao lâu?',
          ['Xuất phát: 6 giờ 45 phút; Đến nơi: 12 giờ 20 phút'],
          'Thời gian chuyến tàu hỏa đi từ Hà Nội đến Vinh là:',
          '12 giờ 20 phút − 6 giờ 45 phút = 5 giờ 35 phút',
          'Đáp số: 5 giờ 35 phút.',
        ),
        fillEqs('Tính nhanh khoảng thời gian:', [
          ['Từ 8 giờ 15 phút đến 10 giờ 45 phút là:', '2 giờ 30 phút'],
          ['Từ 14 giờ 40 phút đến 16 giờ 10 phút là:', '1 giờ 30 phút'],
          ['1 giờ 50 phút + 2 giờ 25 phút =', '4 giờ 15 phút'],
        ]),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh kết quả các phép tính số đo thời gian:', [
        ['2 giờ 45 phút + 1 giờ 25 phút', '4 giờ', '>'],
        ['5 giờ 15 phút − 2 giờ 45 phút', '2,5 giờ', '='],
        ['3 phút 40 giây + 2 phút 20 giây', '360 giây', '='],
        ['6 giờ − 2 giờ 35 phút', '3 giờ 35 phút', '<'],
      ]),
      wordSimple(
        'Bài toán vận dụng nhiều bước (Lịch trình có nghỉ dọc đường):',
        'Một xe khách khởi hành từ A lúc 7 giờ 25 phút, đi hết 2 giờ 45 phút đến trạm dừng chân, nghỉ lại 30 phút rồi đi tiếp 1 giờ 50 phút nữa thì đến B. Hỏi xe khách đến B lúc mấy giờ?',
        ['Khởi hành: 7g25p · Chặng 1: 2g45p · Nghỉ: 30p · Chặng 2: 1g50p'],
        'Tổng thời gian xe khách chạy và nghỉ dọc đường là:',
        '2 giờ 45 phút + 30 phút + 1 giờ 50 phút = 5 giờ 5 phút',
        'Đáp số: 12 giờ 30 phút.',
        { steps: 2, solutionStatement2: 'Thời điểm xe khách đến B là:', calculation2: '7 giờ 25 phút + 5 giờ 5 phút = 12 giờ 30 phút' },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy Thời gian:', {
        question: 'Bạn An chạy 2 vòng sân hết 4 phút 25 giây, nhanh hơn bạn Bình 38 giây. Hỏi bạn Bình chạy 2 vòng sân hết bao lâu và tổng thời gian chạy của cả hai bạn là bao nhiêu?',
        answer: 'Thời gian chạy của Bình: 4 phút 25 giây + 38 giây = 5 phút 3 giây. Tổng thời gian của cả hai bạn: 4 phút 25 giây + 5 phút 3 giây = 9 phút 28 giây.',
      }),
    ]
  }

  // BÀI 58: Nhân, chia số đo thời gian với một số
  if (kind === 'g5v2_time_muldiv') {
    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc Nhân, chia số đo thời gian với một số:', {
          title: 'Nhân từng đơn vị rồi đổi; Chia từ đơn vị lớn sang đơn vị nhỏ',
          visual: {
            kind: 'verticalExample',
            lines: ['  1 giờ 25 phút', '×             3', '───────────────', '  3 giờ 75 phút', '= 4 giờ 15 phút'],
            note: 'Khi chia còn dư đơn vị lớn → đổi sang đơn vị nhỏ rồi cộng tiếp!',
          },
          steps: [
            'Nhân số đo thời gian với 1 số: nhân từng loại đơn vị với số đó; nếu phần đơn vị nhỏ ≥ 60 thì đổi sang đơn vị lớn.',
            'Chia số đo thời gian cho 1 số: chia đơn vị lớn trước; nếu còn dư thì đổi số dư sang đơn vị nhỏ liền kề, cộng gộp rồi chia tiếp.',
            'Ví dụ chia: 7 giờ 30 phút : 3 → 7 : 3 = 2 giờ dư 1 giờ (= 60 phút); (60 + 30) : 3 = 30 phút → Kết quả: 2 giờ 30 phút.',
          ],
          formula: 'Nhớ kiểm tra đổi đơn vị (60 phút = 1 giờ; 60 giây = 1 phút; 24 giờ = 1 ngày) ở bước cuối!',
          tryItem: { prompt: 'Tính nhanh: 2 giờ 20 phút × 3 =', ans: '7 giờ' },
        }),
        fillEqs('Hoàn thành các bước nhân, chia số đo thời gian cơ bản:', [
          ['1 giờ 15 phút × 4 =', '5 giờ'],
          ['2 phút 30 giây × 2 =', '5 phút'],
          ['4 giờ 20 phút : 2 =', '2 giờ 10 phút'],
          ['5 giờ : 2 =', '2 giờ 30 phút'],
        ]),
        tfItems('Kiểm tra nhanh phép nhân, chia số đo thời gian (Đúng ghi Đ, sai ghi S):', [
          ['3 giờ 20 phút × 3 = 10 giờ.', true],
          ['5 giờ 20 phút : 4 = 1 giờ 5 phút.', false],
          ['Khi chia 7 giờ 15 phút cho 3, dư 1 giờ đổi thành 60 phút rồi cộng với 15 phút thành 75 phút.', true],
          ['2 ngày 6 giờ × 4 = 9 ngày.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_decvertical', 'Đặt tính rồi tính (nhân, chia số đo thời gian với một số):', {
          mode: 'time',
          items: [
            { kind: 'time', op: '×', u1: 'giờ', u2: 'phút', a1: rng.int(1, 3), a2: rng.pick([25, 35, 40]), factor: rng.pick([3, 4]) },
            { kind: 'time', op: '×', u1: 'phút', u2: 'giây', a1: rng.int(3, 7), a2: rng.pick([20, 35, 45]), factor: rng.pick([2, 3, 5]) },
            { kind: 'time', op: ':', u1: 'giờ', u2: 'phút', a1: 7, a2: 30, factor: 3 },
            { kind: 'time', op: ':', u1: 'phút', u2: 'giây', a1: 13, a2: 20, factor: 4 },
          ],
        }),
        wordSimple(
          'Giải bài toán sản xuất sản phẩm:',
          'Một người thợ làm xong 1 sản phẩm thủ công hết 1 giờ 25 phút. Hỏi người thợ đó làm 4 sản phẩm như thế hết bao nhiêu thời gian?',
          ['1 sản phẩm: 1 giờ 25 phút', '4 sản phẩm: ? thời gian'],
          'Thời gian người thợ làm xong 4 sản phẩm là:',
          '1 giờ 25 phút × 4 = 4 giờ 100 phút = 5 giờ 40 phút',
          'Đáp số: 5 giờ 40 phút.',
        ),
        wordSimple(
          'Giải bài toán chia đều thời gian:',
          'Một vận động viên chạy 4 vòng sân vận động hết 9 phút 20 giây. Hỏi trung bình mỗi vòng vận động viên đó chạy hết bao nhiêu phút, bao nhiêu giây?',
          ['4 vòng: 9 phút 20 giây', '1 vòng: ? phút ? giây'],
          'Thời gian trung bình chạy 1 vòng sân là:',
          '9 phút 20 giây : 4 = 2 phút 20 giây',
          'Đáp số: 2 phút 20 giây.',
        ),
      ]
    }

    // Luyện tập
    return [
      mk('convenient', 'Tính giá trị biểu thức số đo thời gian theo 2 bước:', {
        items: [
          { label: 'a)', expr: '(2 giờ 15 phút + 1 giờ 25 phút) × 3', step1: '3 giờ 40 phút × 3', step2: '9 giờ 120 phút', step3: '11 giờ' },
          { label: 'b)', expr: '(8 giờ 20 phút − 2 giờ 50 phút) : 3', step1: '5 giờ 30 phút : 3', step2: '1 giờ + (150 phút : 3)', step3: '1 giờ 50 phút' },
        ],
      }),
      cmpItems('So sánh kết quả các phép tính số đo thời gian:', [
        ['1 giờ 45 phút × 4', '7 giờ', '='],
        ['10 giờ 15 phút : 5', '2 giờ 5 phút', '<'],
        ['3 phút 25 giây × 3', '10 phút', '>'],
        ['7 giờ 30 phút : 3', '2,5 giờ', '='],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy (Năng suất làm việc):', {
        question: 'Một người thợ mộc làm việc từ 7 giờ 30 phút đến 11 giờ 15 phút thì hoàn thành xong 3 chiếc ghế giống hệt nhau. Hỏi để làm xong 5 chiếc ghế như thế, người thợ cần bao nhiêu thời gian?',
        answer: 'Thời gian làm 3 chiếc ghế: 11 giờ 15 phút − 7 giờ 30 phút = 3 giờ 45 phút. Thời gian làm 1 chiếc ghế: 3 giờ 45 phút : 3 = 1 giờ 15 phút. Thời gian làm 5 chiếc ghế: 1 giờ 15 phút × 5 = 6 giờ 15 phút.',
      }),
    ]
  }

  // BÀI 59–62 & BÀI 73: Vận tốc, Quãng đường, Thời gian, Chuyển động đều
  if (kind === 'g5v2_velocity' || kind === 'g5v2_dist_time' || kind === 'g5v2_motion_exp' || kind === 'g5v2_ch10_rev' || kind === 'g5v2_fin_motion') {
    const v = rng.pick([40, 45, 48, 50, 60])
    const t = rng.pick([1.5, 2, 2.5, 3])
    const s = v * t
    const findMode = kind === 'g5v2_velocity' ? 'v' : (rng.pick(['s', 't']))

    if (goal === 'kp') {
      return [
        discover('Khám phá mối quan hệ giữa Quãng đường (s), Vận tốc (v) và Thời gian (t):', {
          title: 'Tam giác công thức Chuyển động đều',
          visual: { kind: 'motionPath' },
          steps: [
            `Muốn tính vận tốc, lấy quãng đường chia cho thời gian: v = s : t. (Ví dụ: ${fmtDecVN(s, 1)} : ${fmtDecVN(t, 1)} = ${v} km/giờ).`,
            'Muốn tính quãng đường, lấy vận tốc nhân với thời gian: s = v × t.',
            'Muốn tính thời gian, lấy quãng đường chia cho vận tốc: t = s : v.',
          ],
          formula: 'v = s : t  |  s = v × t  |  t = s : v (nhớ đồng bộ đơn vị km – giờ – km/giờ hoặc m – giây – m/giây!).',
          tryItem: { prompt: 'Xe đạp đi 36 km hết 2,5 giờ có vận tốc là:', ans: '14,4 km/giờ' },
        }),
        mk('g5_motiontbl', 'Hoàn thành bảng quan hệ s – v – t (điền số đo còn thiếu vào ?):', {
          rows: [
            { vehicle: 'Ô tô', s: `${fmtDecVN(s, 1)} km`, v: `${v} km/giờ`, t: `${fmtDecVN(t, 1)} giờ`, hide: 'v' },
            { vehicle: 'Xe máy', s: '96 km', v: '40 km/giờ', t: '2,4 giờ', hide: 's' },
            { vehicle: 'Tàu hỏa', s: '210 km', v: '70 km/giờ', t: '3 giờ', hide: 't' },
            { vehicle: 'Vận động viên', s: '180 m', v: '9 m/giây', t: '20 giây', hide: 'v' },
          ],
        }),
        tfItems('Nhận diện nhanh về Chuyển động đều (Đúng ghi Đ, sai ghi S):', [
          ['Vận tốc 54 km/giờ nghĩa là trung bình mỗi giờ đi được 54 km.', true],
          ['Một xe đi 120 km trong 2 giờ 30 phút thì tính v = 120 : 2,3.', false],
          ['Vận tốc 36 km/giờ bằng đúng 10 m/giây.', true],
          ['Khi thời gian đo bằng phút còn vận tốc đo bằng km/giờ, cần đổi phút ra giờ trước khi tính s.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_motion', 'Giải bài toán Chuyển động đều (dựa vào sơ đồ tuyến đường & bảng s – v – t):', {
          find: findMode, s, v, t, sUnit: 'km', tUnit: 'giờ', vUnit: 'km/giờ', from: 'A', to: 'B',
          text: findMode === 'v'
            ? `Một ô tô đi quãng đường AB dài ${fmtDecVN(s, 1)} km hết ${fmtDecVN(t, 1)} giờ. Tính vận tốc của ô tô đó (theo km/giờ).`
            : findMode === 's'
              ? `Một xe máy đi từ A đến B với vận tốc ${v} km/giờ trong thời gian ${fmtDecVN(t, 1)} giờ. Tính độ dài quãng đường AB.`
              : `Một ô tô đi trên quãng đường AB dài ${fmtDecVN(s, 1)} km với vận tốc ${v} km/giờ. Hỏi ô tô đó đi hết quãng đường AB trong bao lâu?`,
          lines: 4,
        }),
        mk('g5_motion', 'Bài tập vận dụng đơn vị mét và giây (m/giây):', {
          find: findMode === 'v' ? 's' : 'v', s: 180, v: 12, t: 15, sUnit: 'm', tUnit: 'giây', vUnit: 'm/giây', from: 'Xuất phát', to: 'Đích',
          text: findMode === 'v'
            ? 'Một vận động viên chạy với vận tốc 12 m/giây trong 15 giây. Tính quãng đường vận động viên chạy được.'
            : 'Một vận động viên chạy được quãng đường 180 m hết 15 giây. Tính vận tốc chạy của vận động viên đó.',
          lines: 4,
        }),
        fillEqs('Đổi đơn vị vận tốc (km/giờ ↔ m/giây ↔ m/phút):', [
          ['36 km/giờ = ? m/giây', '10', 'm/giây'],
          ['54 km/giờ = ? m/giây', '15', 'm/giây'],
          ['12 m/giây = ? km/giờ', '43,2', 'km/giờ'],
          ['600 m/phút = ? km/giờ', '36', 'km/giờ'],
        ]),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh hai vận tốc khác đơn vị (điền >, <, =):', [
        ['36 km/giờ', '10 m/giây', '='],
        ['45 km/giờ', '15 m/giây', '<'],
        ['72 km/giờ', '1 100 m/phút', '>'],
        ['18 km/giờ', '5 m/giây', '='],
      ]),
      wordSimple(
        'Bài toán chuyển động có thời điểm xuất phát & nghỉ dọc đường:',
        `Một ô tô đi từ tỉnh A lúc 6 giờ 30 phút, dọc đường nghỉ ăn sáng 30 phút và đến tỉnh B lúc 10 giờ 30 phút. Biết quãng đường AB dài 189 km. Tính vận tốc của ô tô đó.`,
        ['Khởi hành: 6g30p; Nghỉ: 30p; Đến B: 10g30p', 'Quãng đường AB = 189 km → Vận tốc v = ? km/giờ'],
        'Thời gian thực tế ô tô chạy trên đường (không kể nghỉ) là:',
        '10 giờ 30 phút − 6 giờ 30 phút − 30 phút = 3 giờ 30 phút = 3,5 giờ',
        'Đáp số: 54 km/giờ.',
        { steps: 2, solutionStatement2: 'Vận tốc của ô tô là:', calculation2: '189 : 3,5 = 54 (km/giờ)' },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy Chuyển động (Hai xe đi ngược chiều gặp nhau):', {
        question: 'Hai ô tô xuất phát cùng một lúc từ hai tỉnh A và B cách nhau 210 km và đi ngược chiều nhau. Vận tốc ô tô thứ nhất là 48 km/giờ, vận tốc ô tô thứ hai là 57 km/giờ. Hỏi sau bao lâu hai ô tô gặp nhau?',
        answer: 'Tổng vận tốc hai ô tô: 48 + 57 = 105 (km/giờ). Thời gian để hai ô tô gặp nhau: 210 : 105 = 2 (giờ).',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 11: THỐNG KÊ & XÁC SUẤT (BÀI 63–67) & BÀI 74
  // =========================================================================
  if (
    kind === 'g5v2_data_collect' || kind === 'g5v2_pie_chart' ||
    kind === 'g5v2_event_ratio' || kind === 'g5v2_stats_exp' ||
    kind === 'g5v2_ch11_rev' || kind === 'g5v2_fin_stats'
  ) {
    const total = rng.pick([200, 300, 400])
    const nTurn = 20, nHead = rng.int(8, 13)
    const isProb = kind === 'g5v2_event_ratio'

    if (goal === 'kp') {
      return [
        discover(isProb ? 'Khám phá Tỉ số của số lần lặp lại một sự kiện:' : 'Khám phá cách đọc Biểu đồ hình quạt tròn (%):', {
          title: isProb ? 'Thí nghiệm tung đồng xu / gieo xúc xắc' : 'Cả hình tròn tương ứng với 100%',
          visual: {
            kind: 'pieChart5',
            params: {
              title: 'Mẫu: Môn yêu thích',
              hideIdx: -1,
              slices: [
                { label: 'Bóng đá', pct: 40, color: '#4f46e5' },
                { label: 'Cầu lông', pct: 25, color: '#0ea5e9' },
                { label: 'Bơi lội', pct: 20, color: '#f59e0b' },
                { label: 'Cờ vua', pct: 15, color: '#10b981' },
              ],
            },
          },
          steps: [
            'Trên biểu đồ hình quạt tròn, tổng tỉ số phần trăm của tất cả các phần luôn bằng 100%.',
            'Phần hình quạt càng lớn thì số liệu ứng với đối tượng đó càng lớn.',
            `Tỉ số của số lần lặp lại sự kiện A so với tổng số lần thực hiện: (Số lần xảy ra A) : (Tổng số lần thực hiện).`,
          ],
          formula: 'Phần còn thiếu (%) = 100% − Tổng các phần đã biết  |  Số lượng = Tổng số × % : 100.',
          tryItem: { prompt: `Tung đồng xu ${nTurn} lần được ${nHead} lần mặt ngửa → Tỉ số mặt ngửa:`, ans: `[[${nHead}/${nTurn}]]` },
        }),
        mk('statstable', 'Hoàn thành bảng phân loại số liệu và tính tổng:', {
          headers: ['Môn thể thao', 'Bóng đá', 'Cầu lông', 'Bơi lội', 'Cờ vua'],
          rows: [
            ['Tỉ lệ (%)', '40%', '25%', '20%', '?'],
            [`Số HS (tổng ${total} HS)`, '?', '?', '?', '?'],
          ],
          questions: [
            { q: 'Tỉ lệ % và số học sinh thích môn Cờ vua lần lượt là:', ans: `15% và ${(total * 15) / 100} học sinh` },
          ],
        }),
        tfItems('Nhận diện nhanh về Biểu đồ quạt tròn & Xác suất (Đúng ghi Đ, sai ghi S):', [
          ['Tổng các tỉ số phần trăm trên một biểu đồ hình quạt tròn luôn bằng 100%.', true],
          ['Nếu tung đồng xu 20 lần có 9 lần mặt ngửa thì tỉ số mặt sấp là [[9/20]].', false],
          ['Một nửa hình tròn trên biểu đồ quạt tròn biểu thị đúng 50%.', true],
          ['Một góc vuông (1/4 hình tròn) trên biểu đồ quạt tròn biểu thị 25%.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_piechart', 'Quan sát Biểu đồ hình quạt tròn rồi trả lời các câu hỏi:', {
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
            { q: 'Có bao nhiêu học sinh khối 5 thích môn Bóng đá?', ans: `${total} × 40 : 100 = ${(total * 40) / 100} (học sinh)` },
            { q: 'Số học sinh thích Bơi lội nhiều hơn Cờ vua bao nhiêu bạn?', ans: `${(total * 20) / 100} − ${(total * 15) / 100} = ${(total * 5) / 100} (học sinh)` },
          ],
        }),
        fillEqs('Viết tỉ số và tỉ số phần trăm số lần lặp lại của mỗi sự kiện:', [
          [`Tung đồng xu ${nTurn} lần, có ${nHead} lần mặt ngửa → Tỉ số:`, `[[${nHead}/${nTurn}]]`],
          [`Số lần mặt sấp là ${nTurn - nHead} lần → Tỉ số mặt sấp:`, `[[${nTurn - nHead}/${nTurn}]]`],
          ['Gieo xúc xắc 30 lần, có 6 lần ra mặt 6 chấm → Tỉ số %:', '20%'],
          ['Rút thẻ 25 lần, có 10 lần rút được thẻ đỏ → Tỉ số %:', '40%'],
        ]),
        mk('barchart', 'Quan sát biểu đồ cột kết quả thu thập số sách quyên góp rồi trả lời:', {
          chartTitle: 'Số quyển sách các lớp khối 5 quyên góp',
          unit: 'quyển',
          hideValues: false,
          bars: [
            { label: '5A', value: 35 },
            { label: '5B', value: 45 },
            { label: '5C', value: 30 },
            { label: '5D', value: 50 },
          ],
          questions: [
            { q: 'Trung bình mỗi lớp khối 5 quyên góp được bao nhiêu quyển sách?', ans: '(35 + 45 + 30 + 50) : 4 = 40 (quyển)' },
            { q: 'Số sách lớp 5D chiếm bao nhiêu phần trăm tổng số sách của cả khối 5?', ans: '50 : 160 = 31,25%' },
          ],
        }),
      ]
    }

    // Luyện tập
    return [
      mk('g5_piedecode', 'Giải mã Biểu đồ Hình quạt tròn (400 học sinh khối 5):', {
        chartTitle: 'Phương tiện đi học của 400 HS khối 5',
        hideIdx: 3,
        slices: [
          { label: 'Xe đạp', pct: 45, color: '#4f46e5' },
          { label: 'Đi bộ', pct: 25, color: '#0ea5e9' },
          { label: 'Xe buýt', pct: 20, color: '#f59e0b' },
          { label: 'Xe máy (bố mẹ đưa)', pct: 10, color: '#10b981' },
        ],
        questions: [
          { q: 'Số học sinh đi xe máy chiếm bao nhiêu phần trăm?', ans: '100% − (45% + 25% + 20%) = 10%' },
          { q: 'Có bao nhiêu học sinh đi học bằng xe đạp?', ans: '400 × 45 : 100 = 180 (học sinh)' },
          { q: 'Số học sinh đi bộ nhiều hơn đi xe buýt bao nhiêu bạn?', ans: '100 − 80 = 20 (học sinh)' },
        ],
      }),
      mk('tallyprob', 'Thực nghiệm xác suất: Quan sát vòng quay và bảng kiểm đếm số lần xuất hiện:', {
        showSpinner: true,
        sectors: ['Đỏ', 'Xanh', 'Vàng', 'Đỏ', 'Xanh', 'Đỏ'],
        rows: [
          { label: 'Màu Đỏ', count: 12 },
          { label: 'Màu Xanh', count: 8 },
          { label: 'Màu Vàng', count: 5 },
        ],
      }),
      mk('g5_grade6chal', 'Thử thách Phân tích Số liệu & Xác suất:', {
        question: 'Trong một đợt kiểm tra, tỉ lệ bài đạt điểm Giỏi chiếm 45%, điểm Khá chiếm 35%, còn lại là điểm Đạt. Biết số bài điểm Giỏi nhiều hơn số bài điểm Đạt là 25 bài. Hỏi có tất cả bao nhiêu bài kiểm tra?',
        answer: 'Điểm Đạt chiếm: 100% − (45% + 35%) = 20%. Hiệu phần trăm giữa Giỏi và Đạt: 45% − 20% = 25% (ứng với 25 bài). Vậy tổng số bài kiểm tra là: 25 : 25 × 100 = 100 (bài).',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 12: ÔN TẬP CUỐI NĂM (BÀI 68, 69, 75)
  // =========================================================================
  if (goal === 'kp') {
    return [
      discover('Hệ thống hóa toàn bộ kiến thức trọng tâm Toán 5 – KNTT:', {
        title: 'Bản đồ công thức: Số thập phân · Phần trăm · Hình học · Chuyển động',
        visual: { kind: 'motionPath' },
        steps: [
          'Số học: Số tự nhiên, Phân số, Hỗn số, Số thập phân và 4 phép tính; Tổng – Tỉ, Hiệu – Tỉ, Tỉ số phần trăm.',
          'Hình học: S tam giác, S hình thang, C & S hình tròn; Sxq, Stp và Thể tích V của hình hộp CN & hình lập phương.',
          'Đo lường & Chuyển động: km²–ha–m², m³–dm³ (lít)–cm³, số đo thời gian (hệ 60) và v = s : t, s = v × t, t = s : v.',
        ],
        formula: 'Bước vàng khi giải toán: Đọc kĩ đề → Kiểm tra đơn vị đo → Chọn đúng công thức → Thử lại kết quả!',
        tryItem: { prompt: 'Chuyển đổi nhanh: 1,25 giờ = ? phút; 0,5 m³ = ? lít:', ans: '75 phút; 500 lít' },
      }),
      mk('g5_conv3in1', 'Hệ thống chuyển đổi nhanh (PS thập phân ↔ Hỗn số ↔ Số thập phân ↔ %):', {
        rows: [
          { decFrac: '[[125/100]]', mixed: '[[1 25/100]]', dec: '1,25', pct: '125%', hide: ['mixed', 'pct'] },
          { decFrac: '[[75/100]]', mixed: '—', dec: '0,75', pct: '75%', hide: ['decFrac', 'dec'] },
          { decFrac: '[[250/100]]', mixed: '[[2 50/100]]', dec: '2,5', pct: '250%', hide: ['decFrac', 'pct'] },
        ],
      }),
      tfItems('Tổng rà soát lỗi hay mắc khi thi cuối năm (Đúng ghi Đ, sai ghi S):', [
        ['1 giờ 30 phút = 1,5 giờ và 2 m³ 40 dm³ = 2,04 m³.', true],
        ['Muốn tính diện tích hình tròn có đường kính 10 cm, ta tính 10 × 10 × 3,14.', false],
        ['Diện tích toàn phần hình lập phương cạnh 4 cm là 96 cm².', true],
        ['45% của 200 bằng 90.', true],
      ]),
    ]
  }

  if (goal === 'hd') {
    return [
      mk('g5_decvertical', 'Đặt tính rồi tính (Ôn tập kĩ năng tính số thập phân cuối năm):', {
        mode: 'dec',
        items: [
          { a: '34,75', b: '18,6', op: '+' },
          { a: '62,4', b: '27,85', op: '−' },
          { a: '4,25', b: '3,6', op: '×' },
          { a: '37,8', b: '1,5', op: ':' },
        ],
      }),
      mk('g5_ratioword', 'Giải bài toán Tổng – Tỉ:', {
        mode: 'sum', p1: 2, p2: 3, totalVal: 175, label1: 'Chiều rộng', label2: 'Chiều dài', unit: 'm',
        text: 'Nửa chu vi một khu vườn hình chữ nhật là 175 m. Chiều rộng bằng [[2/3]] chiều dài. Tính chiều rộng và chiều dài khu vườn.',
        lines: 5,
      }),
      mk('g5_motion', 'Giải bài toán Chuyển động đều:', {
        find: 't', s: 135, v: 45, t: 3, sUnit: 'km', tUnit: 'giờ', vUnit: 'km/giờ', from: 'A', to: 'B',
        text: 'Một ô tô đi quãng đường AB dài 135 km với vận tốc 45 km/giờ. Hỏi ô tô đi hết quãng đường AB trong bao nhiêu giờ?',
        lines: 4,
      }),
    ]
  }

  // Luyện tập cuối năm
  return [
    mk('expr', 'Tính giá trị biểu thức tổng hợp cuối năm:', {
      items: [
        { label: 'a)', expr: '(45,8 + 14,2) × 2,5 − 25,5' },
        { label: 'b)', expr: '124,8 : 2,4 + 16,5 × 4' },
      ],
    }),
    mk('g5_shiftmach', 'Cỗ máy Tính nhanh Số thập phân (dời dấu phẩy 4 chặng):', {
      start: '18,25',
      hops: [
        { label: '× 10', factor: 10 },
        { label: ': 100', factor: 0.01 },
        { label: ': 0,01', factor: 100 },
        { label: '× 0,1', factor: 0.1 },
      ],
    }),
    wordSimple(
      'Bài toán Vận dụng Tổng hợp Cuối năm (3 bước tính):',
      'Một bể nước dạng hình hộp chữ nhật (không có nắp) dài 2,5 m, rộng 1,6 m, cao 1,5 m. Hiện nay mực nước trong bể chiếm 80% thể tích bể. Tính diện tích gạch lát bên trong bể và số lít nước hiện có trong bể.',
      ['Dài 2,5 m; Rộng 1,6 m; Cao 1,5 m; Nước chiếm 80% V'],
      'Diện tích gạch lát bên trong bể (Sxq + 1 đáy) là:',
      '(2,5 + 1,6) × 2 × 1,5 + 2,5 × 1,6 = 12,3 + 4 = 16,3 (m²)',
      'Đáp số: 16,3 m²; 4 800 lít nước.',
      {
        steps: 3,
        solutionStatement2: 'Thể tích toàn phần của bể nước là:',
        calculation2: '2,5 × 1,6 × 1,5 = 6 (m³) = 6 000 (lít)',
        solutionStatement3: 'Số lít nước hiện đang có trong bể là:',
        calculation3: '6 000 × 80 : 100 = 4 800 (lít)',
      },
    ),
    mk('g5_grade6chal', 'Góc Thử thách "Tư duy Chuyển cấp" (Vào Lớp 6):', {
      question: 'Một người đi xe máy từ A lúc 7 giờ 15 phút với vận tốc 42 km/giờ đến B cách A 105 km. Hỏi người đó đến B lúc mấy giờ? Nếu muốn đến B lúc 9 giờ 15 phút thì người đó phải đi với vận tốc bao nhiêu km/giờ?',
      answer: 'Thời gian đi: 105 : 42 = 2,5 giờ = 2 giờ 30 phút → Đến B lúc 7 giờ 15 phút + 2 giờ 30 phút = 9 giờ 45 phút. Muốn đến lúc 9 giờ 15 phút (đi trong 2 giờ) thì cần vận tốc: 105 : 2 = 52,5 (km/giờ).',
    }),
  ]
}
