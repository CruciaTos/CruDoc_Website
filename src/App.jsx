import { useEffect } from 'react'
import { FEATURES } from './content/features.js'
import { META, SITE } from './content/site.js'
import { FeaturePage, FeaturesIndex } from './pages/Features.jsx'
import Home from './pages/Home.jsx'
import { Credits, Missing, Security, Start } from './pages/Info.jsx'
import { Dental, Homeo, Physio } from './pages/Speciality.jsx'
import { Router, usePath } from './router.jsx'
import { Footer, Nav } from './Shell.jsx'

const PAGES = { '/': Home, '/features': FeaturesIndex, '/for/dental': Dental, '/for/physiotherapy': Physio, '/for/homeopathy': Homeo, '/security': Security, '/start': Start, '/credits': Credits }
// Addresses the earlier site used.
export const MOVED = { '/for/physio': '/for/physiotherapy', '/for/homeo': '/for/homeopathy', '/contact': '/start', '/privacy': SITE.privacy, '/terms': SITE.terms }
export const ROUTES = [...Object.keys(PAGES), ...Object.keys(FEATURES).map((s) => '/features/' + s)]

export function meta(path) {
  if (META[path]) return META[path]
  const f = path.startsWith('/features/') && FEATURES[path.slice(10)]
  return f ? [`${f.name} | CruDoc`, f.lead] : ['Page not found | CruDoc', 'This page isn’t here.']
}

function Page() {
  const path = usePath()
  const slug = path.startsWith('/features/') ? path.slice(10) : ''
  const P = PAGES[path]
  useEffect(() => {
    if (MOVED[path]) { location.replace(MOVED[path]); return }
    const [t, d] = meta(path)
    document.title = t
    document.querySelector('meta[name=description]')?.setAttribute('content', d)
    const c = document.querySelector('link[rel=canonical]')
    if (c) c.href = new URL(c.href).origin + path
  }, [path])
  return <main id="main" tabIndex={-1}><div className="page" key={path}>{P ? <P /> : Object.hasOwn(FEATURES, slug) ? <FeaturePage slug={slug} /> : <Missing />}</div></main>
}

export default function App({ initial }) {
  return <Router initial={initial}><a className="skip" href="#main">Skip to content</a><Nav /><Page /><Footer /></Router>
}
