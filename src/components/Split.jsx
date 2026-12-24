import { useEffect, useRef, useState } from 'react'
import { useReady } from '../motion.js'

// Headline whose words slide in when it scrolls into view; lines alternate sides (--s is 1 or -1).
// Lines from the left lead with their last word, so words never bunch up mid-slide. "\n" forces a line break.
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
          {line.split(' ').map((w, k, ws) => (
            <span className="w" key={n}><span style={{ '--i': l % 2 ? n++ : n++ + ws.length - 1 - 2 * k, '--d': delay + 's', '--s': l % 2 ? 1 : -1 }}>{w}</span></span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
