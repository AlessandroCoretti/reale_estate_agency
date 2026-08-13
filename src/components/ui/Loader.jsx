export default function Loader({ label = 'Caricamento…', minHeight = '40vh' }) {
  return (
    <div className="flex w-full items-center justify-center" style={{ minHeight }}>
      <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-ink-soft">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
        </span>
        {label}
      </div>
    </div>
  )
}
