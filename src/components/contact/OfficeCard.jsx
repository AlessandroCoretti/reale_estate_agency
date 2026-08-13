import { IconPin, IconPhone, IconMail } from '../ui/icons'

export default function OfficeCard({ office }) {
  return (
    <div className="border border-line/70 p-6">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-heading text-lg font-light uppercase tracking-wide text-ink">
          {office.name}
        </h3>
        {office.isMainOffice ? (
          <span className="text-[10px] uppercase tracking-[0.15em] text-ink-soft">
            Sede principale
          </span>
        ) : null}
      </div>

      {office.address ? (
        <p className="mt-4 flex items-start gap-2 text-sm text-ink-soft">
          <IconPin width={16} height={16} className="mt-0.5 flex-shrink-0" />
          {[office.address.street, office.address.postalCode, office.address.city]
            .filter(Boolean)
            .join(', ')}
        </p>
      ) : null}

      {office.phone ? (
        <a
          href={`tel:${office.phone}`}
          className="mt-2 flex items-center gap-2 text-sm text-ink hover:opacity-70"
        >
          <IconPhone width={16} height={16} /> {office.phone}
        </a>
      ) : null}

      {office.email ? (
        <a
          href={`mailto:${office.email}`}
          className="mt-2 flex items-center gap-2 text-sm text-ink hover:opacity-70"
        >
          <IconMail width={16} height={16} /> {office.email}
        </a>
      ) : null}

      {office.openingHours?.length ? (
        <div className="mt-4 space-y-1 border-t border-line/70 pt-4 text-sm text-ink-soft">
          {office.openingHours.map((slot, i) => (
            <div key={i} className="flex justify-between gap-4">
              <span>{slot.days}</span>
              <span>{slot.hours}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}
