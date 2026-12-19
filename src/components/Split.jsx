import { useEffect, useRef, useState } from 'react'
import { useReady } from '../motion.js'

// Headline whose words rise out of a mask when it scrolls into view. "\n" forces a line break.
export default function Split({ as: Tag = 'h2', text, className = '', delay = 0, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const ready = useReady()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  let n = 0
  return (
    <Tag ref={ref} className={'split ' + className + (seen && ready ? ' in' : '')} aria-label={text.replace(/\n/g, ' ')} {...rest}>
      {text.split('\n').map((line, l) => (
        <span key={l} aria-hidden="true">
          {l > 0 && <br />}
          {line.split(' ').map((w) => (
            <span className="w" key={n}><span style={{ '--i': n++, '--d': delay + 's' }}>{w}</span></span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
