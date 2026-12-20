import './ProjectMeta.css'

export function ProjectId({ index }) {
  return <span className="project-id">P-{String(index + 1).padStart(2, '0')}</span>
}

// `status` in content.json must be one of these keys; the color comes from
// the matching .project-status--<key> rule in ProjectMeta.css
const PROJECT_STATUSES = {
  active: 'Active',
  'in-development': 'In Development',
  prototype: 'Prototype',
  research: 'Research',
  testing: 'Testing',
  'public-alpha': 'Public Alpha',
  deployed: 'Deployed',
  maintained: 'Maintained',
  complete: 'Complete',
  paused: 'Paused',
  planned: 'Planned',
  archived: 'Archived',
}

export function ProjectStatus({ status }) {
  return (
    <div className={`project-status project-status--${status}`}>
      {PROJECT_STATUSES[status] ?? status}
    </div>
  )
}

export function ProjectSnapshot({ image, className = '' }) {
  if (!image) {
    return (
      <div className={`project-snapshot project-snapshot--placeholder ${className}`.trim()}>
        Snapshot
      </div>
    )
  }

  return (
    <figure className="project-figure">
      <img
        className={`project-snapshot ${className}`.trim()}
        src={image.src}
        alt={image.caption || ''}
        loading="lazy"
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  )
}

// a link is a bare url, or { href, label } when the default wording is wrong
// for it — a docs site, say, or a page for an earlier revision
const resolveLink = (link, label) =>
  typeof link === 'string' ? { href: link, label } : { label, ...link }

export function ProjectLinks({ links = {}, children }) {
  const github = resolveLink(links.github, 'GitHub')
  const live = resolveLink(links.live, 'Live')
  if (!github.href && !live.href && !children) return null
  return (
    <div className="btn-row project-links">
      {children}
      {[github, live]
        .filter((link) => link.href)
        .map(({ href, label }) => (
          <a key={label} className="btn" href={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        ))}
    </div>
  )
}

export function ProjectSpecs({ specs, tags, dates }) {
  const rows = [
    ...Object.entries(specs ?? {}),
    ...(tags?.length ? [['Stack', tags.join(', ')]] : []),
    ...(dates ? [['Dates', dates]] : []),
  ]
  return (
    <dl className="project-specs">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
