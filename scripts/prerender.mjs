// Turns the built app into one finished HTML file per page, so pages load with their content and can be found by search engines.
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { createServer, loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'VITE_')
const url = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '')).replace(/\/+$/, '')
const ALT = 'The CruDoc dashboard under the words "The calm behind a busy clinic."'
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const vite = await createServer({ optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
try {
  const { ROUTES, MOVED, SITE, meta, render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const shell = await readFile('dist/index.html', 'utf8')
  const font = (await readdir('dist/assets')).find((f) => f.startsWith('geist-latin-wght') && f.endsWith('.woff2'))
  const save = async (file, html) => { await mkdir(dirname('dist/' + file), { recursive: true }); await writeFile('dist/' + file, html) }

  const page = (path) => {
    const [title, text] = meta(path)
    const found = ROUTES.includes(path)
    const full = url + (path === '/' ? '/' : path)
    const head = [
      font && `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin>`,
      `<meta property="og:type" content="website"><meta property="og:site_name" content="CruDoc"><meta property="og:locale" content="en_IN">`,
      `<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(text)}">`,
      `<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(text)}">`,
      url && found && `<link rel="canonical" href="${full}"><meta property="og:url" content="${full}"><meta property="og:image" content="${url}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/png"><meta property="og:image:alt" content="${esc(ALT)}"><meta name="twitter:image" content="${url}/og.png"><meta name="twitter:image:alt" content="${esc(ALT)}">`,
      !found && `<meta name="robots" content="noindex">`,
      path === '/' && `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'CruDoc', applicationCategory: 'MedicalApplication', operatingSystem: 'Android, iOS, Windows, Web', description: text, publisher: { '@type': 'Organization', name: SITE.company, email: SITE.email, telephone: SITE.phone } }).replace(/</g, '\\u003c')}</script>`,
    ].filter(Boolean).join('\n')
    return shell
      .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
      .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(text)}">`)
      .replace('<!--head-->', () => head)
      .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-path="${path}">${render(path)}</div>`)
  }
  const pages = Object.fromEntries(ROUTES.map((r) => [r === '/' ? 'index.html' : r.slice(1) + '/index.html', page(r)]))
  for (const [file, html] of Object.entries(pages)) await save(file, html)
  await save('404.html', page('/404'))
  for (const [from, to] of Object.entries(MOVED)) await save(from.slice(1) + '/index.html', `<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>Moved</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">This page has moved</a></html>`)
  await save('robots.txt', `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}`)
  if (url) await save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map((r) => `<url><loc>${url}${r === '/' ? '/' : r}</loc></url>`).join('\n')}\n</urlset>\n`)
  console.log(`${ROUTES.length} pages, 404 and ${Object.keys(MOVED).length} redirects written${url ? '' : '. Set VITE_SITE_URL to add canonical links, the sharing image and a sitemap'}`)
} finally { await vite.close() }
