import { useEffect, useRef, useState } from 'react'
import { reduced } from '../motion.js'

// Plays a short sequence once when it scrolls into view. Without JavaScript or with reduced motion the final state is shown.
export function useSteps(total, ms = 900) {
  const ref = useRef(null)
  const [n, setN] = useState(total)
  const timer = useRef(0)
  const play = () => {
    clearInterval(timer.current)
    let i = 1
    setN(1)
    timer.current = setInterval(() => { i += 1; setN(i); if (i >= total) clearInterval(timer.current) }, ms)
  }
  useEffect(() => {
    if (reduced()) return
    let started = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && e.intersectionRatio > 0.35 && !started) { started = true; io.disconnect(); play() }
      else if (!started && !e.isIntersecting) setN(1)
    }, { threshold: [0, 0.36] })
    io.observe(ref.current)
    return () => { io.disconnect(); clearInterval(timer.current) }
  }, [])
  return [ref, n, play]
}
export const at = (n, i) => ({ className: 'u-step' + (n > i ? ' in' : '') })
