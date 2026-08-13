import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { IconMenu, IconClose } from '../ui/icons'

const navLinks = [
  { to: '/proprieta', label: 'Proprietà' },
  { to: '/chi-siamo', label: 'Chi siamo' },
  { to: '/contatti', label: 'Contatti' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 lg:px-10">
        <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-ink-soft md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition hover:text-ink ${isActive ? 'text-ink' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/60 font-heading text-sm tracking-wide text-ink md:absolute md:left-1/2 md:-translate-x-1/2"
        >
          AI
        </Link>

        <div className="hidden items-center gap-6 text-xs uppercase tracking-[0.18em] text-ink-soft md:flex">
          <Link to="/contatti" className="transition hover:text-ink">
            Contatto
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Chiudi menu' : 'Apri menu'}
        >
          {open ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {open ? (
        <nav className="flex flex-col gap-1 border-t border-line/70 px-6 py-4 text-sm uppercase tracking-[0.18em] text-ink-soft md:hidden">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-3 transition hover:text-ink ${isActive ? 'text-ink' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
