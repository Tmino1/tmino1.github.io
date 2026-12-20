import { Link } from 'react-router-dom'
import { site, about, skills, contact, devlog, posts } from '../content'
import { formatDay } from '../components/ui/dates'
import './Home.css'

// the profile table: personal details first, then one row per skill group
const profileRows = [
  ...Object.entries(about.profile),
  ...skills.map(({ group, items }) => [group, items.map(({ name }) => name).join(', ')]),
]

const external = (url) =>
  url.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}

function Hero() {
  const photo = site.photo ? (
    <img className="hero-photo" src={site.photo} alt={site.name} />
  ) : null
  const text = (
    <div className="hero-text">
      {site.status && (
        <span className="hero-kicker">
          {site.location} · {site.status}
        </span>
      )}
      <h1>{site.name}</h1>
      <p className="hero-tagline">{site.tagline}</p>
    </div>
  )

  if (!site.hero?.image) {
    return (
      <section className="hero">
        {text}
        {photo}
      </section>
    )
  }

  return (
    <>
      <section className="hero hero--image">
        <img className="hero-bg" src={site.hero.image} alt="" />
        <div className="hero-shade" aria-hidden="true" />
        {text}
        {photo}
      </section>
      {site.hero.caption && <p className="hero-caption">{site.hero.caption}</p>}
    </>
  )
}

// latest dev log entries and blog posts, side by side; hidden until there are any
function Feed() {
  if (!devlog.length && !posts.length) return null
  return (
    <section>
      <div className="about-header feed-header">
        <span>Latest dev logs</span>
        <span>From the blog</span>
      </div>
      <div className="feed-body">
        <div className="feed-list">
          {devlog.slice(0, 4).map((entry) => (
            <Link
              key={`${entry.project.slug}/${entry.slug}`}
              to={`/projects/${entry.project.slug}#devlog-${entry.slug}`}
              className="feed-row feed-row--log"
            >
              <span className="feed-date">{formatDay(entry.date)}</span>
              <span className="feed-project">{entry.project.name}</span>
              <span className="feed-title">{entry.title}</span>
            </Link>
          ))}
          {!devlog.length && <p className="feed-empty">No dev log entries yet.</p>}
          {devlog.length > 0 && (
            <div className="btn-row feed-more">
              <Link to="/projects" className="btn">
                All projects →
              </Link>
            </div>
          )}
        </div>
        <div className="feed-list">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="feed-row feed-row--post">
              <span className="feed-date">
                {formatDay(post.date)} · {post.readingTime} min read
              </span>
              <span className="feed-title">{post.title}</span>
              {post.summary && <span className="feed-summary">{post.summary}</span>}
            </Link>
          ))}
          {!posts.length && <p className="feed-empty">No posts yet.</p>}
          {posts.length > 0 && (
            <div className="btn-row feed-more">
              <Link to="/blog" className="btn">
                All posts →
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <div className="home">
      <Hero />

      <section>
        <div className="about-header">
          <span>{about.heading}</span>
          <span>Profile</span>
        </div>

        <div className="about-body">
          <div className="about-text">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {about.looking && <p>{about.looking}</p>}
            <div className="btn-row about-links">
              {contact.map(({ label, url }) => (
                <a key={label} href={url} className="btn" {...external(url)}>
                  {label}
                </a>
              ))}
              {site.resume && (
                <a href={site.resume} className="btn" target="_blank" rel="noreferrer">
                  Resume
                </a>
              )}
            </div>
          </div>

          <dl className="about-profile">
            {profileRows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Feed />
    </div>
  )
}
