import React from 'react'

/**
 * Hiển thị phân số chuẩn toán học Tiểu học (tử số ở trên, gạch ngang thẳng hàng, mẫu số ở dưới).
 * Tuyệt đối không dùng dấu gạch chéo "2/3".
 */
export function MathFrac({ n, d, ans = false, blankN = false, blankD = false, show = false, size = '1em', className = '' }) {
  const numContent = blankN
    ? (show ? <span className="ans">{n}</span> : <span className="inline-block min-w-[1.2em] rounded border border-slate-500 px-0.5 text-center leading-tight">&nbsp;</span>)
    : n
  const denContent = blankD
    ? (show ? <span className="ans">{d}</span> : <span className="inline-block min-w-[1.2em] rounded border border-slate-500 px-0.5 text-center leading-tight">&nbsp;</span>)
    : d

  return (
    <span
      className={`inline-flex flex-col items-center justify-center align-middle leading-none ${ans ? 'ans' : ''} ${className}`}
      style={{
        fontSize: size,
        margin: '0 0.14em',
        verticalAlign: 'middle',
      }}
    >
      <span className="px-[0.22em] pb-[0.12em] font-bold leading-[1.08]">{numContent}</span>
      <span
        className="w-full"
        style={{
          borderTop: '1.6px solid currentColor',
          height: 0,
          minWidth: '1.15em',
        }}
      />
      <span className="px-[0.22em] pt-[0.14em] font-bold leading-[1.08]">{denContent}</span>
    </span>
  )
}

export function MathMixed({ w, n, d, ans = false, show = false, size = '1em', className = '' }) {
  return (
    <span className={`inline-flex items-center align-middle ${ans ? 'ans' : ''} ${className}`} style={{ fontSize: size, verticalAlign: 'middle' }}>
      <span className="font-bold leading-none mr-[0.06em]">{w}</span>
      <MathFrac n={n} d={d} ans={ans} show={show} size="0.9em" />
    </span>
  )
}

/**
 * Hiển thị văn bản có nhúng phân số chuẩn dạng [[tử/mẫu]] hoặc hỗn số [[nguyên tử/mẫu]],
 * ví dụ: "bằng [[3/4]] chiều dài", "hỗn số [[2 3/5]]".
 */
export function RichMathText({ text, className = '' }) {
  if (text == null) return null
  const str = String(text)
  if (!str.includes('[[')) return <span className={className}>{str}</span>
  const parts = str.split(/(\[\[(?:\d+\s+)?\d+\/\d+\]\])/g)
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        const mm = part.match(/^\[\[(\d+)\s+(\d+)\/(\d+)\]\]$/)
        if (mm) return <MathMixed key={idx} w={mm[1]} n={mm[2]} d={mm[3]} size="0.96em" />
        const m = part.match(/^\[\[(\d+)\/(\d+)\]\]$/)
        if (m) return <MathFrac key={idx} n={m[1]} d={m[2]} size="0.92em" />
        return <React.Fragment key={idx}>{part}</React.Fragment>
      })}
    </span>
  )
}
