import { Link } from 'react-router-dom'
import RevealText from '../ui/RevealText'

export default function Hero({ count }) {
  return (
    <section className="flex flex-col items-center gap-10 px-6 pb-16 pt-20 text-center lg:pt-28">
      <RevealText
        as="h1"
        className="max-w-5xl font-heading text-4xl font-light uppercase leading-[1.15] tracking-wide text-ink sm:text-6xl lg:text-7xl"
      >
        Proprietà di prestigio, su misura per te
      </RevealText>

      <Link
        to="/proprieta"
        className="btn-sweep btn-sweep-dark inline-flex items-center gap-2 px-7 py-4 text-xs uppercase tracking-[0.2em]"
      >
        <span className="btn-sweep-label">
          Tutte le nostre proprietà
          {typeof count === 'number' ? ` (${count})` : ''}
        </span>
      </Link>
    </section>
  )
}
