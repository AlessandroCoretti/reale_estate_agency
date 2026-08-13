import { useEffect, useState } from 'react'
import { client } from '../lib/sanity'
import { agencyQuery, officesQuery } from '../lib/queries'
import RevealText from '../components/ui/RevealText'
import OfficeCard from '../components/contact/OfficeCard'
import ContactForm from '../components/contact/ContactForm'
import Loader from '../components/ui/Loader'
import Breadcrumb from '../components/ui/Breadcrumb'

export default function Contact() {
  const [agency, setAgency] = useState(null)
  const [offices, setOffices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    Promise.all([client.fetch(agencyQuery), client.fetch(officesQuery)])
      .then(([agencyRes, officesRes]) => {
        if (!active) return
        setAgency(agencyRes)
        setOffices(officesRes)
      })
      .catch(() => {
        if (!active) return
        setAgency(null)
        setOffices([])
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  if (loading) return <Loader minHeight="80vh" />

  return (
    <div>
      <Breadcrumb items={[{ label: 'Contatti' }]} />

      <div className="mx-auto max-w-[1600px] px-6 py-12 lg:px-10">
        <RevealText
          as="h1"
          className="font-heading text-4xl font-light uppercase tracking-wide text-ink sm:text-5xl"
        >
          Contattaci
        </RevealText>

        {agency?.description ? (
          <p className="mt-4 max-w-2xl text-ink-soft">{agency.name}</p>
        ) : null}

        <div className="mt-12 grid grid-cols-1 gap-14 lg:grid-cols-[1fr_1fr]">
          <ContactForm />

          <div className="space-y-6">
            {offices.length > 0 ? (
              offices.map((office, i) => <OfficeCard key={i} office={office} />)
            ) : (
              <p className="text-sm text-ink-soft">
                Nessuna sede pubblicata ancora. Aggiungi una sede dallo Studio Sanity per
                mostrarla qui.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
