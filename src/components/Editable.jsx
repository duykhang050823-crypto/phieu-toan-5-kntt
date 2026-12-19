import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { RichMathText } from './MathFrac'

// Nhấp đúp để sửa trực tiếp tại chỗ (contentEditable, không làm lệch bố cục).
// Hỗ trợ hiển thị phân số/hỗn số chuẩn dạng [[a/b]] hoặc [[w a/b]] khi không chỉnh sửa.
export default function Editable({ value, onCommit, onChange, placeholder = '', className = '', multiline = false, editable = true, as: Tag = 'span' }) {
  const [editing, setEditing] = useState(false)
  const ref = useRef(null)
  const commitFn = onCommit || onChange
  const rawStr = value != null ? String(value) : ''
  const hasMath = !editing && rawStr.includes('[[')

  useLayoutEffect(() => {
    if (!editing && !hasMath && ref.current) {
      ref.current.textContent = rawStr || placeholder
    }
  }, [rawStr, placeholder, editing, hasMath])

  useEffect(() => {
    if (!editing || !ref.current) return
    ref.current.textContent = rawStr || ''
    ref.current.focus()
    const r = document.createRange()
    r.selectNodeContents(ref.current)
    const s = window.getSelection()
    s.removeAllRanges(); s.addRange(r)
  }, [editing, rawStr])

  const finish = () => {
    let t = (ref.current?.innerText ?? '').replace(/\u00a0/g, ' ')
    t = multiline ? t.trim() : t.replace(/\n+/g, ' ').trim()
    setEditing(false)
    if (t === placeholder && !rawStr) return
    if (t !== rawStr) commitFn?.(t)
  }

  return (
    <Tag
      ref={ref}
      contentEditable={editing}
      suppressContentEditableWarning
      spellCheck={false}
      onDoubleClick={() => editable && !editing && setEditing(true)}
      onBlur={editing ? finish : undefined}
      onKeyDown={(e) => {
        if (!editing) return
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          if (ref.current) ref.current.textContent = rawStr || placeholder
          setEditing(false)
          ref.current?.blur()
        } else if (e.key === 'Enter' && !(multiline && e.shiftKey)) {
          e.preventDefault()
          ref.current?.blur()
        }
      }}
      title={editable ? 'Nhấp đúp để sửa' : undefined}
      className={`editable ${editing ? 'is-editing' : ''} ${multiline ? 'whitespace-pre-wrap' : ''} ${className}`}
    >
      {hasMath ? <RichMathText text={rawStr} /> : undefined}
    </Tag>
  )
}
