import { Link } from 'react-router-dom'
import { projects } from '../content'
import { formatDay } from '../components/ui/dates'
import {
  ProjectId,
  ProjectLinks,
  ProjectSnapshot,
  ProjectSpecs,
  ProjectStatus,
} from '../components/project/ProjectMeta'
import './Projects.css'

export default function Projects() {
  return (
    <div className="projects">
      <h1>Projects</h1>
      <div className="spec-sheet">
        <div className="spec-sheet-header">
          <span>Index / Project</span>
          <span>Specs</span>
        </div>
        {projects.map(({ slug, name, summary, tags, images, links, status, dates, specs, devlog }, i) => (
          <article key={slug} className="spec">
            <ProjectId index={i} />

            <div className="spec-body">
              <h2>
                <Link to={`/projects/${slug}`} className="spec-link">
                  {name}
                  <span className="spec-arrow" aria-hidden="true"> →</span>
                </Link>
              </h2>
              <ProjectStatus status={status} />
              <p>{summary}</p>
              <ProjectLinks links={links}>
                <Link to={`/projects/${slug}`} className="btn">
                  Read more →
                </Link>
              </ProjectLinks>
              {devlog.length > 0 && (
                <span className="project-devlog-count">
                  {devlog.length} dev log {devlog.length === 1 ? 'entry' : 'entries'} · last{' '}
                  {formatDay(devlog[0].date)}
                </span>
              )}
            </div>

            <div className="spec-side">
              <ProjectSnapshot image={images?.[0]} />
              <ProjectSpecs specs={specs} tags={tags} dates={dates} />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
