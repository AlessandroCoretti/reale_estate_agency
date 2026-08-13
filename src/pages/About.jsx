import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { client } from '../lib/sanity'
import { agencyQuery, activeAgentsQuery } from '../lib/queries'
import { urlFor } from '../lib/image'
import RevealText from '../components/ui/RevealText'
import Loader from '../components/ui/Loader'
import Breadcrumb from '../components/ui/Breadcrumb'
import StatCounter from '../components/about/StatCounter'
import ContentBlock from '../components/about/ContentBlock'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { IconPhone, IconMail } from '../components/ui/icons'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1758613170846-e468188aee84?w=1800&q=75&auto=format&fit=crop'
const WORK_IMAGE =
  'https://images.unsplash.com/photo-1758518730037-a16581a040e8?w=1200&q=75&auto=format&fit=crop'
const NETWORK_IMAGE =
  'https://images.unsplash.com/photo-1590649804407-daf662463c08?w=1200&q=75&auto=format&fit=crop'

const stats = [
  { value: 15, suffix: '+', label: 'Anni di esperienza sul territorio' },
  { value: 500, suffix: '+', label: 'Immobili venduti e affittati' },
  { value: 98, suffix: '%', label: 'Clienti soddisfatti' },
  { value: 4, suffix: '', label: 'Agenti dedicati al tuo progetto' },
]

const workPoints = [
  'Valutazioni immobiliari accurate e trasparenti',
  'Fotografia e presentazione professionale degli immobili',
  'Marketing mirato su più canali',
  'Assistenza in ogni fase della trattativa',
]

const networkPoints = [
  'Notai e consulenti legali',
  'Consulenti del credito e mutui',
  'Architetti e tecnici per perizie',
  'Collaborazioni con agenzie partner sul territorio',
]

export default function About() {
  const [agency, setAgency] = useState(null)
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)
  const heroImageRef = useScrollReveal({ y: 0, duration: 1.1 })

  useEffect(() => {
    let active = true
    Promise.all([client.fetch(agencyQuery), client.fetch(activeAgentsQuery)])
      .then(([agencyRes, agentsRes]) => {
        if (!active) return
        setAgency(agencyRes)
        setAgents(agentsRes)
      })
      .catch(() => {
        if (!active) return
        setAgency(null)
        setAgents([])
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  if (loading) return <Loader minHeight="80vh" />

  return (
    <div>
      <Breadcrumb items={[{ label: 'Chi siamo' }]} />

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 px-6 py-10 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-16">
        <RevealText
          as="h1"
          className="font-heading text-5xl font-light uppercase leading-[1.1] tracking-wide text-ink sm:text-6xl"
        >
          Al fianco di chi cerca casa
        </RevealText>

        <p className="text-ink-soft lg:self-end lg:justify-self-end lg:max-w-md">
          {agency?.name ?? 'La nostra agenzia'} non è solo un&apos;agenzia immobiliare: è un
          punto di riferimento per chi cerca casa e per chi vende, con un approccio fatto di
          ascolto, competenza e attenzione ai dettagli in ogni fase della trattativa.
        </p>
      </div>

      <div className="px-6 lg:px-10">
        <div
          ref={heroImageRef}
          className="mx-auto aspect-[16/9] max-w-[1600px] overflow-hidden bg-cream-dark"
        >
          <img
            src={HERO_IMAGE}
            alt="La nostra comunità"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
        <h2 className="text-center font-heading text-3xl font-light uppercase tracking-wide text-ink sm:text-4xl">
          Numeri chiave
        </h2>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1600px] px-6 py-10 lg:px-10">
        <ContentBlock
          title="Come lavoriamo"
          text="Ogni immobile che presentiamo nasce da un lavoro di selezione, valutazione e cura dei dettagli. Il nostro obiettivo è offrire un servizio trasparente, competente e su misura, dal primo sopralluogo fino al rogito."
          points={workPoints}
          image={WORK_IMAGE}
        />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 py-10 lg:px-10">
        <ContentBlock
          title="Un network di fiducia"
          text="Negli anni abbiamo costruito una rete di collaborazioni solide con notai, consulenti del credito e tecnici del settore, per offrire ai nostri clienti un percorso semplice e sicuro verso il loro prossimo passo."
          points={networkPoints}
          image={NETWORK_IMAGE}
          reverse
        />
      </div>

      {agents.length > 0 ? (
        <div className="mx-auto max-w-[1600px] px-6 py-24 lg:px-10">
          <h2 className="text-center font-heading text-3xl font-light uppercase tracking-wide text-ink sm:text-4xl">
            Il nostro team
          </h2>

          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {agents.map((agent) => (
              <div key={agent.email ?? agent.name} className="text-center">
                {agent.photo ? (
                  <img
                    src={urlFor(agent.photo).width(200).height(200).fit('crop').url()}
                    alt={agent.name}
                    className="mx-auto h-24 w-24 rounded-full object-cover sm:h-28 sm:w-28"
                    loading="lazy"
                  />
                ) : (
                  <div className="mx-auto h-24 w-24 rounded-full bg-cream-dark sm:h-28 sm:w-28" />
                )}
                <h3 className="mt-4 font-heading text-base font-light text-ink">{agent.name}</h3>
                {agent.role ? (
                  <p className="text-xs uppercase tracking-[0.1em] text-ink-soft">
                    {agent.role}
                  </p>
                ) : null}

                <div className="mt-2 flex items-center justify-center gap-3 text-sm text-ink-soft">
                  {agent.phone ? (
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex items-center gap-1 hover:text-ink"
                    >
                      <IconPhone width={13} height={13} />
                    </a>
                  ) : null}
                  {agent.email ? (
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-1 hover:text-ink"
                    >
                      <IconMail width={13} height={13} />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="mx-auto flex max-w-[1600px] justify-center px-6 pb-24 lg:px-10">
        <Link
          to="/contatti"
          className="btn-sweep btn-sweep-dark inline-flex items-center gap-2 px-7 py-4 text-xs uppercase tracking-[0.2em]"
        >
          <span className="btn-sweep-label">Contattaci</span>
        </Link>
      </div>
    </div>
  )
}
