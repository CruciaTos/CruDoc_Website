import { useEffect, useRef, useState } from 'react'

export default function Reveal({ as: Tag = 'div', children }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.2 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return <Tag ref={ref} className={'in' + (shown ? ' show' : '')}>{children}</Tag>
}
