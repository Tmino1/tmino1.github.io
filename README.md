# tmino1.github.io

Personal portfolio site. Vite + React, deployed to GitHub Pages on every push to `main`.

```sh
npm install
npm run dev      # local site with live reload
npm run build    # production build into dist/
npm run lint
```

## Editing content

Everything on the site lives in `content/`. You never need to touch `src/` to change text, photos, posts or dev logs.

```
content/
  site/            site.yaml (name, tagline, contact, hero), photo.jpg, resume PDF
  about.yaml       about paragraphs, profile table, skills
  experience.yaml  jobs and education
  projects/<slug>/
    index.md       front matter (name, summary, tags, specs, links) + the long write-up
    photos/        gallery images, in filename order; captions.yaml maps filename -> caption
    files/         PDFs and other downloads, linked as files/<name>.pdf
    devlog/        one Markdown file per entry
  blog/<date>-<name>/
    index.md       one post, with its images beside it
```

Paths inside YAML and Markdown are relative to the file they're in.

### Projects

`summary` in the front matter is the short text on the Projects page. The Markdown body is the full write-up on the project's own page.

### Dev log entry

`content/projects/<slug>/devlog/2026-12-18-first-walk.md`:

```md
---
title: First full walk through the culvert
date: 2026-12-18
tags: [navigation]
---

What happened, what broke, what's next. Images work: ![](../photos/01-culvert-inspection.jpg)
```

### Blog post

`content/blog/2026-12-20-my-post/index.md`:

```md
---
title: My post
date: 2026-12-20
summary: One line shown in the list.
tags: [robotics]
cover: cover.jpg
project: vision-inspect   # optional, links the post to a project
---

Post body in Markdown.
```

The blog and dev log sections stay hidden on the homepage until there is at least one entry.
