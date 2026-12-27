// Nguồn sự thật duy nhất (Single Source of Truth) tính số thứ tự bài tập xuyên trang
// cho toàn bộ ứng dụng Phiếu học tập Toán 5 – KNTT.

const NON_EXERCISE_BLOCK_TYPES = new Set([
  'header',
  'section-title',
  'section_title',
  'note',
  'guide',
  'footer',
  'evaluation',
  'selfeval',
  'praise',
  'g4_selfeval4',
  'g5_selfeval5',
  'deco',
  'sticker',
])

const CONTINUATION_LABEL_RE = /(tiếp theo|mở rộng|phần\s*[2-9])/i
const INDEPENDENT_VARIANT_LABEL_RE = /(mã đề\s*[b-z]|phiếu\s*[b-z]|mức\s*[23])/i

/**
 * Kiểm tra một khối có được đánh số thứ tự bài tập hay không.
 * - Loại bỏ các khối phi bài tập (đầu phiếu, tiêu đề mục, ghi chú, tự đánh giá, nhận xét, chân trang, trang trí).
 * - Loại bỏ các khối đang bị ẩn (block.hidden === true) để số thứ tự luôn liên tiếp.
 */
export function isNumberedExerciseBlock(block) {
  if (!block || typeof block !== 'object') return false
  if (block.hidden === true) return false
  if (!block.type || NON_EXERCISE_BLOCK_TYPES.has(block.type)) return false
  return true
}

/**
 * Xác định có cần reset bộ đếm bài tập về 1 khi chuyển từ `prevPage` sang `page` hay không.
 * - GIỮ NỐI TIẾP (false): trang tiếp theo của cùng một phiếu (Đẩy bài dư, Trang N – Tiếp theo,
 *   Bài tập mở rộng, trang ẩn đầu phiếu, hoặc cùng sheetGroupId / variantId).
 * - RESET VỀ 1 (true): trang đầu tiên, Phiếu B (A/B), Mức 1/2/3 (Phân hóa 3 mức độ),
 *   hoặc phiếu độc lập khác sheetGroupId / variantId.
 */
export function shouldResetCounterForPage(page, prevPage) {
  if (!prevPage) return true
  if (!page) return false

  // 1. Ưu tiên định danh nhóm phiếu / mã đề tường minh (variantId / sheetGroupId)
  const curGroup = page.variantId || page.sheetGroupId || null
  const prevGroup = prevPage.variantId || prevPage.sheetGroupId || null
  if (curGroup && prevGroup) {
    return curGroup !== prevGroup
  }
  if (page.isIndependentSheet === true) return true

  // 2. Trang ẩn đầu phiếu luôn nối tiếp trang ngay trước đó
  if (page.showHeader === false || page.hideHeader === true) return false

  // 3. Fallback an toàn cho bản nháp/mẫu lưu cũ chưa gắn sheetGroupId
  const label = String(page.label || '')
  if (CONTINUATION_LABEL_RE.test(label)) return false
  if (INDEPENDENT_VARIANT_LABEL_RE.test(label)) return true

  // Hai trang liên tiếp đều bật đầu phiếu riêng (vd: nhân bản phiếu độc lập / Mã đề A-B cũ) -> reset về 1
  if (page.showHeader === true && prevPage.showHeader === true) return true

  return false
}

/**
 * Tính bảng ánh xạ `block.id -> displayNumber` xuyên suốt toàn bộ mảng `pages`.
 * - Các trang phiếu học sinh được đánh số nối tiếp (hoặc reset về 1 khi sang phiếu độc lập mới).
 * - Trang Đáp án GV (`forceAnswer` / `isAnswerSheet`) tự khớp đúng `blockNumberMap[block._srcBlockId]`
 *   của bài tập tương ứng trên phiếu đề.
 */
export function computeGlobalBlockNumbers(pages = []) {
  const blockNumberMap = {}
  const list = Array.isArray(pages) ? pages : []

  // Vòng 1: Đánh số cho tất cả các trang phiếu học sinh (không phải Trang Đáp án GV)
  let counter = 0
  let prevStudentPage = null
  for (let i = 0; i < list.length; i++) {
    const page = list[i]
    if (!page || page.forceAnswer || page.isAnswerSheet) continue

    if (shouldResetCounterForPage(page, prevStudentPage)) {
      counter = 0
    }

    const blocks = Array.isArray(page.blocks) ? page.blocks : []
    for (let j = 0; j < blocks.length; j++) {
      const b = blocks[j]
      if (isNumberedExerciseBlock(b)) {
        counter += 1
        blockNumberMap[b.id] = counter
      }
    }

    prevStudentPage = page
  }

  // Vòng 2: Đồng bộ số thứ tự trên Trang Đáp án GV khớp tuyệt đối với phiếu đề gốc
  for (let i = 0; i < list.length; i++) {
    const page = list[i]
    if (!page || (!page.forceAnswer && !page.isAnswerSheet)) continue

    let fallbackCounter = 0
    const blocks = Array.isArray(page.blocks) ? page.blocks : []
    for (let j = 0; j < blocks.length; j++) {
      const b = blocks[j]
      if (!isNumberedExerciseBlock(b)) continue
      if (b._srcBlockId && blockNumberMap[b._srcBlockId] != null) {
        blockNumberMap[b.id] = blockNumberMap[b._srcBlockId]
      } else {
        fallbackCounter += 1
        blockNumberMap[b.id] = fallbackCounter
      }
    }
  }

  return blockNumberMap
}
