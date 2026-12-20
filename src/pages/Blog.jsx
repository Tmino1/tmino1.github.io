import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site, posts } from '../content'
import { formatDay } from '../components/ui/dates'
import './Blog.css'

export default function Blog() {
  const [tag, setTag] = useState(null)
  const tags = [...new Set(posts.flatMap((post) => post.tags))].sort()
  const shown = tag ? posts.filter((post) => post.tags.includes(tag)) : posts

  return (
    <div className="blog">
      <h1>Blog</h1>
      {site.blogIntro && <p className="blog-intro">{site.blogIntro}</p>}

      {tags.length > 0 && (
        <div className="btn-row blog-filters">
          <button
            type="button"
            className={`btn${tag === null ? ' is-active' : ''}`}
            onClick={() => setTag(null)}
          >
            All
          </button>
          {tags.map((name) => (
            <button
              key={name}
              type="button"
              className={`btn${tag === name ? ' is-active' : ''}`}
              onClick={() => setTag(name)}
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <div className="spec-sheet">
        <div className="spec-sheet-header">
          <span>Date / Post</span>
          <span>{posts.length ? 'Cover' : ''}</span>
        </div>
        {shown.map(({ slug, title, date, summary, tags: postTags, cover, readingTime }) => (
          <article key={slug} className="blog-row">
            <time className="blog-date" dateTime={date}>
              {formatDay(date)}
            </time>
            <div className="blog-row-body">
              <h2>
                <Link to={`/blog/${slug}`} className="spec-link">
                  {title}
                </Link>
              </h2>
              {summary && <p>{summary}</p>}
              <div className="blog-meta">
                {postTags.map((name) => (
                  <span key={name} className="tag">
                    {name}
                  </span>
                ))}
                <span>{readingTime} min read</span>
              </div>
            </div>
            {cover && <img className="blog-cover" src={cover} alt="" loading="lazy" />}
          </article>
        ))}
        {!posts.length && <p className="blog-empty">No posts yet.</p>}
      </div>
    </div>
  )
}
