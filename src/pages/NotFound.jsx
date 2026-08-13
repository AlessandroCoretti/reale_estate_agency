import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-heading text-5xl font-light text-ink">404</p>
      <p className="text-ink-soft">La pagina che cerchi non esiste.</p>
      <Link
        to="/"
        className="btn-sweep btn-sweep-dark mt-4 inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.2em]"
      >
        <span className="btn-sweep-label">Torna alla home</span>
      </Link>
    </div>
  )
}
