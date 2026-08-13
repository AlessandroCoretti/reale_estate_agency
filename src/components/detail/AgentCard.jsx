import { urlFor } from '../../lib/image'
import { IconPhone, IconMail } from '../ui/icons'

export default function AgentCard({ agent }) {
  return (
    <div className="border border-line/70 p-6">
      <h3 className="font-heading text-lg font-light uppercase tracking-wide text-ink">
        Questa proprietà ti interessa?
      </h3>

      {agent ? (
        <div className="mt-5 flex items-center gap-4">
          {agent.photo ? (
            <img
              src={urlFor(agent.photo).width(120).height(120).fit('crop').url()}
              alt={agent.name}
              className="h-14 w-14 flex-shrink-0 rounded-full object-cover"
            />
          ) : null}
          <div>
            <p className="text-xs uppercase tracking-[0.1em] text-ink-soft">
              Il tuo contatto
            </p>
            <p className="font-medium text-ink">{agent.name}</p>
            {agent.role ? (
              <p className="text-sm text-ink-soft">{agent.role}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="mt-5 space-y-2 text-sm">
        {agent?.phone ? (
          <a
            href={`tel:${agent.phone}`}
            className="flex items-center gap-2 text-ink hover:opacity-70"
          >
            <IconPhone width={16} height={16} /> {agent.phone}
          </a>
        ) : null}
        {agent?.email ? (
          <a
            href={`mailto:${agent.email}`}
            className="flex items-center gap-2 text-ink hover:opacity-70"
          >
            <IconMail width={16} height={16} /> {agent.email}
          </a>
        ) : null}
      </div>

      <a
        href={agent?.email ? `mailto:${agent.email}` : '/contatti'}
        className="btn-sweep btn-sweep-dark mt-6 flex items-center justify-center gap-2 px-6 py-3 text-xs uppercase tracking-[0.2em]"
      >
        <span className="btn-sweep-label">Contatta</span>
      </a>
    </div>
  )
}
