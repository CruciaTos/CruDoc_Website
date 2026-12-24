import { useEffect, useRef, useState } from 'react'
import { useReady } from '../motion.js'

// Fades and lifts its content into place when scrolled into view. `kind="left"`/`"right"` slides it in from that side, `"sides"` slides its children in from both, `"clip"` wipes it in.
export default function Reveal({ as: Tag = 'div', delay = 0, kind = '', className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const ready = useReady()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.15 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={'rv ' + kind + ' ' + className + (seen && ready ? ' in' : '')} style={{ '--d': delay + 's', ...style }} {...rest}>
      {children}
    </Tag>
  )
}
