import { useSyncExternalStore } from 'react'
import Lenis from 'lenis'

// "ready" gates entrance animations: false during the preloader and page transitions.
let ready = false
const subs = new Set()
export const setReady = (v) => { if (ready !== v) { ready = v; subs.forEach((f) => f()) } }
export const useReady = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => ready)

export const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null
export function initLenis() {
  if (lenis || reduced()) return lenis
  // same feel as novapharm.com.au: 1.25s expo-out glide per wheel tick
  lenis = new Lenis({ duration: 1.25, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, wheelMultiplier: 1, syncTouch: false })
  const root = document.documentElement
  lenis.on('scroll', ({ velocity }) => root.style.setProperty('--sk', Math.max(-7, Math.min(7, velocity * -0.22)).toFixed(2) + 'deg'))
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf) }
  requestAnimationFrame(raf)
  return lenis
}
export const lock = (on) => { on ? lenis?.stop() : lenis?.start(); document.documentElement.style.overflow = on && !lenis ? 'hidden' : '' }
export const jump = (y = 0) => (lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y))
export const glide = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.3 }) : scrollTo({ top: y, behavior: 'smooth' }))
