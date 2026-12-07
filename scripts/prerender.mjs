/**
 * Writes a ready-made HTML file for every marketing page, with its own title and description, plus
 * sitemap.xml and robots.txt. Runs after `vite build` and the server build of src/entry-server.tsx.
 *
 * Pages are written as dist/<name>.html, which Vercel serves at /<name> because vercel.json sets cleanUrls.
 * dist/app-shell.html keeps the empty page that every other route (dashboards, login, admin) is served from,
 * so signed-in pages never flash marketing content. vercel.json points its fallback at it.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverEntry = join(root, 'dist-server', 'entry-server.js')

const { render, pages, site } = await import(pathToFileURL(serverEntry).href)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender: tag not found in index.html: ${pattern}`)
  return html.replace(pattern, replacement)
}

function pageHtml(page, body) {
  const url = site.url + page.path
  let html = template
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
  html = setTag(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(page.description)}" />`)
  html = setTag(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${esc(url)}" />`)
  html = setTag(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${esc(url)}" />`)
  html = setTag(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(page.title)}" />`)
  html = setTag(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(page.description)}" />`)
  html = setTag(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(page.title)}" />`)
  html = setTag(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(page.description)}" />`)
  html = setTag(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`)
  return html
}

// Silence the "storage unavailable" warning from the auth store, which has no localStorage at build time.
const warn = console.warn
console.warn = (...args) => (String(args[0]).includes('zustand persist') ? undefined : warn(...args))

await writeFile(join(dist, 'app-shell.html'), template)

const list = Object.values(pages)
for (const page of list) {
  const html = pageHtml(page, render(page.path))
  const out = page.path === '/' ? join(dist, 'index.html') : join(dist, `${page.path.slice(1)}.html`)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${page.path}`)
}

const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list
  .filter((p) => p.path !== '/app')
  .map((p) => `  <url><loc>${site.url}${p.path === '/' ? '/' : p.path}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`
await writeFile(join(dist, 'sitemap.xml'), sitemap)
await writeFile(
  join(dist, 'robots.txt'),
  `User-agent: *\nDisallow: /user\nDisallow: /mechanic\nDisallow: /admin\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
)
await rm(join(root, 'dist-server'), { recursive: true, force: true })
console.log(`wrote sitemap.xml and robots.txt for ${site.url}`)
