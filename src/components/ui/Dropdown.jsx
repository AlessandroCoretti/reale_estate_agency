import { useEffect, useRef, useState } from 'react'
import { IconChevronDown, IconCheck } from './icons'

export default function Dropdown({
  value,
  onChange,
  options,
  placeholder,
  className = '',
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  const selected = options.find((o) => o.value === value)

  useEffect(() => {
    if (!open) return

    const handleClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className={`relative shrink-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 whitespace-nowrap border border-line bg-cream px-3 py-3 text-xs uppercase tracking-[0.1em] text-ink transition hover:border-ink/40 focus:outline-none"
      >
        {selected ? selected.label : placeholder}
        <IconChevronDown
          width={14}
          height={14}
          className={`shrink-0 text-ink-soft transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open ? (
        <ul
          role="listbox"
          className="absolute left-0 top-[calc(100%+6px)] z-30 min-w-full overflow-hidden border border-line bg-cream shadow-[0_12px_30px_-8px_rgba(0,0,0,0.15)]"
        >
          {options.map((option) => (
            <li key={option.value}>
              <button
                type="button"
                role="option"
                aria-selected={option.value === value}
                onClick={() => {
                  onChange(option.value)
                  setOpen(false)
                }}
                className={`flex w-full items-center justify-between gap-3 whitespace-nowrap px-4 py-3 text-left text-xs uppercase tracking-[0.1em] transition hover:bg-cream-dark ${
                  option.value === value ? 'text-ink' : 'text-ink-soft'
                }`}
              >
                {option.label}
                {option.value === value ? (
                  <IconCheck width={13} height={13} className="shrink-0" />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
