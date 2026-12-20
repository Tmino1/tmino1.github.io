import { Link, useParams } from 'react-router-dom'
import { getPostBySlug, getProjectBySlug } from '../content'
import { formatDay } from '../components/ui/dates'
import NotFound from './NotFound'
import './Blog.css'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)
  if (!post) return <NotFound />

  const { title, date, summary, tags, cover, readingTime, html, project } = post
  const related = project && getProjectBySlug(project)

  return (
    <article className="post">
      <div className="post-head">
        <div className="btn-row">
          <Link to="/blog" className="btn">
            ← All posts
          </Link>
        </div>
        <p className="post-meta">
          <time dateTime={date}>{formatDay(date)}</time> · {readingTime} min read
          {tags.length > 0 && ` · ${tags.join(', ')}`}
        </p>
        <h1>{title}</h1>
        {summary && <p className="post-summary">{summary}</p>}
      </div>

      {cover && <img className="post-cover" src={cover} alt="" />}

      <div className="post-body">
        <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        {related && (
          <div className="post-related">
            <span>Related project</span>
            <Link to={`/projects/${related.slug}`} className="btn">
              {related.name} →
            </Link>
          </div>
        )}
      </div>
    </article>
  )
}
