import { Link } from 'react-router-dom'

export default function Breadcrumb({ items = [] }) {
  return (
    <div className="mx-auto max-w-[1600px] px-6 pt-8 text-xs uppercase tracking-[0.1em] text-ink-soft lg:px-10">
      <Link to="/" className="hover:text-ink">
        Home
      </Link>
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <span key={item.label}>
            {' '}
            / {isLast || !item.to ? (
              <span className="text-ink">{item.label}</span>
            ) : (
              <Link to={item.to} className="hover:text-ink">
                {item.label}
              </Link>
            )}
          </span>
        )
      })}
    </div>
  )
}
