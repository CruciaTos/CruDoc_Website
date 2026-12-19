// Scroll parallax using the independent `translate`/`scale` properties, so it never fights other transforms.
const RULES = [
  { sel: '.ph-bg', k: 0.14, scale: 1.3 },
  { sel: '.mainwrap h2', k: 0.06 },
  { sel: '.mainwrap .sec-sub, .mainwrap .eyebrow', k: 0.03 },
]
let ticking = false
function run() {
  ticking = false
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  figures()
  const vh = innerHeight
  for (const r of RULES) {
    document.querySelectorAll(r.sel).forEach((el) => {
      if (r.hero) {
        const t = Math.min(scrollY, vh)
        el.style.translate = `0 ${t * r.k}px`
        if (r.fade) el.style.opacity = Math.max(0, 1 - (t / vh) * r.fade).toFixed(3)
        return
      }
      const b = el.getBoundingClientRect()
      if (b.bottom < -200 || b.top > vh + 200) return
      const off = b.top + b.height / 2 - vh / 2
      // undo our own previous shift so the measurement stays stable
      el.style.translate = `0 ${-off * r.k}px`
      if (r.scale) el.style.scale = r.scale
    })
  }
}
// Scrubbed image parallax (Nova-style): each figure's contents drift against the scroll across the whole pass through the viewport.
// Sets --par (px) on the element, measured from its own untransformed box, so it never feeds back into itself.
function figures() {
  const vh = innerHeight
  document.querySelectorAll('.ph:not(.ph-bg), .fig').forEach((el) => {
    const b = el.getBoundingClientRect()
    if (b.bottom < -100 || b.top > vh + 100) return
    const p = (vh - b.top) / (vh + b.height) // 0 entering at bottom, 1 leaving at top
    el.style.setProperty('--par', ((0.5 - p) * 90).toFixed(1))
  })
}
const tick = () => { if (!ticking) { ticking = true; requestAnimationFrame(run) } }
addEventListener('scroll', tick, { passive: true })
addEventListener('resize', tick)
setInterval(tick, 800) // pick up elements that mount later (route changes, lazy sections)
tick()

// Pause waveform animations that are off-screen (there are ~10 devices on the home page, each with a waveform).
const waveIO = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('paused', !e.isIntersecting)), { rootMargin: '100px' })
setInterval(() => document.querySelectorAll('.wave:not([data-io])').forEach((el) => { el.dataset.io = '1'; waveIO.observe(el) }), 1200)
