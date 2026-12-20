import { useEffect } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { projects } from '../content'
import { formatDay } from '../components/ui/dates'
import {
  ProjectId,
  ProjectLinks,
  ProjectSpecs,
  ProjectStatus,
} from '../components/project/ProjectMeta'
import ProjectGallery from '../components/project/ProjectGallery'
import NotFound from './NotFound'
import './ProjectDetail.css'

function Devlog({ entries }) {
  // a link to one entry (#devlog-<slug>, from the home page) scrolls to it
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  if (!entries.length) return null
  return (
    <section className="devlog">
      <div className="devlog-header">
        <span className="devlog-label">Dev log</span>
        <span>
          {entries.length} {entries.length === 1 ? 'entry' : 'entries'} · newest first
        </span>
      </div>
      <ol className="devlog-list">
        {entries.map(({ slug, title, date, tags, html }) => (
          <li key={slug} id={`devlog-${slug}`} className="devlog-entry">
            <time className="devlog-date" dateTime={date}>
              {formatDay(date)}
            </time>
            <div className="devlog-body">
              <h3>{title}</h3>
              <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
              {tags.length > 0 && (
                <div className="devlog-tags">
                  {tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return <NotFound />

  const { name, html, tags, images, links, status, dates, specs, devlog } = projects[index]
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <article className="project-detail">
      <header className="project-detail-header">
        <div className="project-detail-title">
          <div className="btn-row">
            <Link to="/projects" className="btn">
              ← All projects
            </Link>
          </div>
          <h1>{name}</h1>
        </div>
        <div className="project-detail-meta">
          <ProjectId index={index} />
          <ProjectStatus status={status} />
        </div>
      </header>

      <ProjectGallery images={images} className="project-detail-snapshot" />

      <div className="project-detail-body">
        <div className="project-detail-text">
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
        <div className="project-detail-side">
          <ProjectSpecs specs={specs} tags={tags} dates={dates} />
          <ProjectLinks links={links} />
        </div>
      </div>

      <Devlog entries={devlog} />

      <nav className="project-detail-nav btn-row">
        {prev ? (
          <Link to={`/projects/${prev.slug}`} className="btn">
            ← {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/projects/${next.slug}`} className="btn">
            {next.name} →
          </Link>
        )}
      </nav>
    </article>
  )
}
