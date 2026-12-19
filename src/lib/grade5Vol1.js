// Kho sinh bài tập động phân hóa 3 mục tiêu (Khám phá | Hoạt động | Luyện tập)
// chuẩn SGK Toán 5 – Kết nối tri thức với cuộc sống (Tập 1: Chủ đề 1–6, Bài 1–35).
import { uid } from './id'
import { fmtDecVN, fmtVN, readDecimalVi, readNumberVi, simplifyFraction } from './math'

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
  // pairs: [[leftLabel, rightLabel], ...] — xáo trộn cột phải cố định đẹp và giữ fixedMap chuẩn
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

const rnd = (val, digits = 4) => Math.round(val * Math.pow(10, digits)) / Math.pow(10, digits)

function makeDec(rng, intMin, intMax, fracDigits = 2) {
  const ip = rng.int(intMin, intMax)
  const scale = Math.pow(10, fracDigits)
  let fp = rng.int(1, scale - 1)
  if (fp % 10 === 0) fp = Math.min(scale - 1, fp + 1)
  return Math.round((ip + fp / scale) * scale) / scale
}

export function generateGrade5Vol1(kind, goal, rng) {
  // =========================================================================
  // CHỦ ĐỀ 1: ÔN TẬP VÀ BỔ SUNG (BÀI 1–9)
  // =========================================================================

  // BÀI 1: Ôn tập số tự nhiên
  if (kind === 'g5_nat_rev') {
    const n1 = rng.int(12, 85) * 100000 + rng.int(1, 9) * 1000 + rng.int(10, 99)
    const n2 = rng.int(2, 9) * 1000000 + rng.int(1, 8) * 100000 + rng.int(1, 9) * 100 + rng.int(1, 9)
    const n3 = rng.int(10, 45) * 1000000 + rng.int(1, 9) * 10000 + rng.int(100, 999)
    const d5 = rng.int(2, 8)

    if (goal === 'kp') {
      const sample = 25480120
      return [
        discover('Khám phá cấu tạo số tự nhiên nhiều chữ số (lớp triệu – lớp nghìn – lớp đơn vị):', {
          title: `Phân tích số ${fmtVN(sample)}`,
          steps: [
            `Tách từng lớp từ phải sang trái (mỗi lớp gồm 3 hàng): lớp đơn vị (120), lớp nghìn (480), lớp triệu (25).`,
            `Đọc theo từng lớp: "Hai mươi lăm triệu bốn trăm tám mươi nghìn một trăm hai mươi".`,
            `Giá trị của chữ số 5 ở hàng triệu là 5 000 000; chữ số 4 ở hàng trăm nghìn là 400 000.`,
          ],
          formula: 'Mỗi lớp có 3 hàng: Hàng trăm – Hàng chục – Hàng đơn vị. Số 0 là số tự nhiên bé nhất.',
          tryItem: { prompt: `Giá trị chữ số ${d5} trong số ${d5} 340 000 là:`, ans: fmtVN(d5 * 1000000) },
        }),
        mk('placeclass', 'Điền số, tách các lớp và viết cách đọc số tự nhiên vào bảng:', {
          rows: [
            { num: String(n1), hide: 'read', read: readNumberVi(n1) },
            { num: String(n2), hide: 'num', read: readNumberVi(n2) },
            { num: String(n3), hide: 'digits', read: readNumberVi(n3) },
          ],
        }),
        tfItems('Đúng ghi Đ, sai ghi S cho các nhận xét về số tự nhiên:', [
          ['Không có số tự nhiên lớn nhất.', true],
          ['Hai số tự nhiên liên tiếp hơn kém nhau 10 đơn vị.', false],
          [`Số ${fmtVN(n2)} có chữ số hàng triệu là ${Math.floor(n2 / 1000000)}.`, true],
          ['Làm tròn số 468 200 đến hàng trăm nghìn được 500 000.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      const a = rng.int(1, 8) * 100000 + rng.int(1, 9) * 1000 + rng.int(1, 9) * 100 + rng.int(10, 99)
      const tr = Math.floor((a % 1000) / 100) * 100
      const r1 = rng.int(12, 88) * 10000 + rng.int(1200, 8800)
      return [
        fillEqs('Viết số thích hợp vào ô trống (cấu tạo số và dãy số tự nhiên):', [
          [`${fmtVN(a)} = ${fmtVN(a - tr)} +`, fmtVN(tr)],
          [`Số tự nhiên liền sau của ${fmtVN(n2)} là:`, fmtVN(n2 + 1)],
          [`Số tự nhiên liền trước của ${fmtVN(n1)} là:`, fmtVN(n1 - 1)],
          [`Số chẵn liền sau của ${fmtVN(n2 * 2)} là:`, fmtVN(n2 * 2 + 2)],
        ]),
        mk('roundmachine', 'Thực hành làm tròn số tự nhiên qua Cỗ máy làm tròn:', {
          items: [
            { input: r1, unit: 1000, label: 'Làm tròn đến hàng nghìn' },
            { input: n1, unit: 100000, label: 'Làm tròn đến hàng trăm nghìn' },
          ],
        }),
        wordSimple(
          'Giải bài toán thực tế:',
          `Năm nay một thư viện huyện có ${fmtVN(r1)} quyển sách. Hỏi nếu làm tròn đến hàng nghìn thì thư viện có khoảng bao nhiêu quyển sách và còn thiếu bao nhiêu quyển nữa để đạt mốc 1 000 000 quyển?`,
          [`Hiện có: ${fmtVN(r1)} quyển`, 'Mốc mục tiêu: 1 000 000 quyển'],
          'Làm tròn số sách đến hàng nghìn được:',
          `${fmtVN(Math.round(r1 / 1000) * 1000)} (quyển)`,
          `Đáp số: khoảng ${fmtVN(Math.round(r1 / 1000) * 1000)} quyển; còn thiếu ${fmtVN(1000000 - r1)} quyển.`,
          { steps: 2, solutionStatement2: 'Số quyển sách còn thiếu để đạt 1 000 000 quyển là:', calculation2: `1 000 000 − ${fmtVN(r1)} = ${fmtVN(1000000 - r1)} (quyển)` },
        ),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh các số tự nhiên và biểu thức sau (điền >, <, =):', [
        [fmtVN(n1), fmtVN(n2), n1 > n2 ? '>' : n1 < n2 ? '<' : '='],
        ['1 000 000', '999 999', '>'],
        [`${fmtVN(n3)} − 10 000`, fmtVN(n3 - 10000), '='],
        ['450 000 + 60 000', '500 000', '>'],
      ]),
      matchPairs('Nối mỗi mô tả với số tự nhiên tương ứng:', [
        ['Số bé nhất có 6 chữ số khác nhau', '102 345'],
        ['Số lớn nhất có 6 chữ số khác nhau', '987 654'],
        ['Số tròn trăm nghìn lớn hơn 400 000 và bé hơn 600 000', '500 000'],
        ['Số gồm 3 triệu, 5 chục nghìn và 8 đơn vị', '3 050 008'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy: Lập số tự nhiên từ các thẻ chữ số:', {
        question: 'Từ sáu thẻ chữ số 0; 2; 4; 5; 7; 9, hãy lập số chẵn lớn nhất có 6 chữ số khác nhau và số lẻ bé nhất có 6 chữ số khác nhau. Tính hiệu của hai số vừa lập.',
        answer: 'Số chẵn lớn nhất: 975 420. Số lẻ bé nhất: 204 579. Hiệu hai số là: 975 420 − 204 579 = 770 841.',
      }),
    ]
  }

  // BÀI 2: Ôn tập các phép tính với số tự nhiên
  if (kind === 'g5_nat_ops') {
    const a1 = rng.int(12000, 48000), b1 = rng.int(8000, 35000)
    const a2 = rng.int(50000, 95000), b2 = rng.int(12000, 42000)
    const m1 = rng.int(125, 380), m2 = rng.int(14, 36)
    const q = rng.int(105, 220), d = rng.int(15, 35)
    const k = rng.int(12, 42)

    if (goal === 'kp') {
      return [
        discover('Khám phá mối quan hệ và tính chất của các phép tính với số tự nhiên:', {
          title: 'Quy tắc tính nhanh & thử lại phép tính',
          visual: {
            kind: 'verticalExample',
            lines: ['  245', '×  32', '─────', '  490', ' 735 ', '─────', ' 7840'],
            note: 'Tích riêng thứ hai lùi sang trái 1 cột',
          },
          steps: [
            'Tính chất giao hoán & kết hợp: a + b = b + a; a × b = b × a; (a × b) × c = a × (b × c).',
            'Tính chất phân phối của phép nhân với phép cộng: a × (b + c) = a × b + a × c.',
            'Nhân/chia nhẩm với 10, 100, 1 000: thêm hoặc bỏ tương ứng 1, 2, 3 chữ số 0 tận cùng.',
          ],
          formula: 'Số bị chia = Thương × Số chia + Số dư (với Số dư < Số chia).',
          tryItem: { prompt: `Áp dụng: 25 × ${k} × 4 =`, ans: fmtVN(100 * k) },
        }),
        fillEqs('Điền số thích hợp vào ô trống để hoàn thành quy tắc và tính nhẩm:', [
          [`${k} × 100`, fmtVN(k * 100)],
          [`${fmtVN(k * 1000)} : 100`, fmtVN(k * 10)],
          [`48 × (35 + 65) = 48 ×`, '100'],
          [`Nếu a : 25 = 12 (dư 4) thì a =`, '304'],
        ]),
        tfItems('Nhận diện nhanh tính chất phép tính (Đúng ghi Đ, sai ghi S):', [
          ['25 × 17 × 4 = (25 × 4) × 17 = 1 700.', true],
          ['420 : (6 × 7) = 420 : 6 × 7.', false],
          ['36 × 48 + 36 × 52 = 36 × (48 + 52) = 3 600.', true],
          ['Trong phép chia cho 18, số dư lớn nhất có thể là 17.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('vertical', 'Đặt tính rồi tính (cộng, trừ, nhân số tự nhiên):', {
          items: [
            { a: String(a1), b: String(b1), op: '+' },
            { a: String(a2), b: String(b2), op: '−' },
            { a: String(m1), b: String(m2), op: '×' },
          ],
        }),
        mk('longdiv', 'Đặt tính rồi tính (chia cho số có hai chữ số):', {
          items: [
            { dividend: String(q * d), divisor: String(d) },
            { dividend: String((q + 15) * 24), divisor: '24' },
          ],
        }),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một xưởng may trong ${m2} ngày đầu may được ${fmtVN(m1 * m2)} bộ quần áo đồng phục. Hỏi trung bình mỗi ngày xưởng đó may được bao nhiêu bộ quần áo và trong 40 ngày may được bao nhiêu bộ?`,
          [`${m2} ngày: ${fmtVN(m1 * m2)} bộ`, '1 ngày: ? bộ · 40 ngày: ? bộ'],
          'Trung bình mỗi ngày xưởng may được số bộ quần áo là:',
          `${fmtVN(m1 * m2)} : ${m2} = ${m1} (bộ)`,
          `Đáp số: ${m1} bộ/ngày; ${fmtVN(m1 * 40)} bộ trong 40 ngày.`,
          { steps: 2, solutionStatement2: 'Trong 40 ngày xưởng may được số bộ quần áo là:', calculation2: `${m1} × 40 = ${fmtVN(m1 * 40)} (bộ)` },
        ),
      ]
    }

    // Luyện tập
    return [
      mk('convenient', 'Tính bằng cách thuận tiện nhất:', {
        items: [
          { label: 'a)', expr: `25 × ${k} × 4`, step1: `(25 × 4) × ${k}`, step2: `100 × ${k}`, step3: fmtVN(100 * k) },
          { label: 'b)', expr: `${k * 10} × 37 + ${k * 10} × 63`, step1: `${k * 10} × (37 + 63)`, step2: `${k * 10} × 100`, step3: fmtVN(k * 1000) },
        ],
      }),
      mk('expr', 'Tính giá trị biểu thức:', {
        items: [
          { label: 'a)', expr: `${a1} + ${m1} × 12` },
          { label: 'b)', expr: `(${fmtVN(q * d)} − ${fmtVN(10 * d)}) : ${d}` },
        ],
      }),
      mk('g4_invoice', 'Vận dụng thực tế: Hoàn thành Hóa đơn mua thiết bị học tập:', {
        paid: 1000000,
        items: [
          { name: 'Bộ thước và compa', qty: 3, price: 45000 },
          { name: 'Balo chống gù lớp 5', qty: 1, price: 420000 },
          { name: 'Bộ sách Toán 5 KNTT', qty: 2, price: 115000 },
        ],
      }),
      mk('g4_crossword', 'Trò chơi Giải ô chữ: Tính nhanh để ghép tên nhà toán học Việt Nam:', {
        items: [
          { letter: 'L', expr: '25 × 4', ans: '100' },
          { letter: 'Ư', expr: '480 : 6', ans: '80' },
          { letter: 'Ơ', expr: '125 × 8', ans: '1000' },
          { letter: 'N', expr: '360 : 9', ans: '40' },
          { letter: 'G', expr: '150 × 2', ans: '300' },
          { letter: 'T', expr: '720 : 8', ans: '90' },
          { letter: 'H', expr: '45 × 10', ans: '450' },
          { letter: 'Ế', expr: '560 : 7', ans: '80' },
          { letter: 'V', expr: '200 × 3', ans: '600' },
        ],
      }),
    ]
  }

  // BÀI 3: Ôn tập phân số
  if (kind === 'g5_frac_rev') {
    const k1 = rng.int(2, 6), k2 = rng.int(3, 7), k3 = rng.int(2, 5)
    if (goal === 'kp') {
      return [
        discover('Khám phá tính chất cơ bản của phân số & cách rút gọn, quy đồng:', {
          title: 'Hai phân số bằng nhau trên băng giấy',
          visual: { kind: 'fracModel4', params: { shape: 'strip', den: 6, num: 4 } },
          steps: [
            'Băng giấy chia làm 6 phần bằng nhau, tô màu 4 phần → ta có phân số [[4/6]].',
            'Chia cả tử số và mẫu số cho 2: [[4/6]] = [[2/3]] (phân số tối giản).',
            'Nếu nhân hoặc chia cả tử số và mẫu số của một phân số cho cùng một số tự nhiên khác 0 thì được phân số bằng phân số đã cho.',
          ],
          formula: 'Rút gọn: chia cả tử và mẫu cho ước chung lớn nhất. Quy đồng: tìm mẫu số chung rồi nhân tử và mẫu tương ứng.',
          tryItem: { prompt: `Rút gọn phân số [[${3 * k1}/${4 * k1}]] về tối giản được:`, ans: '[[3/4]]' },
        }),
        mk('vizrow', 'Quan sát hình vẽ rồi viết phân số chỉ phần đã tô màu (rút gọn nếu có thể):', {
          cols: 3,
          items: [
            { vizType: 'fracModel4', params: { shape: 'strip', den: 5, num: 3 }, caption: 'Hình A', answerText: '3/5' },
            { vizType: 'fracModel4', params: { shape: 'circle', den: 8, num: 5 }, caption: 'Hình B', answerText: '5/8' },
            { vizType: 'fracModel4', params: { shape: 'strip', den: 6, num: 4 }, caption: 'Hình C', answerText: '4/6 = 2/3' },
          ],
        }),
        tfItems('Nhận diện nhanh về phân số (Đúng ghi Đ, sai ghi S):', [
          ['Phân số [[5/7]] là phân số tối giản.', true],
          ['Phân số [[9/12]] rút gọn về tối giản là [[2/3]].', false],
          ['Phân số có tử số lớn hơn mẫu số thì lớn hơn 1.', true],
          ['Mọi số tự nhiên đều viết được thành phân số có mẫu số là 1.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('fracops', 'Rút gọn các phân số sau về phân số tối giản:', {
          mode: 'reduce',
          items: [
            { label: 'a)', n: 3 * k1, d: 4 * k1, factor: k1 },
            { label: 'b)', n: 2 * k2, d: 5 * k2, factor: k2 },
            { label: 'c)', n: 5 * k3, d: 6 * k3, factor: k3 },
            { label: 'd)', n: 4 * k1, d: 7 * k1, factor: k1 },
          ],
        }),
        fillEqs('Quy đồng mẫu số và tìm tử số/mẫu số còn thiếu:', [
          [`[[3/4]] = ?/12 (điền tử số):`, '9'],
          [`[[5/6]] = 15/? (điền mẫu số):`, '18'],
          [`[[${2 * k1}/${5 * k1}]] = [[2/?]] (điền mẫu số):`, '5'],
          [`Viết thương 7 : 9 dưới dạng phân số:`, '[[7/9]]'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một tủ sách có 48 quyển gồm sách Toán và sách Khoa học. Biết số sách Toán là 18 quyển. Viết phân số tối giản chỉ phần sách Toán và phần sách Khoa học trong tủ sách.`,
          ['Tổng số sách: 48 quyển', 'Sách Toán: 18 quyển; Sách Khoa học: ? quyển'],
          'Phân số tối giản chỉ số sách Toán là:',
          '18/48 = 3/8 (tổng số sách)',
          'Đáp số: Sách Toán: 3/8; Sách Khoa học: 5/8.',
          { steps: 2, solutionStatement2: 'Phân số tối giản chỉ số sách Khoa học là:', calculation2: '(48 − 18)/48 = 30/48 = 5/8 (tổng số sách)' },
        ),
      ]
    }

    // Luyện tập
    return [
      mk('g4_balance', 'So sánh các cặp phân số sau (điền >, <, =):', {
        items: [
          { kind: 'frac', n1: 3, d1: 4, n2: 7, d2: 12 },
          { kind: 'frac', n1: 5, d1: 6, n2: 7, d2: 8 },
          { kind: 'frac', n1: 4, d1: 5, n2: 12, d2: 15 },
          { kind: 'frac', n1: 8, d1: 7, n2: 8, d2: 9 },
        ],
      }),
      mk('g4_fracwheel', 'Bánh xe Phân số bằng nhau: Điền tử số hoặc mẫu số còn thiếu:', {
        baseN: 3, baseD: 4,
        spokes: [
          { k: 2, hide: 'n' }, { k: 3, hide: 'd' }, { k: 4, hide: 'n' },
          { k: 5, hide: 'd' }, { k: 6, hide: 'n' }, { k: 8, hide: 'd' },
        ],
      }),
      mk('g4_maze4', 'Trò chơi Mê cung Phân số tối giản: Tô màu đường đi chỉ qua các phân số tối giản:', {
        cols: 4,
        cells: [
          { n: 2, d: 3, ok: true }, { n: 4, d: 6, ok: false }, { n: 6, d: 9, ok: false }, { n: 8, d: 10, ok: false },
          { n: 3, d: 5, ok: true }, { n: 5, d: 7, ok: true }, { n: 9, d: 12, ok: false }, { n: 10, d: 15, ok: false },
          { n: 6, d: 8, ok: false }, { n: 4, d: 9, ok: true }, { n: 7, d: 8, ok: true }, { n: 5, d: 9, ok: true },
        ],
      }),
    ]
  }

  // BÀI 4: Phân số thập phân
  if (kind === 'g5_dec_frac') {
    const a = rng.pick([1, 2, 3, 4]), b = rng.pick([3, 7, 9, 11]), c = rng.pick([3, 5, 7, 9])
    if (goal === 'kp') {
      return [
        discover('Khám phá khái niệm Phân số thập phân qua mô hình ô vuông:', {
          title: 'Mô hình 100 ô vuông – Phân số thập phân',
          visual: { kind: 'grid100', shaded: 35, caption: 'Đã tô 35 trên 100 ô vuông → [[35/100]]' },
          steps: [
            'Các phân số [[3/10]]; [[35/100]]; [[127/1000]] có mẫu số lần lượt là 10; 100; 1 000.',
            'Những phân số có mẫu số là 10; 100; 1 000; ... gọi là phân số thập phân.',
            'Một số phân số có thể viết thành phân số thập phân bằng cách nhân (hoặc chia) cả tử và mẫu: [[3/5]] = [[6/10]]; [[7/25]] = [[28/100]].',
          ],
          formula: 'Phân số thập phân có mẫu số là 10; 100; 1 000; 10 000; ...',
          tryItem: { prompt: `Viết [[${a}/5]] thành phân số thập phân mẫu 10:`, ans: `[[${a * 2}/10]]` },
        }),
        mk('g5_mixedray', 'Điền phân số thập phân thích hợp vào dấu ? trên tia số:', {
          start: 0, mode: 'decfrac', blanks: [2, 5, 8], items: [],
        }),
        tfItems('Nhận diện nhanh phân số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['Phân số thập phân có mẫu số là 10; 100; 1 000; ...', true],
          ['Phân số [[17/20]] là phân số thập phân.', false],
          ['Phân số [[351/1000]] là phân số thập phân.', true],
          ['Phân số [[3/4]] viết thành phân số thập phân là [[75/100]].', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        fillEqs('Viết các phân số sau thành phân số thập phân (nhân cả tử và mẫu):', [
          [`[[${a}/5]] =`, `[[${a * 2}/10]]`],
          [`[[${b}/25]] =`, `[[${b * 4}/100]]`],
          [`[[${c}/20]] =`, `[[${c * 5}/100]]`],
          [`[[${a}/125]] =`, `[[${a * 8}/1000]]`],
        ]),
        fillEqs('Rút gọn để viết thành phân số thập phân:', [
          ['[[18/30]] =', '[[6/10]]'],
          ['[[24/200]] =', '[[12/100]]'],
          ['[[45/500]] =', '[[9/100]]'],
          ['[[64/800]] =', '[[8/100]]'],
        ]),
        wordSimple(
          'Giải bài toán ứng dụng phân số thập phân:',
          `Một mảnh vườn có diện tích 100 m². Người ta trồng hoa trên [[35/100]] diện tích mảnh vườn và trồng rau trên [[2/5]] diện tích mảnh vườn. Hỏi diện tích trồng hoa và trồng rau là bao nhiêu mét vuông?`,
          ['Diện tích vườn: 100 m²', 'Trồng hoa: [[35/100]]; Trồng rau: [[2/5]] = [[40/100]]'],
          'Tổng phân số thập phân chỉ phần đất trồng hoa và rau là:',
          '35/100 + 40/100 = 75/100 (diện tích vườn)',
          'Đáp số: 75 m².',
          { steps: 2, solutionStatement2: 'Diện tích trồng hoa và rau là:', calculation2: '100 × 75 : 100 = 75 (m²)' },
        ),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh phân số với phân số thập phân (điền >, <, =):', [
        [`[[${a}/5]]`, `[[${a * 2}/10]]`, '='],
        ['[[3/4]]', '[[70/100]]', '>'],
        ['[[9/25]]', '[[4/10]]', '<'],
        ['[[13/20]]', '[[65/100]]', '='],
      ]),
      matchPairs('Nối mỗi phân số với phân số thập phân bằng nó:', [
        ['[[3/5]]', '[[6/10]]'],
        ['[[7/25]]', '[[28/100]]'],
        ['[[9/20]]', '[[45/100]]'],
        ['[[3/8]]', '[[375/1000]]'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy: Tìm phân số thập phân ở giữa:', {
        question: 'Hãy viết 3 phân số thập phân khác nhau đều lớn hơn [[1/5]] và bé hơn [[3/10]]. Giải thích cách tìm của em.',
        answer: 'Đổi [[1/5]] = [[20/100]] và [[3/10]] = [[30/100]]. Ba phân số thập phân ở giữa có thể chọn là: [[21/100]]; [[25/100]]; [[29/100]] (hoặc bất kì phân số [[k/100]] với 20 < k < 30).',
      }),
    ]
  }

  // BÀI 5 & BÀI 6: Ôn tập các phép tính với phân số & Cộng trừ hai phân số khác mẫu
  if (kind === 'g5_frac_ops_rev' || kind === 'g5_frac_addsub_diff') {
    const isDiff = kind === 'g5_frac_addsub_diff'
    const totalBooks = rng.pick([60, 72, 84, 96])
    const partB = (totalBooks * 3) / 4

    if (goal === 'kp') {
      return [
        discover(isDiff ? 'Khám phá quy tắc Cộng, trừ hai phân số khác mẫu số:' : 'Khám phá tổng hợp 4 phép tính với phân số:', {
          title: isDiff ? 'Ví dụ mẫu: [[1/3]] + [[2/5]]' : 'Mẫu nhân và chia phân số',
          visual: { kind: 'fracModel4', params: { shape: 'strip', den: 6, num: 5 } },
          steps: isDiff
            ? [
                'Bước 1 – Quy đồng mẫu số chung (MSC = 3 × 5 = 15): [[1/3]] = [[5/15]]; [[2/5]] = [[6/15]].',
                'Bước 2 – Cộng hai phân số cùng mẫu: [[5/15]] + [[6/15]] = [[11/15]].',
                'Bước 3 – Rút gọn kết quả về phân số tối giản (nếu rút gọn được).',
              ]
            : [
                'Cộng/trừ hai phân số: quy đồng về cùng mẫu rồi cộng/trừ tử số, giữ nguyên mẫu số.',
                'Nhân hai phân số: lấy tử số nhân tử số, mẫu số nhân mẫu số.',
                'Chia hai phân số: lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược.',
              ],
          formula: isDiff ? 'Muốn cộng (trừ) hai phân số khác mẫu: Quy đồng mẫu số → Cộng (trừ) hai phân số cùng mẫu.' : '[[a/b]] : [[c/d]] = [[a/b]] × [[d/c]] (c ≠ 0).',
          tryItem: { prompt: isDiff ? 'Tính nhanh: [[1/2]] + [[1/3]] =' : 'Tính nhanh: [[3/4]] : [[1/2]] =', ans: isDiff ? '[[5/6]]' : '[[3/2]]' },
        }),
        fillEqs('Điền tử số hoặc phân số còn thiếu theo mẫu quy đồng:', [
          ['[[1/3]] + [[1/4]] = [[4/12]] + [[3/12]] =', '[[7/12]]'],
          ['[[5/6]] − [[1/4]] = [[10/12]] − [[3/12]] =', '[[7/12]]'],
          ['[[2/5]] × [[3/4]] =', '[[3/10]]'],
          ['[[4/7]] : [[2/7]] =', '2'],
        ]),
        mcqItem(
          'Khoanh tròn vào chữ đặt trước đáp án đúng:',
          isDiff ? 'Kết quả rút gọn của phép tính [[3/4]] + [[1/6]] là:' : 'Kết quả rút gọn của phép tính [[5/6]] : [[5/12]] là:',
          isDiff ? ['[[4/10]]', '[[11/12]]', '[[7/12]]', '[[5/6]]'] : ['[[1/2]]', '2', '[[25/72]]', '3'],
          1,
          'star',
        ),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('fracops', isDiff ? 'Quy đồng mẫu số rồi tính (cộng, trừ hai phân số khác mẫu):' : 'Tính rồi rút gọn kết quả về phân số tối giản:', {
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
        }),
        fillEqs('Tính với số tự nhiên và phân số (rút gọn tối giản):', [
          ['2 + [[3/5]] =', '[[13/5]]'],
          ['3 − [[5/4]] =', '[[7/4]]'],
          ['[[2/9]] × 3 =', '[[2/3]]'],
          ['[[8/5]] : 4 =', '[[2/5]]'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Hưởng ứng phong trào quyên góp sách, lớp 5A quyên góp được ${totalBooks} quyển sách. Lớp 5B quyên góp được số sách bằng [[3/4]] số sách của lớp 5A. Hỏi cả hai lớp quyên góp được bao nhiêu quyển sách?`,
          [`Lớp 5A: ${totalBooks} quyển`, 'Lớp 5B: bằng [[3/4]] lớp 5A', 'Cả hai lớp: ? quyển'],
          'Số quyển sách lớp 5B quyên góp là:',
          `${totalBooks} × 3 : 4 = ${partB} (quyển)`,
          `Đáp số: ${totalBooks + partB} quyển sách.`,
          { steps: 2, solutionStatement2: 'Cả hai lớp quyên góp được số quyển sách là:', calculation2: `${totalBooks} + ${partB} = ${totalBooks + partB} (quyển)` },
        ),
      ]
    }

    // Luyện tập
    return [
      mk('convenient', 'Tính giá trị biểu thức phân số bằng cách thuận tiện:', {
        items: [
          { label: 'a)', expr: '[[3/7]] + [[5/9]] + [[4/7]] + [[4/9]]', step1: '([[3/7]] + [[4/7]]) + ([[5/9]] + [[4/9]])', step2: '1 + 1', step3: '2' },
          { label: 'b)', expr: '[[5/8]] × [[3/7]] + [[5/8]] × [[4/7]]', step1: '[[5/8]] × ([[3/7]] + [[4/7]])', step2: '[[5/8]] × 1', step3: '[[5/8]]' },
        ],
      }),
      fillEqs('Tìm phân số chưa biết (tư duy ngược):', [
        ['? + [[2/5]] = [[9/10]] → Số cần tìm là:', '[[1/2]]'],
        ['[[5/6]] − ? = [[1/4]] → Số cần tìm là:', '[[7/12]]'],
        ['? × [[3/4]] = [[9/8]] → Số cần tìm là:', '[[3/2]]'],
        ['[[4/5]] : ? = [[2/3]] → Số cần tìm là:', '[[6/5]]'],
      ]),
      wordSimple(
        'Bài toán vận dụng tổng hợp (3 bước tính):',
        `Một vòi nước chảy vào bể không có nước. Giờ thứ nhất vòi chảy được [[1/3]] bể, giờ thứ hai vòi chảy được [[2/5]] bể. Hỏi sau 2 giờ còn lại mấy phần bể chưa có nước? Nếu bể chứa đầy được ${totalBooks * 5} lít thì phần chưa có nước là bao nhiêu lít?`,
        ['Giờ 1: [[1/3]] bể; Giờ 2: [[2/5]] bể', `Dung tích bể: ${totalBooks * 5} lít`],
        'Sau 2 giờ vòi chảy được số phần bể là:',
        '1/3 + 2/5 = 11/15 (bể)',
        `Đáp số: 4/15 bể; ${((totalBooks * 5) * 4) / 15} lít nước.`,
        {
          steps: 3,
          solutionStatement2: 'Phần bể chưa có nước là:',
          calculation2: '1 − 11/15 = 4/15 (bể)',
          solutionStatement3: 'Số lít nước cần chảy thêm để đầy bể là:',
          calculation3: `${totalBooks * 5} × 4 : 15 = ${((totalBooks * 5) * 4) / 15} (lít)`,
        },
      ),
    ]
  }

  // BÀI 7: Hỗn số
  if (kind === 'g5_mixed_num') {
    const start = rng.int(2, 7)
    const w1 = rng.int(2, 6), n1 = rng.int(1, 9)
    const w2 = rng.int(1, 5), n2 = rng.int(1, 4)
    const w3 = rng.int(2, 6), n3 = rng.int(11, 89)

    if (goal === 'kp') {
      return [
        discover('Khám phá cấu tạo Hỗn số và cách chuyển hỗn số thành phân số:', {
          title: `Hỗn số [[${w2} ${n2}/5]] gồm phần nguyên và phần phân số`,
          visual: { kind: 'mixedRay5', params: { start, mode: 'mixed', blanks: [3, 7] } },
          steps: [
            `Hỗn số [[${w2} ${n2}/5]] có phần nguyên là ${w2} và phần phân số là [[${n2}/5]] (luôn bé hơn 1).`,
            `Đọc là: "${readNumberVi(w2)} và ${readNumberVi(n2).toLowerCase()} phần năm".`,
            `Chuyển hỗn số thành phân số: [[${w2} ${n2}/5]] = ${w2} + [[${n2}/5]] = [[${w2 * 5 + n2}/5]].`,
          ],
          formula: 'Phần phân số của hỗn số bao giờ cũng bé hơn 1. Muốn đổi sang phân số: Tử = (Phần nguyên × Mẫu) + Tử cũ.',
          tryItem: { prompt: `Đổi hỗn số [[${w1} 3/10]] thành phân số thập phân:`, ans: `[[${w1 * 10 + 3}/10]]` },
        }),
        mk('g5_mixedray', 'Điền hỗn số thích hợp vào dấu ? trên tia số và tách phần nguyên, phần phân số:', {
          start, mode: 'mixed', blanks: [2, 5, 8], items: [],
        }),
        tfItems('Nhận diện nhanh về hỗn số (Đúng ghi Đ, sai ghi S):', [
          ['Phần phân số của hỗn số luôn bé hơn 1.', true],
          ['Hỗn số [[3 4/5]] có phần nguyên là 3 và phần phân số là [[4/5]].', true],
          ['Hỗn số [[2 7/5]] được viết đúng quy chuẩn SGK.', false],
          ['Hỗn số [[4 3/10]] bằng phân số [[43/10]].', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_mixedray', 'Chuyển các hỗn số sau thành phân số:', {
          start: start + 1, mode: 'mixed', blanks: [4, 7],
          items: [
            { label: 'a)', w: w1, n: n1, d: 10, ans: `[[${w1 * 10 + n1}/10]]` },
            { label: 'b)', w: w2, n: n2, d: 5, ans: `[[${w2 * 5 + n2}/5]]` },
            { label: 'c)', w: w3, n: n3, d: 100, ans: `[[${w3 * 100 + n3}/100]]` },
            { label: 'd)', w: w1 + 1, n: 3, d: 4, ans: `[[${(w1 + 1) * 4 + 3}/4]]` },
          ],
        }),
        fillEqs('Chuyển các phân số thập phân sau thành hỗn số:', [
          [`[[${w1 * 10 + 7}/10]] =`, `[[${w1} 7/10]]`],
          [`[[${w2 * 100 + 23}/100]] =`, `[[${w2} 23/100]]`],
          [`[[${w3 * 10 + 9}/10]] =`, `[[${w3} 9/10]]`],
          [`[[1205/1000]] =`, '[[1 205/1000]]'],
        ]),
        wordSimple(
          'Giải bài toán ứng dụng hỗn số:',
          `Một cuộn dây ruy-băng dài [[${w1} 1/2]] m. Cô giáo cắt ra [[1 3/4]] m để trang trí bảng lớp. Hỏi cuộn dây còn lại dài bao nhiêu mét?`,
          [`Cuộn dây: [[${w1} 1/2]] m`, 'Đã cắt: [[1 3/4]] m', 'Còn lại: ? m'],
          'Đổi các hỗn số sang phân số:',
          `[[${w1} 1/2]] = [[${w1 * 2 + 1}/2]]; [[1 3/4]] = [[7/4]]`,
          `Đáp số: ${fracStr((w1 * 2 + 1) * 2 - 7, 4)} m.`,
          { steps: 2, solutionStatement2: 'Độ dài phần dây còn lại là:', calculation2: `[[${(w1 * 2 + 1) * 2}/4]] − [[7/4]] = ${fracStr((w1 * 2 + 1) * 2 - 7, 4)} (m)` },
        ),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh các hỗn số và phân số (điền >, <, =):', [
        [`[[${w1} 3/5]]`, `[[${w1} 7/10]]`, '<'],
        [`[[${w2 + 1} 1/4]]`, `[[${w2} 9/10]]`, '>'],
        [`[[${w1} 1/2]]`, `[[${w1 * 2 + 1}/2]]`, '='],
        ['[[3 25/100]]', '[[3 1/4]]', '='],
      ]),
      matchPairs('Nối mỗi hỗn số với phân số hoặc số đo tương ứng:', [
        ['[[2 3/10]] m', '23 dm'],
        ['[[1 1/4]] giờ', '75 phút'],
        ['[[3 1/2]] kg', '3 500 g'],
        ['[[4 3/5]]', '[[23/5]]'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Hỗn số:', {
        question: 'Một hình chữ nhật có chiều dài [[3 1/2]] m và chiều rộng [[2 1/4]] m. Tính chu vi và diện tích của hình chữ nhật đó dưới dạng phân số tối giản.',
        answer: 'Đổi [[3 1/2]] = [[7/2]] m; [[2 1/4]] = [[9/4]] m. Chu vi: ([[7/2]] + [[9/4]]) × 2 = [[23/4]] × 2 = [[23/2]] m. Diện tích: [[7/2]] × [[9/4]] = [[63/8]] m².',
      }),
    ]
  }

  // BÀI 8 & BÀI 9: Ôn tập hình học & đo lường, Luyện tập chung CĐ 1
  if (kind === 'g5_geo_meas_rev' || kind === 'g5_ch1_rev') {
    const l = rng.int(18, 32), w = rng.int(10, 16)
    const isCh1 = kind === 'g5_ch1_rev'
    if (goal === 'kp') {
      return [
        discover(isCh1 ? 'Hệ thống hóa kiến thức trọng tâm Chủ đề 1:' : 'Khám phá & hệ thống các đơn vị đo và công thức hình học đã học:', {
          title: isCh1 ? 'Sơ đồ kiến thức: STN – Phân số – Hỗn số' : 'Bảng quan hệ đo lường & chu vi, diện tích',
          visual: { kind: 'unitLadder', units: ['tấn', 'tạ', 'yến', 'kg'], stepLabel: '× 10', backLabel: ': 10' },
          steps: [
            'Khối lượng: 1 tấn = 10 tạ = 1 000 kg; 1 kg = 1 000 g.',
            'Diện tích: 1 m² = 100 dm² = 10 000 cm²; Thời gian: 1 giờ = 60 phút, 1 thế kỉ = 100 năm.',
            'Hình chữ nhật: P = (a + b) × 2; S = a × b. Hình vuông: P = a × 4; S = a × a.',
          ],
          formula: 'Khi tính chu vi hoặc diện tích, hai kích thước phải đổi về cùng một đơn vị đo!',
          tryItem: { prompt: 'Hình chữ nhật dài 2 dm, rộng 15 cm có diện tích là:', ans: '300 cm²' },
        }),
        mk('g4_unitstation', 'Điền số thích hợp vào Trạm đổi đơn vị đa tầng:', {
          stations: [
            { unit: 'tấn', val: '4', rule: '× 10' },
            { unit: 'tạ', val: '40', rule: '× 10' },
            { unit: 'yến', val: '400', rule: '× 10' },
            { unit: 'kg', val: '4 000', rule: '' },
          ],
        }),
        tfItems('Nhận diện nhanh kiến thức Hình học – Đo lường (Đúng ghi Đ, sai ghi S):', [
          ['3 m² 5 dm² = 305 dm².', true],
          ['Năm 2025 thuộc thế kỉ XX.', false],
          ['Hình thoi có hai đường chéo vuông góc với nhau và cắt nhau tại trung điểm mỗi đường.', true],
          ['2 giờ 15 phút = 135 phút.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_unitconv5', 'Viết số thích hợp vào ô trống (đổi đơn vị đo đại lượng):', {
          group: 'area',
          items: [
            { label: 'a)', left: '4 tấn 250 kg', ans: '4 250', unit: 'kg' },
            { label: 'b)', left: '3 giờ 20 phút', ans: '200', unit: 'phút' },
            { label: 'c)', left: '5 m² 18 dm²', ans: '518', unit: 'dm²' },
            { label: 'd)', left: '7 thế kỉ', ans: '700', unit: 'năm' },
          ],
        }),
        mk('fracops', 'Thực hành tính giá trị các phép tính phân số:', {
          mode: 'arith',
          items: [
            { label: 'a)', n1: 3, d1: 5, op: '+', n2: 1, d2: 4 },
            { label: 'b)', n1: 7, d1: 8, op: '−', n2: 1, d2: 3 },
            { label: 'c)', n1: 4, d1: 9, op: '×', n2: 3, d2: 8 },
            { label: 'd)', n1: 5, d1: 6, op: ':', n2: 5, d2: 12 },
          ],
        }),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một mảnh vườn hình chữ nhật có chiều dài ${l} m, chiều rộng ${w} m. Người ta dùng [[3/4]] diện tích mảnh vườn để trồng rau. Tính diện tích phần đất trồng rau.`,
          [`Chiều dài: ${l} m; Chiều rộng: ${w} m`, 'Trồng rau: [[3/4]] diện tích'],
          'Diện tích mảnh vườn hình chữ nhật là:',
          `${l} × ${w} = ${l * w} (m²)`,
          `Đáp số: ${fmtDecVN((l * w * 3) / 4, 2)} m².`,
          { steps: 2, solutionStatement2: 'Diện tích phần đất trồng rau là:', calculation2: `${l * w} × 3 : 4 = ${fmtDecVN((l * w * 3) / 4, 2)} (m²)` },
        ),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh các số đo đại lượng khác đơn vị (điền >, <, =):', [
        ['3 tấn 40 kg', '3 400 kg', '<'],
        ['4 m² 8 dm²', '408 dm²', '='],
        ['2 giờ 45 phút', '150 phút', '>'],
        ['5 dm² 60 cm²', '560 cm²', '='],
      ]),
      mk('g4_boardrace', 'Đường đua Số đo & Phân số (tính nhanh qua 8 chặng):', {
        tiles: [
          { q: '[[3/5]] = ?/10', ans: '[[6/10]]' },
          { q: '[[2 1/4]] = ?', ans: '[[9/4]]' },
          { q: '3 tấn 5 kg = ? kg', ans: '3 005 kg' },
          { q: '2 giờ 15 phút = ? phút', ans: '135 phút' },
          { q: '6 m² 4 dm² = ? dm²', ans: '604 dm²' },
          { q: 'Năm 1945: Thế kỉ?', ans: 'XX' },
          { q: '[[1/2]] + [[1/3]] = ?', ans: '[[5/6]]' },
          { q: '[[4/5]] : [[2/5]] = ?', ans: '2' },
        ],
      }),
      mk('g5_grade6chal', 'Thử thách Vận dụng Tổng hợp (Lát gạch sân trường):', {
        question: `Một sân chơi hình chữ nhật có chiều dài ${l} m, chiều rộng ${w} m. Người ta lát sân bằng những viên gạch hình vuông cạnh 40 cm. Hỏi cần mua bao nhiêu viên gạch để lát kín sân (biết phần mạch vữa không đáng kể)?`,
        answer: `Diện tích sân: ${l} × ${w} = ${l * w} m² = ${fmtVN(l * w * 10000)} cm². Diện tích 1 viên gạch: 40 × 40 = 1 600 cm². Số viên gạch cần mua: ${fmtVN(l * w * 10000)} : 1 600 = ${fmtVN(Math.round((l * w * 10000) / 1600))} (viên).`,
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 2: SỐ THẬP PHÂN (BÀI 10–14) & BÀI 30 (ÔN TẬP STP)
  // =========================================================================

  // BÀI 10 & BÀI 30: Khái niệm số thập phân / Ôn tập số thập phân
  if (kind === 'g5_dec_intro' || kind === 'g5_hk1_dec') {
    const d1 = fmtDecVN(makeDec(rng, 12, 95, 3), 3)
    const d2 = fmtDecVN(makeDec(rng, 102, 485, 2), 2)
    const d3 = fmtDecVN(makeDec(rng, 1, 25, 3), 3)
    const shaded = rng.pick([24, 35, 42, 65, 78])

    if (goal === 'kp') {
      return [
        discover('Khám phá khái niệm và cấu tạo Số thập phân:', {
          title: `Từ mô hình 100 ô vuông đến số thập phân 0,${shaded}`,
          visual: { kind: 'grid100', shaded, caption: `[[${shaded}/100]] = 0,${shaded}` },
          steps: [
            `Mỗi số thập phân gồm hai phần: phần nguyên (trước dấu phẩy) và phần thập phân (sau dấu phẩy).`,
            `Ví dụ: số 35,624 có phần nguyên là 35 (3 chục, 5 đơn vị) và phần thập phân là 624 (6 phần mười, 2 phần trăm, 4 phần nghìn).`,
            `Đọc lần lượt từ trái sang phải: phần nguyên → "phẩy" → phần thập phân.`,
          ],
          formula: '[[1/10]] = 0,1 · [[1/100]] = 0,01 · [[1/1000]] = 0,001.',
          tryItem: { prompt: 'Viết phân số thập phân [[47/100]] dưới dạng số thập phân:', ans: '0,47' },
        }),
        mk('g5_decplace', 'Hoàn thành bảng Hàng của số thập phân (phần nguyên – dấu phẩy – phần thập phân):', {
          rows: [
            { num: d1, hide: 'read', read: readDecimalVi(d1) },
            { num: d2, hide: 'num', read: readDecimalVi(d2) },
            { num: d3, hide: 'digits', read: readDecimalVi(d3) },
          ],
        }),
        tfItems('Nhận diện nhanh cấu tạo số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['Trong số 48,375, chữ số 7 thuộc hàng phần trăm và có giá trị là [[7/100]].', true],
          ['Phân số thập phân [[9/100]] viết dưới dạng số thập phân là 0,9.', false],
          ['Số gồm 5 đơn vị, 0 phần mười và 6 phần trăm viết là 5,06.', true],
          ['Hai số thập phân 12,4 và 12,400 bằng nhau.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        fillEqs('Chuyển phân số thập phân và hỗn số thành số thập phân:', [
          ['[[7/10]] =', '0,7'],
          ['[[45/100]] =', '0,45'],
          ['[[128/100]] =', '1,28'],
          ['[[39/1000]] =', '0,039'],
          ['[[4 7/10]] =', '4,7'],
          ['[[12 5/100]] =', '12,05'],
        ]),
        mk('g5_mixedray', 'Viết số thập phân thích hợp vào dấu ? trên tia số:', {
          start: rng.int(0, 5), mode: 'decimal', blanks: [3, 6, 9], items: [],
        }),
        fillEqs('Viết số thập phân thích hợp theo cấu tạo các hàng:', [
          ['Gồm 24 đơn vị, 3 phần mười và 8 phần trăm:', '24,38'],
          ['Gồm 0 đơn vị, 5 phần trăm và 2 phần nghìn:', '0,052'],
          ['Gồm 105 đơn vị và 9 phần nghìn:', '105,009'],
          ['Viết gọn số 18,4000 bằng cách bỏ các chữ số 0 tận cùng:', '18,4'],
        ]),
      ]
    }

    // Luyện tập
    return [
      mk('g5_conv3in1', 'Hoàn thành Trạm Chuyển đổi "3 trong 1" (PS thập phân ↔ Hỗn số ↔ Số thập phân ↔ %):', {
        rows: [
          { decFrac: '[[125/100]]', mixed: '[[1 25/100]]', dec: '1,25', pct: '125%', hide: ['mixed', 'pct'] },
          { decFrac: '[[240/100]]', mixed: '[[2 40/100]]', dec: '2,4', pct: '240%', hide: ['decFrac', 'dec'] },
          { decFrac: '[[75/100]]', mixed: '—', dec: '0,75', pct: '75%', hide: ['decFrac', 'pct'] },
          { decFrac: '[[350/100]]', mixed: '[[3 50/100]]', dec: '3,5', pct: '350%', hide: ['mixed', 'dec'] },
        ],
      }),
      matchPairs('Nối mỗi phân số / hỗn số với số thập phân bằng nó:', [
        ['[[3/4]]', '0,75'],
        ['[[1 2/5]]', '1,4'],
        ['[[7/20]]', '0,35'],
        ['[[2 1/8]]', '2,125'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy: Lập số thập phân từ thẻ chữ số:', {
        question: 'Từ bốn thẻ chữ số 0; 2; 5; 8 và một dấu phẩy, hãy lập số thập phân lớn nhất và số thập phân bé nhất có 4 chữ số khác nhau (mỗi thẻ dùng đúng 1 lần, phần thập phân có 2 chữ số).',
        answer: 'Số thập phân lớn nhất (có 2 chữ số phần thập phân): 85,20 (hoặc 85,2). Số thập phân bé nhất có 2 chữ số phần thập phân: 20,58 (nếu 1 chữ số phần nguyên thì 0,258 có 3 chữ số thập phân; với 2 chữ số thập phân là 20,58).',
      }),
    ]
  }

  // BÀI 11: So sánh các số thập phân
  if (kind === 'g5_dec_cmp') {
    const a = makeDec(rng, 12, 45, 2)
    const b = rnd(a + 0.08, 2)
    const c = makeDec(rng, 5, 18, 3)
    const d = rnd(c - 0.1, 3)

    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc So sánh hai số thập phân:', {
          title: 'So sánh từng hàng từ trái sang phải',
          visual: {
            kind: 'verticalExample',
            lines: ['  14,52', '  14,58', '  ──┬──', '  2 < 8  ⇒  14,52 < 14,58'],
            note: 'Phần nguyên bằng nhau → so sánh lần lượt hàng phần mười, phần trăm...',
          },
          steps: [
            'Bước 1: So sánh phần nguyên của hai số như so sánh hai số tự nhiên. Số nào có phần nguyên lớn hơn thì số đó lớn hơn.',
            'Bước 2: Nếu phần nguyên bằng nhau thì so sánh phần thập phân từ hàng phần mười, hàng phần trăm, hàng phần nghìn...',
            'Bước 3: Nếu phần nguyên và phần thập phân bằng nhau (dù thêm hay bớt chữ số 0 ở tận cùng bên phải) thì hai số đó bằng nhau.',
          ],
          formula: 'Thêm hoặc bỏ chữ số 0 ở tận cùng bên phải phần thập phân thì giá trị số thập phân không đổi.',
          tryItem: { prompt: 'So sánh 7,45 và 7,409 (điền >, < hoặc =):', ans: '>' },
        }),
        mk('g5_decplace', 'Viết các số thập phân vào bảng hàng rồi nhận xét số lớn nhất:', {
          rows: [
            { num: '12,48', hide: 'digits', read: readDecimalVi('12,48') },
            { num: '12,409', hide: 'digits', read: readDecimalVi('12,409') },
            { num: '12,5', hide: 'digits', read: readDecimalVi('12,5') },
          ],
        }),
        tfItems('Nhận diện nhanh quy tắc so sánh số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['15,400 = 15,4.', true],
          ['8,25 < 8,199 vì 25 < 199.', false],
          ['0,7 > 0,685 vì ở hàng phần mười có 7 > 6.', true],
          ['24,05 = 24,5.', false],
        ]),
      ]
    }

    if (goal === 'hd') {
      const nums = [makeDec(rng, 3, 4, 3), makeDec(rng, 3, 4, 3), makeDec(rng, 2, 3, 3), makeDec(rng, 3, 4, 3)]
      const sorted = [...nums].sort((x, y) => x - y).map((x) => fmtDecVN(x, 3)).join('; ')
      return [
        cmpItems('So sánh các cặp số thập phân (điền >, <, =):', [
          [fmtDecVN(a, 2), fmtDecVN(b, 2), '<'],
          [fmtDecVN(c, 3), fmtDecVN(d, 3), '>'],
          [`${fmtDecVN(a, 1)}0`, fmtDecVN(a, 1), '='],
          ['102,30', '102,3000', '='],
        ]),
        fillEqs('Rút gọn, mở rộng và sắp xếp các số thập phân:', [
          ['Bỏ chữ số 0 tận cùng của 13,0500 được:', '13,05'],
          ['Viết thêm chữ số 0 để 8,9 có 3 chữ số thập phân:', '8,900'],
          [`Xếp từ bé đến lớn: ${nums.map((x) => fmtDecVN(x, 3)).join('; ')} →`, sorted],
        ]),
        wordSimple(
          'Bài toán thực tế so sánh số thập phân:',
          'Trong cuộc thi chạy 100 m của lớp 5A, bốn bạn đạt thành tích lần lượt là: Nam 15,42 giây; Bình 15,38 giây; Minh 15,5 giây và Hùng 15,405 giây. Hãy xếp thứ tự từ nhất đến tư (ai chạy ít thời gian nhất về nhất).',
          ['Nam: 15,42s · Bình: 15,38s · Minh: 15,5s · Hùng: 15,405s'],
          'So sánh thời gian chạy từ bé đến lớn:',
          '15,38 < 15,405 < 15,42 < 15,5',
          'Đáp số: Nhất: Bình; Nhì: Hùng; Ba: Nam; Tư: Minh.',
        ),
      ]
    }

    // Luyện tập
    return [
      mk('g4_balance', 'So sánh các số thập phân và phân số trên cân thăng bằng:', {
        items: [
          { kind: 'unit', left: '[[3/4]]', right: '0,75', sym: '=' },
          { kind: 'unit', left: '[[2 3/5]]', right: '2,58', sym: '>' },
          { kind: 'unit', left: '4,09', right: '[[4 9/10]]', sym: '<' },
          { kind: 'unit', left: '12,60', right: '12,6', sym: '=' },
        ],
      }),
      fillEqs('Tìm chữ số x thích hợp (tư duy logic):', [
        ['7,5x8 < 7,521 → Chữ số x có thể là:', '0 hoặc 1'],
        ['14,x2 > 14,85 → Chữ số x là:', '9'],
        ['Tìm số tự nhiên y biết 8,9 < y < 10,1 → y =', '9 hoặc 10'],
        ['Số thập phân lớn nhất có 1 chữ số thập phân bé hơn 6 là:', '5,9'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy: Tìm số thập phân ở giữa:', {
        question: 'Hãy tìm 3 số thập phân khác nhau đều lớn hơn 4,5 và bé hơn 4,6. Có tất cả bao nhiêu số thập phân nằm giữa 4,5 và 4,6?',
        answer: 'Ba số ví dụ: 4,51; 4,55; 4,58. Có vô số số thập phân nằm giữa 4,5 và 4,6 (vì có thể mở rộng đến hàng phần trăm, phần nghìn, phần chục nghìn...).',
      }),
    ]
  }

  // BÀI 12: Viết số đo đại lượng dưới dạng số thập phân
  if (kind === 'g5_meas_to_dec') {
    const m = rng.int(2, 9), cm = rng.int(5, 85)
    const kg = rng.int(1, 8), g = rng.int(25, 750)
    const m2 = rng.int(2, 9), dm2 = rng.int(6, 75)
    const g4 = rng.int(125, 875)

    if (goal === 'kp') {
      return [
        discover('Khám phá cách viết số đo độ dài, khối lượng, diện tích dưới dạng số thập phân:', {
          title: 'Đổi qua hỗn số thập phân rồi viết thành số thập phân',
          visual: { kind: 'unitLadder', units: ['km', 'm', 'dm', 'cm', 'mm'], stepLabel: '× 10 (km→m: × 1000)', backLabel: ': 10' },
          steps: [
            `Độ dài: 5 m 7 cm = [[5 7/100]] m = 5,07 m (chú ý 1 m = 100 cm nên 7 cm ở hàng phần trăm).`,
            `Khối lượng: 3 kg 45 g = [[3 45/1000]] kg = 3,045 kg (vì 1 kg = 1 000 g).`,
            `Diện tích: 4 m² 8 dm² = [[4 8/100]] m² = 4,08 m² (vì 1 m² = 100 dm²).`,
          ],
          formula: 'Đổi phần đơn vị nhỏ thành phân số thập phân theo đơn vị lớn → ghép thành số thập phân.',
          tryItem: { prompt: `Viết ${m} m 6 cm dưới dạng số thập phân (đơn vị m):`, ans: `${m},06 m` },
        }),
        mk('g4_unitstation', 'Điền số đo tương ứng qua Trạm đổi đơn vị:', {
          stations: [
            { unit: 'km', val: '2,5', rule: '× 1 000' },
            { unit: 'm', val: '2 500', rule: '× 10' },
            { unit: 'dm', val: '25 000', rule: '× 10' },
            { unit: 'cm', val: '250 000', rule: '' },
          ],
        }),
        tfItems('Nhận diện nhanh lỗi hay nhầm khi viết số đo thập phân (Đúng ghi Đ, sai ghi S):', [
          ['6 m 5 cm = 6,5 m.', false],
          ['6 m 5 cm = 6,05 m.', true],
          ['4 tấn 75 kg = 4,075 tấn.', true],
          ['3 m² 9 dm² = 3,9 m².', false],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_unitconv5', 'Viết các số đo đại lượng sau dưới dạng số thập phân:', {
          group: 'area',
          items: [
            { label: 'a)', left: `${m} m ${cm} cm`, ans: fmtDecVN(m + cm / 100, 2), unit: 'm' },
            { label: 'b)', left: `${kg} kg ${g} g`, ans: fmtDecVN(kg + g / 1000, 3), unit: 'kg' },
            { label: 'c)', left: `${m2} m² ${dm2} dm²`, ans: fmtDecVN(m2 + dm2 / 100, 2), unit: 'm²' },
            { label: 'd)', left: `${g4} g`, ans: fmtDecVN(g4 / 1000, 3), unit: 'kg' },
          ],
        }),
        fillEqs('Viết các số đo độ dài và khối lượng sau theo đơn vị yêu cầu:', [
          ['4 km 350 m = ? km', '4,35', 'km'],
          ['7 tấn 80 kg = ? tấn', '7,08', 'tấn'],
          ['15 dm 4 cm = ? m', '1,54', 'm'],
          ['650 ml = ? lít', '0,65', 'lít'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một con voi cân nặng 4 tấn 250 kg, một con hươu cao cổ cân nặng 1 tấn 80 kg. Hãy viết cân nặng mỗi con vật dưới dạng số thập phân (đơn vị tấn) và tính tổng cân nặng cả hai con.`,
          ['Voi: 4 tấn 250 kg = ? tấn', 'Hươu cao cổ: 1 tấn 80 kg = ? tấn'],
          'Đổi cân nặng hai con vật sang đơn vị tấn:',
          '4 tấn 250 kg = 4,25 tấn; 1 tấn 80 kg = 1,08 tấn',
          'Đáp số: 5,33 tấn.',
          { steps: 2, solutionStatement2: 'Tổng cân nặng cả hai con vật là:', calculation2: '4,25 + 1,08 = 5,33 (tấn)' },
        ),
      ]
    }

    // Luyện tập
    return [
      cmpItems('So sánh các số đo khác đơn vị (điền >, <, =):', [
        [`${m} m ${cm} cm`, `${fmtDecVN(m + cm / 100, 2)} m`, '='],
        ['6 kg 75 g', '6,75 kg', '<'],
        ['5 m² 8 dm²', '5,08 m²', '='],
        ['1 km 75 m', '1,2 km', '<'],
      ]),
      matchPairs('Nối hai số đo bằng nhau ở hai cột:', [
        ['3 tấn 50 kg', '3,05 tấn'],
        ['4 m 8 cm', '4,08 m'],
        ['2 m² 50 dm²', '2,5 m²'],
        ['750 g', '0,75 kg'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Đo lường:', {
        question: 'Một xe tải chở 3 thùng hàng cân nặng lần lượt là: 1 tấn 45 kg; 1,45 tấn và 1 050 kg. Hỏi thùng hàng nào nặng nhất, thùng hàng nào nhẹ nhất và tổng khối lượng 3 thùng là bao nhiêu tấn?',
        answer: 'Đổi về tấn: 1 tấn 45 kg = 1,045 tấn; 1,45 tấn; 1 050 kg = 1,05 tấn. Nặng nhất: 1,45 tấn; Nhẹ nhất: 1,045 tấn. Tổng khối lượng: 1,045 + 1,45 + 1,05 = 3,545 (tấn).',
      }),
    ]
  }

  // BÀI 13 & BÀI 14: Làm tròn số thập phân & Luyện tập chung CĐ 2
  if (kind === 'g5_dec_round' || kind === 'g5_ch2_rev') {
    const r1 = makeDec(rng, 12, 65, 2)
    const r2 = makeDec(rng, 3, 18, 3)
    const r3 = makeDec(rng, 25, 95, 3)

    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc Làm tròn số thập phân:', {
          title: 'Quan sát chữ số đứng ngay sau hàng làm tròn',
          visual: {
            kind: 'verticalExample',
            lines: ['3,146 → hàng phần trăm:', '  Chữ số sau là 6 (≥ 5)', '  ⇒ Làm tròn lên: 3,15', '3,142 ⇒ Làm tròn xuống: 3,14'],
            note: '0–4: giữ nguyên · 5–9: cộng thêm 1 vào hàng làm tròn',
          },
          steps: [
            'Làm tròn đến số tự nhiên gần nhất: xét chữ số hàng phần mười.',
            'Làm tròn đến hàng phần mười: xét chữ số hàng phần trăm.',
            'Làm tròn đến hàng phần trăm: xét chữ số hàng phần nghìn.',
          ],
          formula: 'Nếu chữ số xét < 5 → giữ nguyên hàng làm tròn. Nếu ≥ 5 → cộng thêm 1 vào hàng làm tròn, bỏ các chữ số phía sau.',
          tryItem: { prompt: 'Làm tròn số 6,472 đến hàng phần mười được:', ans: '6,5' },
        }),
        mk('g5_decplace', 'Xác định các hàng của số thập phân trước khi làm tròn:', {
          rows: [
            { num: fmtDecVN(r2, 3), hide: 'digits', read: readDecimalVi(fmtDecVN(r2, 3)) },
            { num: fmtDecVN(r3, 3), hide: 'read', read: readDecimalVi(fmtDecVN(r3, 3)) },
          ],
        }),
        tfItems('Kiểm tra nhanh quy tắc làm tròn số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['Làm tròn số 4,38 đến số tự nhiên gần nhất được 4.', true],
          ['Làm tròn số 7,65 đến hàng phần mười được 7,6.', false],
          ['Làm tròn số 3,14159 đến hàng phần trăm được 3,14.', true],
          ['Làm tròn số 9,96 đến hàng phần mười được 10.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        fillEqs('Làm tròn các số thập phân sau theo yêu cầu:', [
          [`Làm tròn ${fmtDecVN(r1, 2)} đến số tự nhiên gần nhất:`, String(Math.round(r1))],
          [`Làm tròn ${fmtDecVN(r2, 3)} đến hàng phần mười:`, fmtDecVN(Math.round(r2 * 10) / 10, 1)],
          [`Làm tròn ${fmtDecVN(r3, 3)} đến hàng phần trăm:`, fmtDecVN(Math.round(r3 * 100) / 100, 2)],
          ['Làm tròn số 9,984 đến hàng phần trăm:', '9,98'],
        ]),
        mk('g5_unitconv5', 'Viết số đo đại lượng dưới dạng số thập phân rồi làm tròn đến hàng phần mười:', {
          group: 'area',
          items: [
            { label: 'a)', left: '3 m 47 cm → làm tròn (m)', ans: '3,5', unit: 'm' },
            { label: 'b)', left: '5 kg 620 g → làm tròn (kg)', ans: '5,6', unit: 'kg' },
            { label: 'c)', left: '2 tấn 860 kg → làm tròn (tấn)', ans: '2,9', unit: 'tấn' },
            { label: 'd)', left: '4 km 145 m → làm tròn (km)', ans: '4,1', unit: 'km' },
          ],
        }),
        wordSimple(
          'Bài toán thực tế về làm tròn số:',
          `Cân nặng của một quả bí ngô là ${fmtDecVN(r2, 3)} kg. Hỏi khi làm tròn cân nặng quả bí ngô đến hàng phần mười và đến số tự nhiên gần nhất thì lần lượt được bao nhiêu ki-lô-gam?`,
          [`Cân nặng thật: ${fmtDecVN(r2, 3)} kg`],
          'Làm tròn đến hàng phần mười được:',
          `${fmtDecVN(Math.round(r2 * 10) / 10, 1)} (kg)`,
          `Đáp số: ${fmtDecVN(Math.round(r2 * 10) / 10, 1)} kg (hàng phần mười); ${Math.round(r2)} kg (số tự nhiên gần nhất).`,
          { steps: 2, solutionStatement2: 'Làm tròn đến số tự nhiên gần nhất được:', calculation2: `${Math.round(r2)} (kg)` },
        ),
      ]
    }

    // Luyện tập
    const r3Round2 = Math.round(r3 * 100) / 100
    const r3Opts = [
      fmtDecVN(rnd(r3Round2 - 0.01, 2), 2),
      fmtDecVN(r3Round2, 2),
      fmtDecVN(rnd(r3Round2 + 0.01, 2), 2),
      fmtDecVN(rnd(r3Round2 + 0.1, 2), 2),
    ]
    return [
      mk('g4_robotest', 'Thử thách "Rô-bốt ước lượng & làm tròn số thập phân":', {
        items: [
          { question: `Làm tròn số ${fmtDecVN(r3, 3)} đến hàng phần trăm:`, options: r3Opts, correct: 1 },
          { question: 'Số thập phân nào làm tròn đến hàng phần mười KHÔNG được 5,4?', options: ['5,36', '5,42', '5,449', '5,451'], correct: 3 },
        ],
      }),
      cmpItems('So sánh số thập phân trước và sau khi làm tròn:', [
        ['Số 7,46 sau khi làm tròn hàng phần mười', '7,5', '='],
        ['Số 12,84 sau khi làm tròn số tự nhiên', '12,84', '>'],
        ['4 m 56 cm', '4,6 m', '<'],
        ['3,14159 làm tròn hàng phần trăm', '3,15', '<'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Ngược (Làm tròn số thập phân):', {
        question: 'Một số thập phân có hai chữ số ở phần thập phân, khi làm tròn đến hàng phần mười thì được 8,5. Hãy tìm số thập phân lớn nhất và số thập phân bé nhất thỏa mãn điều kiện đó.',
        answer: 'Các số có hai chữ số phần thập phân làm tròn thành 8,5 nằm từ 8,45 đến 8,54. Vậy số bé nhất là 8,45 và số lớn nhất là 8,54.',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 3: MỘT SỐ ĐƠN VỊ ĐO DIỆN TÍCH (BÀI 15–18) & BÀI 34 (ÔN TẬP ĐO LƯỜNG)
  // =========================================================================
  if (kind === 'g5_km2_ha' || kind === 'g5_area_units' || kind === 'g5_area_exp' || kind === 'g5_ch3_rev' || kind === 'g5_hk1_meas') {
    const km2 = rng.int(2, 12), ha = rng.int(3, 25), m2v = rng.int(2, 8)
    const side = rng.pick([200, 300, 400, 500])
    const areaM2 = side * side
    const areaHa = areaM2 / 10000

    if (goal === 'kp') {
      return [
        discover('Khám phá bảng đơn vị đo diện tích (km², ha, m², dm², cm², mm²):', {
          title: 'Quan hệ giữa Ki-lô-mét vuông, Héc-ta và Mét vuông',
          visual: { kind: 'unitLadder', units: ['km²', 'ha', 'm²', 'dm²', 'cm²', 'mm²'], stepLabel: '× 100 (ha → m²: × 10 000)', backLabel: ': 100' },
          steps: [
            '1 km² là diện tích hình vuông cạnh 1 km: 1 km² = 100 ha = 1 000 000 m².',
            '1 ha (héc-ta) là diện tích hình vuông cạnh 100 m: 1 ha = 10 000 m².',
            'Giữa m², dm², cm², mm²: hai đơn vị liền kề gấp/kém nhau 100 lần.',
          ],
          formula: '1 km² = 100 ha · 1 ha = 10 000 m² · 1 km² = 1 000 000 m².',
          tryItem: { prompt: `Áp dụng: ${km2} km² = ? ha`, ans: `${fmtVN(km2 * 100)} ha` },
        }),
        mk('g4_unitstation', 'Điền số thích hợp vào Trạm đổi đơn vị diện tích:', {
          stations: [
            { unit: 'km²', val: '2', rule: '× 100' },
            { unit: 'ha', val: '200', rule: '× 10 000' },
            { unit: 'm²', val: '2 000 000', rule: '× 100' },
            { unit: 'dm²', val: '200 000 000', rule: '' },
          ],
        }),
        tfItems('Nhận diện nhanh về đơn vị đo diện tích (Đúng ghi Đ, sai ghi S):', [
          ['1 ha = 10 000 m².', true],
          ['1 km² = 1 000 ha.', false],
          ['Diện tích một sân bóng đá chuẩn khoảng 0,7 ha (7 000 m²).', true],
          ['4 m² 5 dm² = 4,05 m².', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_unitconv5', 'Viết số hoặc số thập phân thích hợp vào ô trống:', {
          group: 'area',
          items: [
            { label: 'a)', left: `${km2} km²`, ans: fmtVN(km2 * 100), unit: 'ha' },
            { label: 'b)', left: `${ha} ha`, ans: fmtVN(ha * 10000), unit: 'm²' },
            { label: 'c)', left: `${ha * 10 + 5} ha`, ans: fmtDecVN((ha * 10 + 5) / 100, 2), unit: 'km²' },
            { label: 'd)', left: `${m2v} m² 15 dm²`, ans: fmtDecVN(m2v + 0.15, 2), unit: 'm²' },
          ],
        }),
        fillEqs('Đổi các số đo diện tích về đơn vị thích hợp:', [
          ['35 000 m² = ? ha', '3,5', 'ha'],
          ['0,45 km² = ? ha', '45', 'ha'],
          ['6 dm² 8 cm² = ? cm²', '608', 'cm²'],
          ['[[3/4]] ha = ? m²', '7 500', 'm²'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Người ta xây dựng một khu công viên sinh thái trên khu đất hình vuông cạnh ${side} m. Hỏi khu đất đó có diện tích bao nhiêu mét vuông, bao nhiêu héc-ta?`,
          [`Khu đất hình vuông cạnh: ${side} m`, 'Diện tích: ? m²; ? ha'],
          'Diện tích khu đất hình vuông là:',
          `${side} × ${side} = ${fmtVN(areaM2)} (m²)`,
          `Đáp số: ${fmtVN(areaM2)} m²; ${fmtDecVN(areaHa, 2)} ha.`,
          { steps: 2, solutionStatement2: 'Đổi sang đơn vị héc-ta:', calculation2: `${fmtVN(areaM2)} m² = ${fmtDecVN(areaHa, 2)} ha` },
        ),
      ]
    }

    // Luyện tập
    const lenField = rng.pick([250, 300, 400]), widField = rng.pick([120, 150, 200])
    const fieldM2 = lenField * widField
    const fieldHa = fieldM2 / 10000
    return [
      cmpItems('So sánh các số đo diện tích khác đơn vị (điền >, <, =):', [
        ['2 km² 45 ha', '245 ha', '='],
        ['3,2 ha', '30 200 m²', '>'],
        ['45 000 m²', '4,5 ha', '='],
        ['0,65 km²', '650 ha', '<'],
      ]),
      matchPairs('Nối các số đo diện tích tương ứng với địa điểm thực tế:', [
        ['Diện tích trang sách Toán 5', '4,5 dm²'],
        ['Diện tích phòng học lớp 5', '54 m²'],
        ['Diện tích một cánh đồng lúa', '3,5 ha'],
        ['Diện tích một huyện ngoại thành', '125 km²'],
      ]),
      wordSimple(
        'Bài toán vận dụng thực tế (Năng suất thu hoạch theo ha):',
        `Một thửa ruộng hình chữ nhật có chiều dài ${lenField} m, chiều rộng ${widField} m. Biết rằng cứ trung bình 1 ha thu hoạch được 6,5 tấn thóc. Hỏi cả thửa ruộng đó thu hoạch được bao nhiêu tấn thóc?`,
        [`Dài: ${lenField} m; Rộng: ${widField} m`, '1 ha thu hoạch: 6,5 tấn thóc'],
        'Diện tích thửa ruộng hình chữ nhật là:',
        `${lenField} × ${widField} = ${fmtVN(fieldM2)} (m²) = ${fmtDecVN(fieldHa, 2)} (ha)`,
        `Đáp số: ${fmtDecVN(fieldHa * 6.5, 2)} tấn thóc.`,
        { steps: 2, solutionStatement2: 'Số tấn thóc thu hoạch được trên cả thửa ruộng là:', calculation2: `${fmtDecVN(fieldHa, 2)} × 6,5 = ${fmtDecVN(fieldHa * 6.5, 2)} (tấn)` },
      ),
      mk('g4_boardrace', 'Đường đua Đổi đơn vị diện tích nhanh:', {
        tiles: [
          { q: '3 km² = ? ha', ans: '300 ha' },
          { q: '1,2 ha = ? m²', ans: '12 000 m²' },
          { q: '500 ha = ? km²', ans: '5 km²' },
          { q: '4,05 m² = ? dm²', ans: '405 dm²' },
        ],
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 4: CÁC PHÉP TÍNH VỚI SỐ THẬP PHÂN (BÀI 19–24) & BÀI 31
  // =========================================================================

  // BÀI 19: Phép cộng số thập phân
  if (kind === 'g5_dec_add') {
    const pairs = Array.from({ length: 4 }, () => [makeDec(rng, 2, 35, rng.pick([1, 2])), makeDec(rng, 1, 25, 2)])
    const k = rng.int(1, 5)
    const w1 = makeDec(rng, 3, 8, 2), w2 = makeDec(rng, 2, 6, 1)

    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc Đặt tính và Cộng hai số thập phân:', {
          title: 'Đặt tính thẳng cột dấu phẩy',
          visual: {
            kind: 'verticalExample',
            lines: ['  24,50', '+  3,84', '───────', '  28,34'],
            note: 'Viết các chữ số cùng hàng và dấu phẩy thẳng cột!',
          },
          steps: [
            'Bước 1: Viết số hạng này dưới số hạng kia sao cho các chữ số ở cùng một hàng và hai dấu phẩy đặt thẳng cột với nhau.',
            'Bước 2: Cộng như cộng các số tự nhiên từ phải sang trái.',
            'Bước 3: Viết dấu phẩy ở tổng thẳng cột với các dấu phẩy của các số hạng.',
          ],
          formula: 'Phép cộng số thập phân có tính chất giao hoán (a + b = b + a) và kết hợp ((a + b) + c = a + (b + c)).',
          tryItem: { prompt: 'Tính nhanh theo mẫu: 12,4 + 5,36 =', ans: '17,76' },
        }),
        fillEqs('Điền số thập phân thích hợp vào chỗ chấm (cộng nhẩm từng hàng):', [
          ['4,5 + 2,3 =', '6,8'],
          ['12,6 + 0,4 =', '13'],
          ['7,25 + 1,75 =', '9'],
          ['0,8 + 0,25 =', '1,05'],
        ]),
        tfItems('Kiểm tra nhanh lỗi đặt tính cộng số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['Khi đặt tính cộng 14,5 + 2,38, ta đặt chữ số 5 thẳng cột với chữ số 3 (hàng phần mười).', true],
          ['14,5 + 2,38 = 16,43.', false],
          ['Phép cộng số thập phân có tính chất giao hoán: 3,7 + 5,8 = 5,8 + 3,7.', true],
          ['6,4 + 3,6 = 10.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_decvertical', 'Đặt tính rồi tính (đặt thẳng cột dấu phẩy):', {
          mode: 'dec',
          items: pairs.map(([a, b]) => ({ a: fmtDecVN(a, 2), b: fmtDecVN(b, 2), op: '+' })),
        }),
        fillEqs('Tính nhẩm rồi viết kết quả vào ô trống:', [
          [`${k},5 + ${9 - k},5`, '10'],
          ['15,25 + 4,75', '20'],
          ['8,4 + 2,16', '10,56'],
          ['0,75 + 1,25', '2'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Mai cùng mẹ đi siêu thị mua quả dưa hấu cân nặng ${fmtDecVN(w1, 2)} kg và quả mít cân nặng ${fmtDecVN(w2, 1)} kg. Hỏi cả hai quả cân nặng bao nhiêu ki-lô-gam?`,
          [`Dưa hấu: ${fmtDecVN(w1, 2)} kg`, `Mít: ${fmtDecVN(w2, 1)} kg`, 'Cả hai quả: ? kg'],
          'Cả quả dưa hấu và quả mít cân nặng là:',
          `${fmtDecVN(w1, 2)} + ${fmtDecVN(w2, 1)} = ${fmtDecVN(w1 + w2, 2)} (kg)`,
          `Đáp số: ${fmtDecVN(w1 + w2, 2)} kg.`,
        ),
      ]
    }

    // Luyện tập
    return [
      mk('convenient', 'Tính bằng cách thuận tiện nhất (nhóm tròn chục / tròn trăm):', {
        items: [
          { label: 'a)', expr: `${k},4 + 8,75 + ${9 - k},6`, step1: `(${k},4 + ${9 - k},6) + 8,75`, step2: '10 + 8,75', step3: '18,75' },
          { label: 'b)', expr: '4,8 + 0,73 + 5,2 + 1,27', step1: '(4,8 + 5,2) + (0,73 + 1,27)', step2: '10 + 2', step3: '12' },
        ],
      }),
      mk('spotfix', 'Giúp Rô-bốt phát hiện lỗi đặt tính cộng số thập phân rồi sửa lại cho đúng:', {
        items: [
          { a: '14,5', b: '3,28', op: '+', shown: '17,78', misaligned: false },
          { a: '25,6', b: '4,35', op: '+', shown: '6,91', misaligned: true },
          { a: '18,7', b: '5,4', op: '+', shown: '23,1', misaligned: false },
        ],
      }),
      wordSimple(
        'Bài toán vận dụng nhiều bước (Chu vi hình tam giác):',
        `Một mảnh đất hình tam giác có cạnh thứ nhất dài ${fmtDecVN(w1, 2)} m. Cạnh thứ hai dài hơn cạnh thứ nhất 1,45 m. Cạnh thứ ba dài bằng tổng hai cạnh đầu trừ đi 2,5 m. Tính chu vi mảnh đất đó.`,
        [`Cạnh 1: ${fmtDecVN(w1, 2)} m`, 'Cạnh 2: hơn cạnh 1 là 1,45 m', 'Cạnh 3: tổng 2 cạnh − 2,5 m'],
        'Độ dài cạnh thứ hai là:',
        `${fmtDecVN(w1, 2)} + 1,45 = ${fmtDecVN(w1 + 1.45, 2)} (m)`,
        `Đáp số: ${fmtDecVN(w1 + (w1 + 1.45) + (w1 + w1 + 1.45 - 2.5), 2)} m.`,
        {
          steps: 3,
          solutionStatement2: 'Độ dài cạnh thứ ba là:',
          calculation2: `${fmtDecVN(w1, 2)} + ${fmtDecVN(w1 + 1.45, 2)} − 2,5 = ${fmtDecVN(2 * w1 + 1.45 - 2.5, 2)} (m)`,
          solutionStatement3: 'Chu vi mảnh đất hình tam giác là:',
          calculation3: `${fmtDecVN(w1, 2)} + ${fmtDecVN(w1 + 1.45, 2)} + ${fmtDecVN(2 * w1 + 1.45 - 2.5, 2)} = ${fmtDecVN(4 * w1 + 0.4, 2)} (m)`,
        },
      ),
    ]
  }

  // BÀI 20: Phép trừ số thập phân
  if (kind === 'g5_dec_sub') {
    const pairs = Array.from({ length: 4 }, () => {
      const b = makeDec(rng, 2, 20, 2)
      const a = rnd(b + makeDec(rng, 3, 25, rng.pick([1, 2])), 2)
      return [a, b]
    })
    const a = makeDec(rng, 5, 12, 2), b = makeDec(rng, 1, 3, 1)

    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc Đặt tính và Trừ hai số thập phân:', {
          title: 'Thêm chữ số 0 bên phải khi số bị trừ ít chữ số thập phân hơn',
          visual: {
            kind: 'verticalExample',
            lines: ['  45,80', '− 12,36', '───────', '  33,44'],
            note: 'Coi 45,8 là 45,80 rồi trừ như số tự nhiên',
          },
          steps: [
            'Bước 1: Viết số trừ dưới số bị trừ sao cho các chữ số cùng hàng và hai dấu phẩy thẳng cột nhau.',
            'Bước 2: Nếu số chữ số ở phần thập phân của số bị trừ ít hơn số trừ, ta thêm chữ số 0 vào tận cùng bên phải.',
            'Bước 3: Trừ như trừ các số tự nhiên và viết dấu phẩy ở hiệu thẳng cột.',
          ],
          formula: 'Khi trừ số tự nhiên cho số thập phân (vd: 15 − 4,25), ta viết 15 = 15,00 rồi đặt tính thẳng dấu phẩy.',
          tryItem: { prompt: 'Áp dụng mẫu: 10 − 3,45 =', ans: '6,55' },
        }),
        fillEqs('Tính nhẩm phép trừ số thập phân cơ bản:', [
          ['8,5 − 2,3 =', '6,2'],
          ['10 − 2,5 =', '7,5'],
          ['5,4 − 0,4 =', '5'],
          ['1 − 0,35 =', '0,65'],
        ]),
        tfItems('Nhận diện nhanh phép trừ số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['Khi tính 12 − 4,7, ta coi 12 là 12,0 rồi trừ thẳng cột dấu phẩy.', true],
          ['8,2 − 3,45 = 5,25.', false],
          ['15,6 − 4,2 − 5,8 = 15,6 − (4,2 + 5,8) = 5,6.', true],
          ['Nếu a − 2,5 = 7,5 thì a = 10.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_decvertical', 'Đặt tính rồi tính (phép trừ số thập phân):', {
          mode: 'dec',
          items: pairs.map(([x, y]) => ({ a: fmtDecVN(x, 2), b: fmtDecVN(y, 2), op: '−' })),
        }),
        fillEqs('Tính hiệu của số tự nhiên và số thập phân:', [
          ['20 − 6,45', '13,55'],
          ['50 − 18,7', '31,3'],
          ['100 − 34,25', '65,75'],
          ['14,5 − 8', '6,5'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một thùng đựng ${fmtDecVN(a, 2)} l nước mắm. Người ta đã rót ra ${fmtDecVN(b, 1)} l nước mắm để bán. Hỏi trong thùng còn lại bao nhiêu lít nước mắm?`,
          [`Có: ${fmtDecVN(a, 2)} l`, `Rót ra: ${fmtDecVN(b, 1)} l`, 'Còn lại: ? l'],
          'Số lít nước mắm còn lại trong thùng là:',
          `${fmtDecVN(a, 2)} − ${fmtDecVN(b, 1)} = ${fmtDecVN(a - b, 2)} (l)`,
          `Đáp số: ${fmtDecVN(a - b, 2)} l nước mắm.`,
        ),
      ]
    }

    // Luyện tập
    return [
      mk('convenient', 'Tính bằng cách thuận tiện nhất (trừ một số cho một tổng):', {
        items: [
          { label: 'a)', expr: '48,5 − 12,65 − 7,35', step1: '48,5 − (12,65 + 7,35)', step2: '48,5 − 20', step3: '28,5' },
          { label: 'b)', expr: '36,4 − 8,72 − 11,28', step1: '36,4 − (8,72 + 11,28)', step2: '36,4 − 20', step3: '16,4' },
        ],
      }),
      mk('spotfix', 'Tìm lỗi sai trong phép trừ số thập phân rồi sửa lại cho đúng:', {
        items: [
          { a: '25,4', b: '8,25', op: '−', shown: '17,15', misaligned: false },
          { a: '42,3', b: '6,48', op: '−', shown: '36,18', misaligned: false },
          { a: '30,5', b: '4,2', op: '−', shown: '26,3', misaligned: false },
        ],
      }),
      fillEqs('Tìm số thập phân chưa biết (tư duy ngược):', [
        ['? + 4,75 = 12,5 → Số cần tìm là:', '7,75'],
        ['18,4 − ? = 6,85 → Số cần tìm là:', '11,55'],
        ['? − 5,6 = 9,45 → Số cần tìm là:', '15,05'],
        ['25 − ? = 8,32 → Số cần tìm là:', '16,68'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy: Mối quan hệ Tổng – Hiệu số thập phân:', {
        question: 'Tổng của ba số thập phân là 45,8. Biết tổng của số thứ nhất và số thứ hai là 28,45; tổng của số thứ hai và số thứ ba là 31,6. Tìm mỗi số.',
        answer: 'Số thứ ba: 45,8 − 28,45 = 17,35. Số thứ nhất: 45,8 − 31,6 = 14,2. Số thứ hai: 28,45 − 14,2 = 14,25.',
      }),
    ]
  }

  // BÀI 21: Phép nhân số thập phân
  if (kind === 'g5_dec_mul') {
    const a1 = makeDec(rng, 2, 9, 1), b1 = rng.int(4, 9)
    const a2 = makeDec(rng, 1, 5, 2), b2 = rng.int(12, 24)
    const a3 = makeDec(rng, 2, 8, 1), b3 = makeDec(rng, 1, 4, 1)
    const a4 = makeDec(rng, 1, 6, 2), b4 = makeDec(rng, 1, 3, 1)
    const l = makeDec(rng, 4, 9, 1), w = makeDec(rng, 2, 5, 1)

    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc Nhân số thập phân (với số tự nhiên & với số thập phân):', {
          title: 'Đếm tổng số chữ số ở phần thập phân của cả hai thừa số',
          visual: {
            kind: 'verticalExample',
            lines: ['   4,3  (1 chữ số TP)', '×  2,5  (1 chữ số TP)', '──────', '  215', '  86 ', '──────', ' 10,75  (tách 2 chữ số)'],
            note: 'Tách dấu phẩy ở tích từ phải sang trái!',
          },
          steps: [
            'Bước 1: Đặt tính và thực hiện phép nhân như nhân hai số tự nhiên (không cần đặt thẳng dấu phẩy).',
            'Bước 2: Đếm xem trong phần thập phân của cả hai thừa số có bao nhiêu chữ số.',
            'Bước 3: Dùng dấu phẩy tách ở tích ra bấy nhiêu chữ số kể từ phải sang trái.',
          ],
          formula: 'Số chữ số phần thập phân ở tích = Tổng số chữ số phần thập phân của hai thừa số.',
          tryItem: { prompt: 'Biết 32 × 15 = 480. Không đặt tính, viết ngay: 3,2 × 1,5 =', ans: '4,8' },
        }),
        fillEqs('Dựa vào phép nhân 24 × 15 = 360, điền nhanh dấu phẩy vào các tích sau:', [
          ['2,4 × 15 =', '36'],
          ['2,4 × 1,5 =', '3,6'],
          ['0,24 × 15 =', '3,6'],
          ['0,24 × 1,5 =', '0,36'],
        ]),
        tfItems('Kiểm tra nhanh quy tắc nhân số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['Tích của 3,25 và 1,4 có tối đa 3 chữ số ở phần thập phân.', true],
          ['Khi đặt tính nhân 4,5 × 2,38 bắt buộc phải viết dấu phẩy thẳng cột.', false],
          ['0,25 × 4 = 1 và 0,125 × 8 = 1.', true],
          ['2,5 × 0,4 = 10.', false],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_decvertical', 'Đặt tính rồi tính (phép nhân số thập phân):', {
          mode: 'dec',
          items: [
            { a: fmtDecVN(a1, 1), b: String(b1), op: '×' },
            { a: fmtDecVN(a2, 2), b: String(b2), op: '×' },
            { a: fmtDecVN(a3, 1), b: fmtDecVN(b3, 1), op: '×' },
            { a: fmtDecVN(a4, 2), b: fmtDecVN(b4, 1), op: '×' },
          ],
        }),
        fillEqs('Tính nhẩm nhanh các cặp số đặc biệt:', [
          ['0,5 × 8 =', '4'],
          ['0,25 × 12 =', '3'],
          ['1,5 × 4 =', '6'],
          ['2,5 × 0,4 =', '1'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một căn phòng hình chữ nhật có chiều dài ${fmtDecVN(l, 1)} m, chiều rộng ${fmtDecVN(w, 1)} m. Tính chu vi và diện tích căn phòng đó.`,
          [`Chiều dài: ${fmtDecVN(l, 1)} m`, `Chiều rộng: ${fmtDecVN(w, 1)} m`, 'Chu vi: ? m · Diện tích: ? m²'],
          'Chu vi căn phòng hình chữ nhật là:',
          `(${fmtDecVN(l, 1)} + ${fmtDecVN(w, 1)}) × 2 = ${fmtDecVN((l + w) * 2, 2)} (m)`,
          `Đáp số: Chu vi: ${fmtDecVN((l + w) * 2, 2)} m; Diện tích: ${fmtDecVN(l * w, 2)} m².`,
          { steps: 2, solutionStatement2: 'Diện tích căn phòng hình chữ nhật là:', calculation2: `${fmtDecVN(l, 1)} × ${fmtDecVN(w, 1)} = ${fmtDecVN(l * w, 2)} (m²)` },
        ),
      ]
    }

    // Luyện tập
    return [
      mk('convenient', 'Tính bằng cách thuận tiện nhất (tính chất kết hợp & phân phối):', {
        items: [
          { label: 'a)', expr: '0,25 × 7,8 × 4', step1: '(0,25 × 4) × 7,8', step2: '1 × 7,8', step3: '7,8' },
          { label: 'b)', expr: '6,4 × 3,7 + 6,4 × 6,3', step1: '6,4 × (3,7 + 6,3)', step2: '6,4 × 10', step3: '64' },
        ],
      }),
      mk('expr', 'Tính giá trị biểu thức số thập phân:', {
        items: [
          { label: 'a)', expr: '(12,5 + 7,5) × 3,4' },
          { label: 'b)', expr: '45,6 − 4,5 × 3,2' },
        ],
      }),
      wordSimple(
        'Bài toán vận dụng thực tế (Mua bán):',
        'Mẹ đi chợ mua 2,5 kg cam giá 32 000 đồng/kg và 1,8 kg táo giá 45 000 đồng/kg. Mẹ đưa cho cô bán hàng tờ tiền 200 000 đồng. Hỏi cô bán hàng phải trả lại mẹ bao nhiêu tiền?',
        ['2,5 kg cam × 32 000 đ; 1,8 kg táo × 45 000 đ', 'Đưa: 200 000 đ → Trả lại: ? đ'],
        'Số tiền mua cam là:',
        '32 000 × 2,5 = 80 000 (đồng)',
        'Đáp số: 39 000 đồng.',
        {
          steps: 3,
          solutionStatement2: 'Số tiền mua táo là:',
          calculation2: '45 000 × 1,8 = 81 000 (đồng)',
          solutionStatement3: 'Số tiền cô bán hàng phải trả lại mẹ là:',
          calculation3: '200 000 − (80 000 + 81 000) = 39 000 (đồng)',
        },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy:', {
        question: 'Tính nhanh giá trị biểu thức: A = 12,5 × 4,8 + 12,5 × 3,2 + 25 × 1.',
        answer: 'Nhận xét 25 × 1 = 12,5 × 2. Do đó A = 12,5 × (4,8 + 3,2 + 2) = 12,5 × 10 = 125.',
      }),
    ]
  }

  // BÀI 22: Phép chia số thập phân (cả 4 dạng chia)
  if (kind === 'g5_dec_div') {
    const q1 = makeDec(rng, 2, 9, 1), d1 = rng.pick([2, 4, 5, 8])
    const q2 = makeDec(rng, 1, 5, 2), d2 = rng.pick([4, 5, 6])
    const q3 = rng.int(4, 15), d3 = rng.pick([0.5, 1.5, 2.5])
    const q4 = makeDec(rng, 1, 6, 1), d4 = rng.pick([1.2, 1.5, 2.5])
    const totalOil = rnd(q3 * 0.75, 2)

    if (goal === 'kp') {
      return [
        discover('Khám phá 4 dạng Phép chia số thập phân:', {
          title: 'Quy tắc viết dấu phẩy ở thương & bỏ dấu phẩy ở số chia',
          visual: {
            kind: 'verticalExample',
            lines: ['24,8 : 1,6  (1 chữ số TP)', '↓ Dời dấu phẩy sang phải 1 chữ số', '248 : 16 = 15,5'],
            note: 'Bỏ dấu phẩy ở số chia → dời dấu phẩy ở số bị chia tương ứng!',
          },
          steps: [
            'Dạng 1 (STP : STN): Chia phần nguyên trước, viết dấu phẩy vào thương rồi hạ tiếp phần thập phân.',
            'Dạng 2 (STN : STN ra thương thập phân): Khi còn dư, viết dấu phẩy ở thương, thêm 0 vào số dư rồi chia tiếp.',
            'Dạng 3 & 4 (Chia cho STP): Đếm số chữ số phần thập phân của số chia → dời dấu phẩy ở số bị chia sang phải bấy nhiêu chữ số (hoặc thêm 0), bỏ dấu phẩy ở số chia rồi chia như chia cho số tự nhiên.',
          ],
          formula: 'Khi dời dấu phẩy ở cả số bị chia và số chia sang phải cùng số hàng, thương không thay đổi!',
          tryItem: { prompt: 'Chuyển phép chia 12,6 : 0,3 thành phép chia cho số tự nhiên:', ans: '126 : 3 = 42' },
        }),
        fillEqs('Viết phép chia cho số tự nhiên tương đương rồi nêu kết quả:', [
          ['8,4 : 4 =', '2,1'],
          ['15 : 4 =', '3,75'],
          ['12 : 0,5 = 120 : 5 =', '24'],
          ['4,8 : 1,2 = 48 : 12 =', '4'],
        ]),
        tfItems('Nhận diện nhanh phép chia số thập phân (Đúng ghi Đ, sai ghi S):', [
          ['24,8 : 1,6 = 248 : 16.', true],
          ['7 : 0,25 = 70 : 25.', false],
          ['Khi chia 18 cho 4, thương là số thập phân 4,5.', true],
          ['Chia một số cho 0,5 chính là nhân số đó với 2.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('g5_decvertical', 'Đặt tính rồi tính (đủ 4 dạng phép chia số thập phân):', {
          mode: 'dec',
          items: [
            { a: fmtDecVN(rnd(q1 * d1, 2), 2), b: String(d1), op: ':' },
            { a: fmtDecVN(rnd(q2 * d2, 2), 2), b: String(d2), op: ':' },
            { a: fmtDecVN(rnd(q3 * d3, 2), 2), b: fmtDecVN(d3, 1), op: ':' },
            { a: fmtDecVN(rnd(q4 * d4, 2), 2), b: fmtDecVN(d4, 1), op: ':' },
          ],
        }),
        fillEqs('Chia nhẩm nhanh với 0,5; 0,25; 0,2:', [
          ['14 : 0,5', '28'],
          ['6 : 0,25', '24'],
          ['9 : 0,2', '45'],
          ['12,5 : 5', '2,5'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một cửa hàng chia đều ${fmtDecVN(totalOil, 2)} l dầu vào các chai, mỗi chai đựng 0,75 l dầu. Hỏi chia được tất cả bao nhiêu chai dầu?`,
          [`Tổng lượng dầu: ${fmtDecVN(totalOil, 2)} l`, 'Mỗi chai: 0,75 l', 'Số chai: ? chai'],
          'Số chai dầu chia được là:',
          `${fmtDecVN(totalOil, 2)} : 0,75 = ${q3} (chai)`,
          `Đáp số: ${q3} chai dầu.`,
        ),
      ]
    }

    // Luyện tập
    return [
      mk('expr', 'Tính giá trị biểu thức có phép chia số thập phân:', {
        items: [
          { label: 'a)', expr: '(45,6 − 13,6) : 2,5' },
          { label: 'b)', expr: '18,9 : 1,5 + 7,4' },
        ],
      }),
      fillEqs('Tìm số thập phân chưa biết (tư duy ngược):', [
        ['? × 2,5 = 15 → Số cần tìm là:', '6'],
        ['18,6 : ? = 3,1 → Số cần tìm là:', '6'],
        ['? : 0,4 = 12,5 → Số cần tìm là:', '5'],
        ['4,8 × ? = 14,4 → Số cần tìm là:', '3'],
      ]),
      wordSimple(
        'Bài toán thực tế có dư (Vận dụng chia số thập phân):',
        'Một cuộn vải dài 42,5 m dùng để may đồng phục, mỗi bộ cần 2,8 m vải. Hỏi may được nhiều nhất bao nhiêu bộ đồng phục và còn thừa bao nhiêu mét vải?',
        ['Cuộn vải: 42,5 m; Mỗi bộ: 2,8 m', 'May được tối đa: ? bộ; Thừa: ? m'],
        'Thực hiện phép chia lấy thương nguyên:',
        '42,5 : 2,8 = 15 (dư 0,5 m)',
        'Đáp số: 15 bộ đồng phục; thừa 0,5 m vải.',
        { steps: 2, solutionStatement2: 'Kiểm tra số vải còn thừa:', calculation2: '42,5 − 2,8 × 15 = 42,5 − 42 = 0,5 (m)' },
      ),
    ]
  }

  // BÀI 23, BÀI 24 & BÀI 31: Nhân, chia STP với 10, 100, 0,1... / Luyện tập chung CĐ 4 / Ôn tập phép tính STP
  if (kind === 'g5_dec_muldiv_10' || kind === 'g5_ch4_rev' || kind === 'g5_hk1_dec_ops') {
    const d1 = makeDec(rng, 1, 25, 2), d2 = makeDec(rng, 10, 95, 1)
    if (goal === 'kp') {
      return [
        discover('Khám phá quy tắc Dời dấu phẩy khi nhân, chia với 10; 100; 1 000 và 0,1; 0,01; 0,001:', {
          title: 'Quy tắc 2 chiều dời dấu phẩy',
          visual: {
            kind: 'verticalExample',
            lines: ['× 10; 100; 1 000  hoặc  : 0,1; 0,01', '  ⇒ Dời dấu phẩy sang PHẢI →', '', ': 10; 100; 1 000  hoặc  × 0,1; 0,01', '  ⇒ Dời dấu phẩy sang TRÁI ←'],
            note: '1 chữ số 0 / 1 hàng thập phân = dời 1 hàng!',
          },
          steps: [
            'Nhân với 10; 100; 1 000 (hoặc chia cho 0,1; 0,01; 0,001): dời dấu phẩy sang PHẢI 1; 2; 3 chữ số.',
            'Chia cho 10; 100; 1 000 (hoặc nhân với 0,1; 0,01; 0,001): dời dấu phẩy sang TRÁI 1; 2; 3 chữ số.',
            'Nếu thiếu chữ số khi dời dấu phẩy, ta viết thêm chữ số 0 vào vị trí còn thiếu.',
          ],
          formula: 'a × 0,1 = a : 10 · a × 0,01 = a : 100 · a : 0,1 = a × 10 · a : 0,01 = a × 100.',
          tryItem: { prompt: `Tính nhẩm ngay: ${fmtDecVN(d1, 2)} : 0,01 =`, ans: fmtDecVN(d1 * 100, 2) },
        }),
        fillEqs('Hoàn thành bảng quy tắc dời dấu phẩy:', [
          ['4,56 × 10 =', '45,6'],
          ['4,56 × 0,1 =', '0,456'],
          ['4,56 : 10 =', '0,456'],
          ['4,56 : 0,1 =', '45,6'],
        ]),
        tfItems('Nhận diện nhanh các cặp phép tính bằng nhau (Đúng ghi Đ, sai ghi S):', [
          ['24,5 × 0,1 = 24,5 : 10.', true],
          ['3,8 : 0,01 = 3,8 : 100.', false],
          ['0,75 × 1 000 = 750.', true],
          ['12,4 × 0,01 = 0,124.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        fillEqs('Tính nhẩm (dời dấu phẩy):', [
          [`${fmtDecVN(d1, 2)} × 10`, fmtDecVN(d1 * 10, 2)],
          [`${fmtDecVN(d1, 2)} × 100`, fmtDecVN(d1 * 100, 2)],
          [`${fmtDecVN(d2, 1)} × 0,1`, fmtDecVN(d2 * 0.1, 3)],
          [`${fmtDecVN(d2, 1)} : 100`, fmtDecVN(d2 / 100, 4)],
          [`${fmtDecVN(d1, 2)} : 0,1`, fmtDecVN(d1 / 0.1, 2)],
          [`${fmtDecVN(d1, 2)} : 0,01`, fmtDecVN(d1 / 0.01, 2)],
        ]),
        mk('g5_decvertical', 'Đặt tính rồi tính (tổng hợp 4 phép tính số thập phân):', {
          mode: 'dec',
          items: [
            { a: fmtDecVN(makeDec(rng, 12, 45, 2), 2), b: fmtDecVN(makeDec(rng, 5, 18, 1), 1), op: '+' },
            { a: fmtDecVN(makeDec(rng, 25, 60, 1), 1), b: fmtDecVN(makeDec(rng, 6, 18, 2), 2), op: '−' },
            { a: fmtDecVN(makeDec(rng, 2, 9, 1), 1), b: fmtDecVN(makeDec(rng, 1, 4, 1), 1), op: '×' },
            { a: '24,8', b: '1,6', op: ':' },
          ],
        }),
        wordSimple(
          'Giải bài toán ứng dụng:',
          `Một cửa hàng có ${fmtDecVN(d2, 1)} kg gạo. Buổi sáng bán được 0,1 số gạo đó, buổi chiều bán gấp 3 lần buổi sáng. Hỏi cả hai buổi cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,
          [`Tổng gạo: ${fmtDecVN(d2, 1)} kg`, 'Sáng: × 0,1; Chiều: gấp 3 lần sáng'],
          'Số ki-lô-gam gạo bán buổi sáng là:',
          `${fmtDecVN(d2, 1)} × 0,1 = ${fmtDecVN(d2 * 0.1, 2)} (kg)`,
          `Đáp số: ${fmtDecVN(d2 * 0.4, 2)} kg gạo.`,
          { steps: 2, solutionStatement2: 'Cả hai buổi cửa hàng bán được số gạo là:', calculation2: `${fmtDecVN(d2 * 0.1, 2)} × (1 + 3) = ${fmtDecVN(d2 * 0.4, 2)} (kg)` },
        ),
      ]
    }

    // Luyện tập
    return [
      mk('g5_shiftmach', 'Cỗ máy Dời dấu phẩy liên hoàn qua 4 chặng (điền kết quả vào ?):', {
        start: fmtDecVN(d1, 2),
        hops: [
          { label: ': 100', factor: 0.01 },
          { label: ': 0,01', factor: 100 },
          { label: '× 0,1', factor: 0.1 },
          { label: '× 100', factor: 100 },
        ],
      }),
      mk('convenient', 'Tính bằng cách thuận tiện nhất (chuyển đổi × 0,1; : 0,01):', {
        items: [
          { label: 'a)', expr: '4,25 : 0,1 + 4,25 × 90', step1: '4,25 × 10 + 4,25 × 90', step2: '4,25 × (10 + 90)', step3: '425' },
          { label: 'b)', expr: '18,6 × 0,01 + 18,6 : 100 × 9', step1: '18,6 × 0,01 × (1 + 9)', step2: '18,6 × 0,1', step3: '1,86' },
        ],
      }),
      matchPairs('Nối hai biểu thức có giá trị bằng nhau:', [
        ['14,5 × 0,1', '14,5 : 10'],
        ['3,6 : 0,01', '3,6 × 100'],
        ['0,48 × 100', '4,8 : 0,1'],
        ['72,5 : 100', '7,25 × 0,1'],
      ]),
      mk('g5_grade6chal', 'Thử thách Tư duy Số thập phân:', {
        question: 'Khi dời dấu phẩy của một số thập phân A sang bên phải 1 chữ số thì ta được số B lớn hơn số A là 22,212. Hãy tìm số thập phân A.',
        answer: 'Dời dấu phẩy sang phải 1 chữ số thì B gấp 10 lần A → Hiệu B − A bằng 9 lần số A. Vậy A = 22,212 : 9 = 2,468.',
      }),
    ]
  }

  // =========================================================================
  // CHỦ ĐỀ 5: MỘT SỐ HÌNH PHẲNG. CHU VI VÀ DIỆN TÍCH (BÀI 25–29)
  // =========================================================================

  // BÀI 25: Hình tam giác. Diện tích hình tam giác
  if (kind === 'g5_triangle') {
    const a1 = rng.int(6, 16), h1 = rng.int(4, 12)
    const a2 = rng.int(8, 18), h2 = rng.int(5, 10)
    if (goal === 'kp') {
      return [
        discover('Khám phá Hình tam giác (nhọn, vuông, tù, đều) & Công thức diện tích:', {
          title: 'Đáy BC và đường cao AH tương ứng',
          visual: { kind: 'triTrap5', params: { shape: 'tri_acute', a: a1, h: h1, unit: 'cm' } },
          steps: [
            'Tam giác nhọn có 3 góc nhọn; tam giác vuông có 1 góc vuông; tam giác tù có 1 góc tù; tam giác đều có 3 cạnh bằng nhau.',
            'Đường cao AH vuông góc với đáy BC. Với tam giác vuông, hai cạnh góc vuông chính là đáy và đường cao.',
            `Ví dụ: đáy a = ${a1} cm, cao h = ${h1} cm → S = (${a1} × ${h1}) : 2 = ${fmtDecVN((a1 * h1) / 2, 2)} cm².`,
          ],
          formula: 'S = (a × h) : 2 (a là độ dài đáy, h là chiều cao cùng đơn vị đo).',
          tryItem: { prompt: `Tính diện tích tam giác có đáy ${a2} dm, chiều cao ${h2} dm:`, ans: `${fmtDecVN((a2 * h2) / 2, 2)} dm²` },
        }),
        mk('vizrow', 'Quan sát các hình tam giác, gọi tên dạng tam giác và chỉ ra đáy – chiều cao:', {
          cols: 3,
          items: [
            { vizType: 'triTrap5', h: 140, params: { shape: 'tri_acute', a: a1, h: h1, unit: 'cm' }, caption: 'Hình 1', answerText: 'Tam giác nhọn' },
            { vizType: 'triTrap5', h: 140, params: { shape: 'tri_right', a: a2, h: h2, unit: 'cm' }, caption: 'Hình 2', answerText: 'Tam giác vuông' },
            { vizType: 'triTrap5', h: 140, params: { shape: 'tri_obtuse', a: 10, h: 6, unit: 'cm' }, caption: 'Hình 3', answerText: 'Tam giác tù' },
          ],
        }),
        tfItems('Nhận diện nhanh về hình tam giác (Đúng ghi Đ, sai ghi S):', [
          ['Mỗi hình tam giác có 3 cạnh, 3 đỉnh và 3 góc.', true],
          ['Diện tích hình tam giác bằng độ dài đáy nhân với chiều cao.', false],
          ['Trong tam giác tù, đường cao ứng với đáy có thể nằm ngoài hình tam giác.', true],
          ['Tam giác vuông có hai cạnh góc vuông dài 6 cm và 8 cm có diện tích 24 cm².', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('vizrow', 'Quan sát kích thước rồi tính diện tích mỗi hình tam giác:', {
          cols: 2,
          items: [
            { vizType: 'triTrap5', h: 155, params: { shape: 'tri_acute', a: a1, h: h1, unit: 'cm' }, caption: 'Tam giác nhọn ABC', answerText: `S = (${a1} × ${h1}) : 2 = ${fmtDecVN((a1 * h1) / 2, 2)} cm²` },
            { vizType: 'triTrap5', h: 155, params: { shape: 'tri_right', a: a2, h: h2, unit: 'dm' }, caption: 'Tam giác vuông ABC', answerText: `S = (${a2} × ${h2}) : 2 = ${fmtDecVN((a2 * h2) / 2, 2)} dm²` },
          ],
        }),
        fillEqs('Áp dụng công thức tính diện tích hình tam giác (chú ý đổi cùng đơn vị):', [
          [`a = ${a1} cm, h = ${h1} cm → S =`, fmtDecVN((a1 * h1) / 2, 2), 'cm²'],
          [`a = ${a2} dm, h = ${h2} dm → S =`, fmtDecVN((a2 * h2) / 2, 2), 'dm²'],
          ['a = 4,5 m, h = 2,4 m → S =', fmtDecVN((4.5 * 2.4) / 2, 2), 'm²'],
          ['a = 2 dm, h = 15 cm → S =', '150', 'cm²'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một tấm biển báo giao thông hình tam giác có độ dài đáy ${a1 * 5} cm và chiều cao ${h1 * 5} cm. Tính diện tích tấm biển báo đó theo xăng-ti-mét vuông.`,
          [`Đáy: ${a1 * 5} cm; Cao: ${h1 * 5} cm`, 'Diện tích: ? cm²'],
          'Diện tích tấm biển báo hình tam giác là:',
          `(${a1 * 5} × ${h1 * 5}) : 2 = ${fmtDecVN((a1 * 5 * h1 * 5) / 2, 2)} (cm²)`,
          `Đáp số: ${fmtDecVN((a1 * 5 * h1 * 5) / 2, 2)} cm².`,
        ),
      ]
    }

    // Luyện tập
    return [
      fillEqs('Bài toán ngược về diện tích hình tam giác (tìm đáy hoặc chiều cao):', [
        ['Biết S = 36 cm², đáy a = 9 cm → Chiều cao h =', '8', 'cm'],
        ['Biết S = 45 dm², chiều cao h = 7,5 dm → Đáy a =', '12', 'dm'],
        ['Biết S = 24 m², đáy a = 8 m → Chiều cao h =', '6', 'm'],
        ['Tam giác đều cạnh 12,5 cm có chu vi là:', '37,5', 'cm'],
      ]),
      cmpItems('So sánh diện tích hai hình (điền >, <, =):', [
        ['Tam giác đáy 12 cm, cao 8 cm', 'Hình vuông cạnh 7 cm', '<'],
        ['Tam giác vuông 2 cạnh 10 cm, 6 cm', 'Hình chữ nhật 6 cm × 5 cm', '='],
        ['Tam giác đáy 2 dm, cao 15 cm', '1,4 dm²', '>'],
        ['Tam giác đáy 8 m, cao 4,5 m', '18 m²', '='],
      ]),
      wordSimple(
        'Bài toán vận dụng thực tế (Mở rộng đáy tam giác):',
        `Một mảnh vườn hình tam giác có diện tích 120 m², chiều cao 12 m. Nếu người ta mở rộng cạnh đáy thêm 5 m thì diện tích mảnh vườn mới tăng thêm bao nhiêu mét vuông và đạt tổng cộng bao nhiêu mét vuông?`,
        ['S cũ = 120 m²; h = 12 m', 'Đáy tăng thêm 5 m → S tăng: ? m²; S mới: ? m²'],
        'Diện tích phần đất tăng thêm là:',
        '(5 × 12) : 2 = 30 (m²)',
        'Đáp số: tăng thêm 30 m²; diện tích mới 150 m².',
        { steps: 2, solutionStatement2: 'Diện tích mảnh vườn sau khi mở rộng là:', calculation2: '120 + 30 = 150 (m²)' },
      ),
    ]
  }

  // BÀI 26: Hình thang. Diện tích hình thang
  if (kind === 'g5_trapezoid') {
    const a1 = rng.int(12, 24), b1 = rng.int(6, 10), h1 = rng.int(5, 10)
    const a2 = rng.int(14, 22), b2 = rng.int(8, 12), h2 = rng.int(6, 10)
    const area2 = ((a2 + b2) * h2) / 2

    if (goal === 'kp') {
      return [
        discover('Khám phá đặc điểm Hình thang, Hình thang vuông & Công thức diện tích:', {
          title: 'Hai đáy song song (a, b) và chiều cao (h)',
          visual: { kind: 'triTrap5', params: { shape: 'trap_normal', a: a1, b: b1, h: h1, unit: 'cm' } },
          steps: [
            'Hình thang có một cặp cạnh đối diện song song (gọi là hai đáy: đáy lớn a và đáy bé b).',
            'Hình thang vuông có một cạnh bên vuông góc với hai đáy (cạnh bên đó chính là chiều cao h).',
            `Ví dụ: đáy lớn ${a1} cm, đáy bé ${b1} cm, cao ${h1} cm → S = (${a1} + ${b1}) × ${h1} : 2 = ${fmtDecVN(((a1 + b1) * h1) / 2, 2)} cm².`,
          ],
          formula: 'S = ((a + b) × h) : 2 (Tổng độ dài hai đáy nhân với chiều cao rồi chia cho 2, cùng đơn vị đo).',
          tryItem: { prompt: 'Hình thang có đáy 10 cm, 6 cm và chiều cao 5 cm có diện tích:', ans: '40 cm²' },
        }),
        mk('vizrow', 'Quan sát hai dạng hình thang rồi chỉ ra hai đáy và chiều cao:', {
          cols: 2,
          items: [
            { vizType: 'triTrap5', h: 145, params: { shape: 'trap_normal', a: a1, b: b1, h: h1, unit: 'cm' }, caption: 'Hình thang thường ABCD', answerText: `Đáy ${a1} cm, ${b1} cm; cao ${h1} cm` },
            { vizType: 'triTrap5', h: 145, params: { shape: 'trap_right', a: a2, b: b2, h: h2, unit: 'm' }, caption: 'Hình thang vuông ABCD', answerText: `Đáy ${a2} m, ${b2} m; cao ${h2} m` },
          ],
        }),
        tfItems('Nhận diện nhanh về hình thang (Đúng ghi Đ, sai ghi S):', [
          ['Hình thang có đúng một cặp cạnh đối diện song song.', true],
          ['Trong hình thang vuông, cạnh bên vuông góc với hai đáy chính là chiều cao.', true],
          ['Diện tích hình thang bằng (đáy lớn + đáy bé) × chiều cao.', false],
          ['Hình thang có trung bình cộng hai đáy là 12 cm, cao 5 cm thì diện tích là 60 cm².', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('vizrow', 'Tính diện tích mỗi hình thang dưới đây:', {
          cols: 2,
          items: [
            { vizType: 'triTrap5', h: 150, params: { shape: 'trap_normal', a: a1, b: b1, h: h1, unit: 'cm' }, caption: 'Hình thang ABCD', answerText: `S = (${a1} + ${b1}) × ${h1} : 2 = ${fmtDecVN(((a1 + b1) * h1) / 2, 2)} cm²` },
            { vizType: 'triTrap5', h: 150, params: { shape: 'trap_right', a: a2, b: b2, h: h2, unit: 'm' }, caption: 'Hình thang vuông ABCD', answerText: `S = (${a2} + ${b2}) × ${h2} : 2 = ${fmtDecVN(area2, 2)} m²` },
          ],
        }),
        fillEqs('Áp dụng công thức tính diện tích hình thang:', [
          ['a = 12,5 cm; b = 7,5 cm; h = 6 cm → S =', '60', 'cm²'],
          ['a = 9,4 dm; b = 5,6 dm; h = 4 dm → S =', '30', 'dm²'],
          ['a = 2,4 m; b = 16 dm; h = 15 dm → S =', '300', 'dm²'],
          ['Trung bình cộng hai đáy là 14 m, h = 8,5 m → S =', '119', 'm²'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn:',
          `Một mảnh đất dạng hình thang có độ dài hai đáy là ${a2} m và ${b2} m, chiều cao là ${h2} m. Người ta trồng cỏ phủ kín mảnh đất đó, biết mỗi mét vuông cỏ giá 45 000 đồng. Tính số tiền mua cỏ.`,
          [`Đáy lớn: ${a2} m; Đáy bé: ${b2} m; Cao: ${h2} m`, 'Giá 1 m²: 45 000 đồng'],
          'Diện tích mảnh đất hình thang là:',
          `(${a2} + ${b2}) × ${h2} : 2 = ${fmtDecVN(area2, 2)} (m²)`,
          `Đáp số: ${fmtVN(Math.round(area2 * 45000))} đồng.`,
          { steps: 2, solutionStatement2: 'Số tiền mua cỏ là:', calculation2: `${fmtDecVN(area2, 2)} × 45 000 = ${fmtVN(Math.round(area2 * 45000))} (đồng)` },
        ),
      ]
    }

    // Luyện tập
    return [
      fillEqs('Bài toán ngược hình thang (tìm chiều cao hoặc độ dài đáy):', [
        ['S = 75 cm², đáy lớn 18 cm, đáy bé 12 cm → Chiều cao h =', '5', 'cm'],
        ['S = 90 m², chiều cao h = 6 m → Tổng hai đáy (a + b) =', '30', 'm'],
        ['S = 64 dm², h = 8 dm, đáy bé 6 dm → Đáy lớn a =', '10', 'dm'],
        ['Trung bình cộng hai đáy = 15 m, S = 135 m² → Chiều cao h =', '9', 'm'],
      ]),
      wordSimple(
        'Bài toán vận dụng tổng hợp (3 bước tính):',
        'Một thửa ruộng hình thang có đáy lớn 42 m, đáy bé bằng [[2/3]] đáy lớn, chiều cao bằng trung bình cộng hai đáy. Biết cứ 100 m² thu hoạch được 65 kg thóc. Hỏi cả thửa ruộng thu hoạch được bao nhiêu ki-lô-gam thóc?',
        ['Đáy lớn: 42 m; Đáy bé: [[2/3]] đáy lớn; Cao: TBC hai đáy', '100 m² → 65 kg thóc'],
        'Độ dài đáy bé của thửa ruộng là:',
        '42 × 2 : 3 = 28 (m)',
        'Đáp số: 796,25 kg thóc.',
        {
          steps: 3,
          solutionStatement2: 'Chiều cao và diện tích thửa ruộng là:',
          calculation2: 'h = (42 + 28) : 2 = 35 (m); S = (42 + 28) × 35 : 2 = 1 225 (m²)',
          solutionStatement3: 'Số ki-lô-gam thóc thu hoạch được là:',
          calculation3: '1 225 : 100 × 65 = 796,25 (kg)',
        },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy Hình thang:', {
        question: 'Một hình thang vuông có đáy bé 8 cm, đáy lớn 14 cm và chiều cao 6 cm. Nếu cắt bỏ đi một hình chữ nhật lớn nhất có thể bên trong hình thang thì phần còn lại là hình gì và có diện tích bao nhiêu?',
        answer: 'Phần cắt là hình chữ nhật 8 cm × 6 cm (S = 48 cm²). Phần còn lại là hình tam giác vuông có hai cạnh góc vuông 6 cm và (14 − 8) = 6 cm, diện tích: (6 × 6) : 2 = 18 cm².',
      }),
    ]
  }

  // BÀI 27: Đường tròn. Chu vi và diện tích hình tròn
  if (kind === 'g5_circle') {
    const r1 = rng.int(3, 8), r2 = rng.int(4, 10)
    if (goal === 'kp') {
      return [
        discover('Khám phá Đường tròn, Hình tròn & Công thức Chu vi, Diện tích:', {
          title: 'Tâm O, bán kính r, đường kính d = 2 × r và số Pi ≈ 3,14',
          visual: { kind: 'circle5', params: { mode: 'radius', r: r1, unit: 'cm' } },
          steps: [
            'Đường kính gấp 2 lần bán kính: d = r × 2 (hay r = d : 2).',
            `Chu vi hình tròn: C = d × 3,14 = r × 2 × 3,14. (Với r = ${r1} cm → C = ${fmtDecVN(2 * 3.14 * r1, 2)} cm).`,
            `Diện tích hình tròn: S = r × r × 3,14. (Với r = ${r1} cm → S = ${fmtDecVN(3.14 * r1 * r1, 2)} cm²).`,
          ],
          formula: 'C = d × 3,14 = r × 2 × 3,14  |  S = r × r × 3,14.',
          tryItem: { prompt: 'Hình tròn bán kính r = 10 cm có diện tích S =', ans: '314 cm²' },
        }),
        mk('vizrow', 'Quan sát các hình vẽ, xác định bán kính r và đường kính d:', {
          cols: 2,
          items: [
            { vizType: 'circle5', h: 145, params: { mode: 'radius', r: r1, unit: 'cm' }, caption: 'Hình tròn (O; r)', answerText: `r = ${r1} cm; d = ${r1 * 2} cm` },
            { vizType: 'circle5', h: 145, params: { mode: 'diameter', r: r2, unit: 'dm' }, caption: 'Hình tròn đường kính d', answerText: `d = ${r2 * 2} dm; r = ${r2} dm` },
          ],
        }),
        tfItems('Nhận diện nhanh về đường tròn & hình tròn (Đúng ghi Đ, sai ghi S):', [
          ['Mọi bán kính của một hình tròn đều bằng nhau và bằng nửa đường kính.', true],
          ['Hình tròn bán kính 5 cm có diện tích bằng 5 × 2 × 3,14 = 31,4 cm².', false],
          ['Hình tròn đường kính 10 dm có chu vi bằng 31,4 dm.', true],
          ['Nếu bán kính hình tròn tăng gấp 2 lần thì diện tích tăng gấp 4 lần.', true],
        ]),
      ]
    }

    if (goal === 'hd') {
      return [
        mk('vizrow', 'Quan sát hình tròn rồi tính chu vi C và diện tích S:', {
          cols: 2,
          items: [
            { vizType: 'circle5', h: 150, params: { mode: 'radius', r: r1, unit: 'cm' }, caption: `Bán kính r = ${r1} cm`, answerText: `C = ${fmtDecVN(2 * 3.14 * r1, 2)} cm; S = ${fmtDecVN(3.14 * r1 * r1, 2)} cm²` },
            { vizType: 'circle5', h: 150, params: { mode: 'diameter', r: r2, unit: 'dm' }, caption: `Đường kính d = ${r2 * 2} dm`, answerText: `C = ${fmtDecVN(2 * 3.14 * r2, 2)} dm; S = ${fmtDecVN(3.14 * r2 * r2, 2)} dm²` },
          ],
        }),
        fillEqs('Áp dụng công thức tính nhanh chu vi và diện tích hình tròn:', [
          [`r = ${r1} cm → Chu vi C =`, fmtDecVN(2 * 3.14 * r1, 2), 'cm'],
          [`r = ${r1} cm → Diện tích S =`, fmtDecVN(3.14 * r1 * r1, 2), 'cm²'],
          [`d = ${r2 * 2} dm → Chu vi C =`, fmtDecVN(2 * 3.14 * r2, 2), 'dm'],
          ['d = 10 m → Diện tích S =', '78,5', 'm²'],
        ]),
        wordSimple(
          'Giải bài toán có lời văn (Bánh xe đạp):',
          'Bánh xe đạp của bạn Nam có đường kính 0,65 m. Hỏi bánh xe lăn trên mặt đất được 100 vòng thì bạn Nam đi được quãng đường dài bao nhiêu mét?',
          ['Đường kính d = 0,65 m', 'Số vòng lăn: 100 vòng → Quãng đường: ? m'],
          'Chu vi của bánh xe đạp (quãng đường lăn 1 vòng) là:',
          '0,65 × 3,14 = 2,041 (m)',
          'Đáp số: 204,1 m.',
          { steps: 2, solutionStatement2: 'Quãng đường bạn Nam đi được sau 100 vòng là:', calculation2: '2,041 × 100 = 204,1 (m)' },
        ),
      ]
    }

    // Luyện tập
    const rSq = rng.int(4, 7)
    return [
      cmpItems('So sánh chu vi và diện tích các hình tròn (điền >, <, =):', [
        ['Chu vi hình tròn r = 5 cm', 'Chu vi hình vuông cạnh 8 cm', '<'],
        ['Diện tích hình tròn r = 10 cm', '314 cm²', '='],
        ['Chu vi hình tròn d = 6 dm', '18,84 dm', '='],
        ['Diện tích hình tròn d = 8 cm', '55 cm²', '<'],
      ]),
      mk('vizrow', 'Tính chu vi nửa hình tròn và diện tích phần tô màu hình ghép:', {
        cols: 2,
        items: [
          { vizType: 'circle5', h: 150, params: { mode: 'semicircle', r: rSq, unit: 'cm' }, caption: `Nửa hình tròn r = ${rSq} cm`, answerText: `C = ${fmtDecVN(3.14 * rSq + 2 * rSq, 2)} cm; S = ${fmtDecVN((3.14 * rSq * rSq) / 2, 2)} cm²` },
          { vizType: 'circle5', h: 150, params: { mode: 'sq_circle', r: rSq, unit: 'cm' }, caption: 'Hình vuông trừ hình tròn nội tiếp', answerText: `S tô màu = ${fmtDecVN(4 * rSq * rSq - 3.14 * rSq * rSq, 2)} cm²` },
        ],
      }),
      wordSimple(
        'Bài toán vận dụng thực tế (Thành giếng hình vành khuyên):',
        'Miệng một giếng nước hình tròn có bán kính 0,7 m. Người ta xây thành giếng rộng 0,3 m bao quanh miệng giếng. Tính diện tích của thành giếng đó.',
        ['Bán kính miệng giếng: 0,7 m; Thành rộng: 0,3 m', 'Bán kính vòng ngoài: 0,7 + 0,3 = 1 m'],
        'Diện tích miệng giếng hình tròn là:',
        '0,7 × 0,7 × 3,14 = 1,5386 (m²)',
        'Đáp số: 1,6014 m².',
        {
          steps: 3,
          solutionStatement2: 'Diện tích cả miệng giếng và thành giếng là:',
          calculation2: '(0,7 + 0,3) × (0,7 + 0,3) × 3,14 = 3,14 (m²)',
          solutionStatement3: 'Diện tích của thành giếng là:',
          calculation3: '3,14 − 1,5386 = 1,6014 (m²)',
        },
      ),
      mk('g5_grade6chal', 'Thử thách Tư duy Hình tròn (Bài toán ngược từ chu vi):', {
        question: 'Một bồn hoa hình tròn có chu vi đo được là 31,4 m. Hãy tính bán kính và diện tích của bồn hoa đó. Nếu bán kính tăng gấp 2 lần thì diện tích tăng gấp mấy lần?',
        answer: 'Bán kính bồn hoa: 31,4 : 3,14 : 2 = 5 (m). Diện tích bồn hoa: 5 × 5 × 3,14 = 78,5 (m²). Nếu bán kính tăng gấp 2 lần thì diện tích tăng gấp 2 × 2 = 4 lần.',
      }),
    ]
  }

  // =========================================================================
  // BÀI 28, 29, 32, 33, 35: THỰC HÀNH HÌNH PHẲNG, LUYỆN TẬP CHUNG CĐ 5 & ÔN TẬP HK1
  // =========================================================================
  const r = rng.int(3, 6), a = rng.int(10, 16), b = rng.int(6, 9), h = rng.int(5, 8)
  const isAll = kind === 'g5_hk1_all'

  if (goal === 'kp') {
    return [
      discover(isAll ? 'Tổng hợp kiến thức trọng tâm Học kì I Toán 5:' : 'Hệ thống hóa các công thức Chu vi & Diện tích hình phẳng:', {
        title: 'Bảng công thức nhanh Hình tam giác – Hình thang – Hình tròn',
        visual: { kind: 'circle5', params: { mode: 'sq_circle', r, unit: 'cm' } },
        steps: [
          'Hình tam giác: S = (a × h) : 2 → a = (S × 2) : h; h = (S × 2) : a.',
          'Hình thang: S = ((a + b) × h) : 2 → a + b = (S × 2) : h.',
          'Hình tròn: C = d × 3,14 = r × 2 × 3,14; S = r × r × 3,14.',
        ],
        formula: 'Diện tích hình ghép = Tổng diện tích các hình đơn (hoặc diện tích hình lớn trừ phần khoét).',
        tryItem: { prompt: `Hình vuông cạnh ${r * 2} cm trừ hình tròn r = ${r} cm còn lại:`, ans: `${fmtDecVN(4 * r * r - 3.14 * r * r, 2)} cm²` },
      }),
      mk('vizrow', 'Nhận diện công thức phù hợp cho từng hình phẳng:', {
        cols: 3,
        items: [
          { vizType: 'triTrap5', h: 140, params: { shape: 'tri_acute', a, h, unit: 'cm' }, caption: 'Tam giác', answerText: `S = (${a}×${h}):2 = ${fmtDecVN((a * h) / 2, 2)} cm²` },
          { vizType: 'triTrap5', h: 140, params: { shape: 'trap_normal', a, b, h, unit: 'cm' }, caption: 'Hình thang', answerText: `S = (${a}+${b})×${h}:2 = ${fmtDecVN(((a + b) * h) / 2, 2)} cm²` },
          { vizType: 'circle5', h: 140, params: { mode: 'radius', r, unit: 'cm' }, caption: 'Hình tròn', answerText: `S = ${fmtDecVN(3.14 * r * r, 2)} cm²` },
        ],
      }),
      tfItems('Kiểm tra nhanh công thức hình phẳng & số thập phân (Đúng ghi Đ, sai ghi S):', [
        ['Hình tam giác và hình chữ nhật có cùng đáy và chiều cao thì S tam giác bằng nửa S hình chữ nhật.', true],
        ['Muốn tính bán kính khi biết chu vi hình tròn, ta lấy chu vi chia cho 3,14.', false],
        ['Diện tích hình thang bằng trung bình cộng hai đáy nhân với chiều cao.', true],
        ['1,5 ha = 15 000 m².', true],
      ]),
    ]
  }

  if (goal === 'hd') {
    return [
      mk('vizrow', 'Thực hành tính diện tích các hình phẳng sau:', {
        cols: 3,
        items: [
          { vizType: 'triTrap5', h: 145, params: { shape: 'tri_acute', a, h, unit: 'cm' }, caption: 'Hình tam giác', answerText: `S = ${fmtDecVN((a * h) / 2, 2)} cm²` },
          { vizType: 'triTrap5', h: 145, params: { shape: 'trap_normal', a, b, h, unit: 'cm' }, caption: 'Hình thang', answerText: `S = ${fmtDecVN(((a + b) * h) / 2, 2)} cm²` },
          { vizType: 'circle5', h: 145, params: { mode: 'sq_circle', r, unit: 'cm' }, caption: 'Phần tô màu', answerText: `S = ${fmtDecVN(4 * r * r - 3.14 * r * r, 2)} cm²` },
        ],
      }),
      mk('g5_decvertical', 'Đặt tính rồi tính (Ôn tập kĩ năng tính số thập phân):', {
        mode: 'dec',
        items: [
          { a: fmtDecVN(makeDec(rng, 15, 45, 2), 2), b: fmtDecVN(makeDec(rng, 5, 20, 2), 2), op: '+' },
          { a: fmtDecVN(makeDec(rng, 40, 80, 2), 2), b: fmtDecVN(makeDec(rng, 10, 35, 2), 2), op: '−' },
          { a: fmtDecVN(makeDec(rng, 3, 12, 1), 1), b: String(rng.int(6, 15)), op: '×' },
          { a: '75,52', b: '16', op: ':' },
        ],
      }),
      wordSimple(
        'Giải bài toán hình ghép cơ bản:',
        `Một sân vận động mini gồm một hình chữ nhật dài 40 m, rộng 20 m ghép thêm hai nửa hình tròn đường kính 20 m ở hai đầu chiều rộng. Tính diện tích toàn bộ sân vận động đó.`,
        ['Hình chữ nhật: 40 m × 20 m', 'Hai nửa hình tròn ghép lại = 1 hình tròn d = 20 m (r = 10 m)'],
        'Diện tích phần hình chữ nhật là:',
        '40 × 20 = 800 (m²)',
        'Đáp số: 1 114 m².',
        {
          steps: 3,
          solutionStatement2: 'Diện tích hai nửa hình tròn (1 hình tròn bán kính 10 m) là:',
          calculation2: '10 × 10 × 3,14 = 314 (m²)',
          solutionStatement3: 'Tổng diện tích sân vận động là:',
          calculation3: '800 + 314 = 1 114 (m²)',
        },
      ),
    ]
  }

  // Luyện tập
  return [
    mk('expr', 'Tính giá trị biểu thức tổng hợp số thập phân:', {
      items: [
        { label: 'a)', expr: '(24,6 + 15,4) × 2,5 − 18,75' },
        { label: 'b)', expr: '62,4 : 1,6 + 12,5 × 0,4' },
      ],
    }),
    matchPairs('Nối mỗi hình với diện tích đúng của nó:', [
      [`Tam giác đáy ${a} cm, cao ${h} cm`, `${fmtDecVN((a * h) / 2, 2)} cm²`],
      [`Hình thang đáy ${a} cm, ${b} cm, cao ${h} cm`, `${fmtDecVN(((a + b) * h) / 2, 2)} cm²`],
      [`Hình tròn bán kính ${r} cm`, `${fmtDecVN(3.14 * r * r, 2)} cm²`],
      [`Hình vuông cạnh ${r * 2} cm`, `${4 * r * r} cm²`],
    ]),
    mk('g5_grade6chal', 'Thử thách Tư duy Hình học Học kì I:', {
      question: `Một mảnh vườn hình chữ nhật dài 24 m, rộng 15 m. Ở giữa vườn người ta đào một ao cá hình tròn có chu vi 18,84 m. Tính diện tích phần đất trồng cây xung quanh ao cá.`,
      answer: 'Diện tích vườn: 24 × 15 = 360 m². Bán kính ao cá: 18,84 : 3,14 : 2 = 3 m. Diện tích ao cá: 3 × 3 × 3,14 = 28,26 m². Diện tích đất trồng cây: 360 − 28,26 = 331,74 m².',
    }),
  ]
}
