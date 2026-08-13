import { useScrollReveal } from '../../hooks/useScrollReveal'
import RevealText from '../ui/RevealText'

export default function ContentBlock({ title, text, points = [], image, reverse = false }) {
  const imageRef = useScrollReveal({ y: 0, duration: 1 })
  const textRef = useScrollReveal({ y: 24 })

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
      <div className={reverse ? 'lg:order-2' : ''}>
        <div ref={imageRef} className="aspect-[4/3] overflow-hidden bg-cream-dark">
          <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
      </div>

      <div className={`flex flex-col justify-center gap-6 ${reverse ? 'lg:order-1' : ''}`}>
        <RevealText
          as="h2"
          className="font-heading text-3xl font-light uppercase tracking-wide text-ink sm:text-4xl"
        >
          {title}
        </RevealText>

        <div ref={textRef}>
          <p className="text-ink-soft">{text}</p>

          {points.length > 0 ? (
            <ul className="mt-6 space-y-3 text-sm text-ink-soft">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-ink" />
                  {point}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  )
}
