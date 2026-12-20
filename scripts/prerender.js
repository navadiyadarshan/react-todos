// Runs after `vite build`. Writes one HTML file per page, so search engines and
// link previews get the real title, description and text without running any
// JavaScript. Also writes the sitemap, robots.txt and Netlify redirects.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-ssr')

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: serverDir, emptyOutDir: true, copyPublicDir: false },
})
const { render, getSeo, renderSeo, STATIC_PATHS, CITIES, SITE, CITY_BASE } = await import(
  pathToFileURL(path.join(serverDir, 'entry-server.js')).href
)

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const SEO_BLOCK = /<!--seo-start-->[\s\S]*<!--seo-end-->/
const ROOT = '<div id="root"></div>'
if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html is missing the seo markers or an empty #root')
}

const page = (route) =>
  template
    .replace(SEO_BLOCK, () => renderSeo(getSeo(route)))
    .replace(ROOT, () => `<div id="root" data-path="${route}">${render(route)}</div>`)

const write = async (file, content) => {
  const target = path.join(dist, file)
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, content)
}

// An empty page for offline use and for city names that are not in the list.
await write('app-shell.html', template)
await write('404.html', page('/page-not-found'))
for (const route of STATIC_PATHS) {
  await write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, page(route))
}

const urls = STATIC_PATHS.map((route) => `  <url><loc>${SITE.url}${route}</loc></url>`)
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`)

const aliases = CITIES.flatMap((city) =>
  city.aliases.map((alias) => `${CITY_BASE}/${alias} ${CITY_BASE}/${city.slug} 301`),
)
await write('_redirects', [...aliases, `${CITY_BASE}/* /app-shell.html 200`, ''].join('\n'))

await rm(serverDir, { recursive: true, force: true })
console.log(`Prerendered ${STATIC_PATHS.length} pages, plus 404, sitemap, robots and redirects`)
