import { createContext, useContext, useEffect, useState } from 'react'
import { halt, jump } from './motion.js'

export const clean = (p) => p.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/'

const Path = createContext('/')
export const usePath = () => useContext(Path)

// Client-side routing over plain links: every page also exists as its own HTML file, so links work without this.
export function Router({ initial, children }) {
  const [path, setPath] = useState(initial)

  useEffect(() => {
    const show = (next, hash) => {
      setPath(next)
      requestAnimationFrame(() => {
        const el = hash && document.getElementById(hash.slice(1))
        jump(el ? el.getBoundingClientRect().top + scrollY - 88 : 0)
        if (!hash) document.getElementById('main')?.focus({ preventScroll: true })
      })
    }
    const click = (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return
      const url = new URL(a.href, location.href)
      if (url.origin !== location.origin || /\.\w+$/.test(url.pathname)) return
      const next = clean(url.pathname)
      if (next === clean(location.pathname) && url.hash) return
      e.preventDefault()
      if (next !== clean(location.pathname) || url.hash !== location.hash) history.pushState(null, '', url.pathname + url.search + url.hash)
      show(next, url.hash)
    }
    const pop = () => {
      halt() // an unfinished glide would override the position the browser restores
      setPath(clean(location.pathname))
      requestAnimationFrame(() => { if (document.activeElement === document.body) document.getElementById('main')?.focus({ preventScroll: true }) })
    }
    document.addEventListener('click', click)
    addEventListener('popstate', pop)
    return () => { document.removeEventListener('click', click); removeEventListener('popstate', pop) }
  }, [])

  return <Path.Provider value={path}>{children}</Path.Provider>
}
