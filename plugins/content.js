import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'
import { Marked } from 'marked'

// Reads everything under content/ and serves it to the app as
// `virtual:content`. Text lives in YAML and Markdown files; every other file
// (photos, PDFs) sits next to the text that uses it and is copied to the site.
//
//   content/site/site.yaml           site-wide details, headshot, resume
//   content/about.yaml               About section, profile table, skills
//   content/experience.yaml          education and jobs
//   content/projects/<slug>/index.md project: front matter + long write-up
//     photos/                        gallery images (+ captions.yaml)
//     files/                         PDFs and other attachments
//     devlog/<date>-<name>.md        dev log entries
//   content/blog/<date>-<name>/index.md  (or <date>-<name>.md) blog posts
//
// Paths written in YAML or Markdown are relative to the file they're in.

const VIRTUAL_ID = 'virtual:content'
const RESOLVED_ID = '\0' + VIRTUAL_ID
const TEXT_EXT = /\.(md|ya?ml)$/i
const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
}
const IMAGE_EXT = /\.(jpe?g|png|gif|webp|avif|svg)$/i
const DATE_PREFIX = /^(\d{4}-\d{2}-\d{2})-(.+)$/

const readYaml = (file) => YAML.parse(fs.readFileSync(file, 'utf8')) ?? {}

function readMarkdown(file) {
  const text = fs.readFileSync(file, 'utf8')
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { data: {}, body: text }
  return { data: YAML.parse(match[1]) ?? {}, body: text.slice(match[0].length) }
}

const listFiles = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name)
        return entry.isDirectory() ? listFiles(full) : [full]
      })
    : []

