import content from 'virtual:content'

// Everything here comes from the files in content/ (see plugins/content.js).
export const { site, about, skills, education, experience, contact, posts } = content

// projects are listed by their `order` number (lowest first); ones without
// a number go last
export const projects = content.projects.toSorted(
  (a, b) => (a.order ?? Infinity) - (b.order ?? Infinity),
)

// every project's dev log entries in one list, newest first
export const devlog = projects
  .flatMap((project) =>
    project.devlog.map((entry) => ({ ...entry, project: { slug: project.slug, name: project.name } })),
  )
  .sort((a, b) => b.date.localeCompare(a.date))

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug)

export const getPostBySlug = (slug) => posts.find((post) => post.slug === slug)
