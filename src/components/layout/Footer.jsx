import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { client } from '../../lib/sanity'
import { agencyQuery } from '../../lib/queries'

export default function Footer() {
  const [agency, setAgency] = useState(null)

  useEffect(() => {
    client.fetch(agencyQuery).then(setAgency).catch(() => setAgency(null))
  }, [])

  const socials = agency?.socialLinks
    ? Object.entries(agency.socialLinks).filter(([, url]) => url)
    : []

  return (
    <footer className="border-t border-line/70 bg-cream">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-6 py-16 lg:flex-row lg:justify-between lg:px-10">
        <div className="max-w-sm">
          <Link
            to="/"
            className="font-heading text-2xl font-light tracking-wide text-ink"
          >
            {agency?.name ?? 'Agenzia Immobiliare'}
          </Link>
          {agency?.email || agency?.phone ? (
            <p className="mt-4 text-sm text-ink-soft">
              {agency?.email}
              {agency?.email && agency?.phone ? ' · ' : ''}
              {agency?.phone}
            </p>
          ) : null}
        </div>

        <div className="flex gap-16">
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-ink-soft">
              Naviga
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/proprieta" className="text-ink hover:opacity-60">
                  Proprietà
                </Link>
              </li>
              <li>
                <Link to="/chi-siamo" className="text-ink hover:opacity-60">
                  Chi siamo
                </Link>
              </li>
              <li>
                <Link to="/contatti" className="text-ink hover:opacity-60">
                  Contatti
                </Link>
              </li>
            </ul>
          </div>

          {socials.length > 0 ? (
            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-ink-soft">
                Seguici
              </h4>
              <ul className="mt-4 space-y-2 text-sm capitalize">
                {socials.map(([key, url]) =>
                  key === 'whatsapp' ? (
                    <li key={key}>
                      <a
                        href={`https://wa.me/${url.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink hover:opacity-60"
                      >
                        WhatsApp
                      </a>
                    </li>
                  ) : (
                    <li key={key}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink hover:opacity-60"
                      >
                        {key}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      <div className="border-t border-line/70 px-6 py-6 text-xs text-ink-soft lg:px-10">
        © {new Date().getFullYear()} {agency?.name ?? 'Agenzia Immobiliare'}. Tutti i diritti riservati.
      </div>
    </footer>
  )
}