const byName = (a, b) => a.localeCompare(b, undefined, { numeric: true })
const isExternal = (ref) => /^([a-z]+:|\/|#)/i.test(ref)
const formatDate = (value) =>
  value instanceof Date ? value.toISOString().slice(0, 10) : value ? String(value) : ''

export default function content() {
  let root
  let urlToFile = new Map()

  // the web address a content file is served at. site/ files go at the root
  // and project photos go straight under /projects/<slug>/, so the addresses
  // the site has always used (/Travis_Minor_Resume.pdf) keep working
  const urlOf = (file) => {
    const parts = path.relative(root, file).split(path.sep)
    if (parts[0] === 'site') parts.shift()
    else if (parts[0] === 'projects' && parts[2] === 'photos') parts.splice(2, 1)
    return '/' + parts.map(encodeURIComponent).join('/')
  }

  // a path written in a content file, turned into a web address
  const resolve = (fromFile, ref) => {
    if (!ref || isExternal(ref)) return ref
    const [target, hash = ''] = ref.split('#')
    const file = path.resolve(path.dirname(fromFile), decodeURIComponent(target))
    if (!fs.existsSync(file)) {
      console.warn(`[content] ${path.relative(root, fromFile)}: no file at ${ref}`)
      return ref
    }
    return urlOf(file) + (hash ? `#${hash}` : '')
  }

  const render = (fromFile, markdown) => {
    const marked = new Marked({
      walkTokens(token) {
        if (token.type === 'link' || token.type === 'image') {
          token.href = resolve(fromFile, token.href)
        }
      },
    })
    return marked.parse(markdown)
  }

  const readingTime = (body) =>
    Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 220))

  function loadProject(dir) {
    const slug = path.basename(dir)
    const indexFile = path.join(dir, 'index.md')
    const { data, body } = readMarkdown(indexFile)

    const photosDir = path.join(dir, 'photos')
    const captionsFile = path.join(photosDir, 'captions.yaml')
    const captions = fs.existsSync(captionsFile) ? readYaml(captionsFile) : {}
    const found = fs.existsSync(photosDir)
      ? fs.readdirSync(photosDir).filter((f) => IMAGE_EXT.test(f)).sort(byName)
      : []
    // photoOrder, when given, picks the order; any photo it leaves out goes last
    const order = data.photoOrder ?? []
    const photos = [...order.filter((f) => found.includes(f)), ...found.filter((f) => !order.includes(f))]

    const links = Object.fromEntries(
      Object.entries(data.links ?? {}).map(([key, link]) => [
        key,
        typeof link === 'string'
          ? resolve(indexFile, link)
          : { ...link, href: resolve(indexFile, link.href) },
      ]),
    )

    const devlogDir = path.join(dir, 'devlog')
    const devlog = (fs.existsSync(devlogDir) ? fs.readdirSync(devlogDir) : [])
      .filter((f) => f.endsWith('.md'))
      .map((f) => {
        const file = path.join(devlogDir, f)
        const entry = readMarkdown(file)
        const [, prefixDate, name] = f.replace(/\.md$/, '').match(DATE_PREFIX) ?? [null, '', f.replace(/\.md$/, '')]
        return {
          slug: name,
          title: entry.data.title ?? name,
          date: formatDate(entry.data.date ?? prefixDate),
          tags: entry.data.tags ?? [],
          html: render(file, entry.body),
        }
      })
      .sort((a, b) => b.date.localeCompare(a.date))

    return {
      ...data,
      slug,
      photoOrder: undefined,
      oldUrls: undefined,
      links,
      html: render(indexFile, body),
      images: photos.map((f) => ({ src: urlOf(path.join(photosDir, f)), caption: captions[f] ?? '' })),
      devlog,
    }
  }

  function loadPost(file) {
    const isFolder = path.basename(file) === 'index.md'
    const name = isFolder ? path.basename(path.dirname(file)) : path.basename(file, '.md')
    const [, prefixDate, slug] = name.match(DATE_PREFIX) ?? [null, '', name]
    const { data, body } = readMarkdown(file)
    return {
      ...data,
      slug,
      title: data.title ?? slug,
      date: formatDate(data.date ?? prefixDate),
      tags: data.tags ?? [],
      cover: data.cover ? resolve(file, data.cover) : null,
      readingTime: readingTime(body),
      html: render(file, body),
    }
  }

  function load() {
    const siteFile = path.join(root, 'site', 'site.yaml')
    const { contact = [], ...site } = readYaml(siteFile)
    site.photo = resolve(siteFile, site.photo)
    site.resume = resolve(siteFile, site.resume)
    if (site.hero?.image) site.hero = { ...site.hero, image: resolve(siteFile, site.hero.image) }

    const { skills = [], ...about } = readYaml(path.join(root, 'about.yaml'))
    const { education, experience = [] } = readYaml(path.join(root, 'experience.yaml'))

    const projectsDir = path.join(root, 'projects')
    const projects = fs
      .readdirSync(projectsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(projectsDir, entry.name, 'index.md')))
      .map((entry) => loadProject(path.join(projectsDir, entry.name)))

    const blogDir = path.join(root, 'blog')
    const posts = (fs.existsSync(blogDir) ? fs.readdirSync(blogDir, { withFileTypes: true }) : [])
      .map((entry) =>
        entry.isDirectory()
          ? path.join(blogDir, entry.name, 'index.md')
          : entry.name.endsWith('.md') && path.join(blogDir, entry.name),
      )
      .filter((file) => file && fs.existsSync(file))
      .map(loadPost)
      .sort((a, b) => b.date.localeCompare(a.date))

    return { site, contact, about, skills, education, experience, projects, posts }
  }

  // every non-text file under content/, by the address it's served at, plus
  // the extra addresses a project keeps for files that moved (oldUrls)
  function collectAssets() {
    const map = new Map()
    for (const file of listFiles(root)) {
      if (TEXT_EXT.test(file) || path.basename(file).startsWith('.')) continue
      map.set(decodeURIComponent(urlOf(file)), file)
    }
    for (const indexFile of listFiles(path.join(root, 'projects')).filter((f) => path.basename(f) === 'index.md')) {
      const { oldUrls = {} } = readMarkdown(indexFile).data
      for (const [ref, url] of Object.entries(oldUrls)) {
        map.set(url, path.resolve(path.dirname(indexFile), ref))
      }
    }
    return map
  }

  return {
    name: 'content',

    configResolved(config) {
      root = path.resolve(config.root, 'content')
    },

    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
    },

    load(id) {
      if (id !== RESOLVED_ID) return
      for (const file of listFiles(root)) this.addWatchFile(file)
      return `export default ${JSON.stringify(load())}`
    },

    configureServer(server) {
      server.watcher.add(root)
      const refresh = (file) => {
        if (!file.startsWith(root)) return
        urlToFile = collectAssets()
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refresh)
      server.watcher.on('change', refresh)
      server.watcher.on('unlink', refresh)

      urlToFile = collectAssets()
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url ?? '').split('?')[0])
        const file = urlToFile.get(url)
        if (!file) return next()
        res.setHeader('Cache-Control', 'no-cache')
        // browsers refuse to draw an SVG served without its type
        res.setHeader('Content-Type', MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream')
        fs.createReadStream(file).pipe(res)
      })
    },

    generateBundle() {
      for (const [url, file] of collectAssets()) {
        this.emitFile({ type: 'asset', fileName: url.slice(1), source: fs.readFileSync(file) })
      }
    },
  }
}
