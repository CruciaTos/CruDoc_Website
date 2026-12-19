import { useEffect, useRef } from 'react'

// Paragraph whose words light up one by one as it scrolls through the viewport.
export default function ScrollWords({ as: Tag = 'p', text, className = '' }) {
  const ref = useRef(null)
  const words = text.split(' ')

  useEffect(() => {
    const el = ref.current
    const spans = [...el.children]
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.82 - r.top) / (r.height * 0.8 + innerHeight * 0.3)))
      const lit = p * spans.length
      spans.forEach((s, i) => { s.style.opacity = Math.min(1, Math.max(0.16, 0.16 + (lit - i))).toFixed(2) })
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])

  return <Tag ref={ref} className={'sw ' + className} aria-label={text}>{words.map((w, i) => <span key={i} aria-hidden="true">{w} </span>)}</Tag>
}
