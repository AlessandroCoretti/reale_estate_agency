import { useState } from 'react'

const inputClass =
  'w-full border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:outline-none'

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: collegare a un servizio di invio reale (es. endpoint serverless + Resend,
    // o un webhook verso Sanity) prima di andare in produzione. Per ora il form
    // non invia nulla: mostra solo uno stato di successo simulato.
    setStatus('sent')
  }

  if (status === 'sent') {
    return (
      <div className="border border-line/70 p-8 text-center">
        <p className="font-heading text-xl font-light text-ink">Messaggio inviato</p>
        <p className="mt-2 text-sm text-ink-soft">
          Ti risponderemo il prima possibile.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input required name="name" type="text" placeholder="Nome e cognome" className={inputClass} />
        <input required name="email" type="email" placeholder="Email" className={inputClass} />
      </div>
      <input name="phone" type="tel" placeholder="Telefono (opzionale)" className={inputClass} />
      <textarea
        required
        name="message"
        rows={5}
        placeholder="Scrivi il tuo messaggio…"
        className={inputClass}
      />
      <button
        type="submit"
        className="btn-sweep btn-sweep-dark inline-flex items-center gap-2 px-7 py-4 text-xs uppercase tracking-[0.2em]"
      >
        <span className="btn-sweep-label">Invia messaggio</span>
      </button>
    </form>
  )
}
