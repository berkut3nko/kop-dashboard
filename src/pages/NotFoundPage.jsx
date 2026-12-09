import { Link } from 'react-router'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>404 — Сторінку не знайдено</h1>
      <p>На жаль, такої сторінки не існує.</p>
      <Link to="/" className="not-found-link">
        ← Повернутися на головну
      </Link>
    </div>
  )
}

export default NotFoundPage