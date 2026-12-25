import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null
export function initLenis() {
  if (lenis || reduced()) return
  lenis = new Lenis({ duration: 1, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)), anchors: true })
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)
}
export const lock = (on) => { on ? lenis?.stop() : lenis?.start(); document.documentElement.classList.toggle('locked', on) }
// The page may just have changed length, so Lenis measures again before it moves.
export const jump = (y = 0) => { if (lenis) { lenis.resize(); lenis.scrollTo(y, { immediate: true, force: true }) } else scrollTo(0, y) }
export const glide = (y) => (lenis ? lenis.scrollTo(y) : scrollTo(0, y))
export const halt = () => lenis?.reset()

// Calls fn(element) on every scroll or resize frame while the element is near the screen.
export function useScroll(fn) {
  const ref = useRef(null)
  const cb = useRef(fn)
  cb.current = fn
  useEffect(() => {
    const el = ref.current
    let raf = 0, near = false
    const run = () => { raf = 0; cb.current(el) }
    const on = () => { if (near && !raf) raf = requestAnimationFrame(run) }
    const io = new IntersectionObserver(([e]) => { near = e.isIntersecting; if (!raf) raf = requestAnimationFrame(run) }, { rootMargin: '25% 0px' })
    io.observe(el)
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  return ref
}

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
