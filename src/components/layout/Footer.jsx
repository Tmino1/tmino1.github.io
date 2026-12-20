import { contact } from '../../content'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        {contact.map(({ label, url }) => (
          <a
            key={label}
            href={url}
            className="btn footer-link"
            target={url.startsWith('http') ? '_blank' : undefined}
            rel={url.startsWith('http') ? 'noreferrer' : undefined}
          >
            {label}
          </a>
        ))}
      </div>
      <p className="footer-copy">© {new Date().getFullYear()}, built with care.</p>
    </footer>
  )
}
