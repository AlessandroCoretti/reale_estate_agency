import { useState } from 'react'

export default function SearchBar({ value, onSearch }) {
  const [input, setInput] = useState(value ?? '')

  const submit = (e) => {
    e.preventDefault()
    onSearch(input.trim())
  }

  return (
    <form onSubmit={submit} className="flex w-full items-stretch lg:max-w-xs">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Città, zona…"
        className="w-full border border-line bg-cream px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:outline-none"
      />
      <button
        type="submit"
        className="btn-sweep btn-sweep-dark whitespace-nowrap px-5 py-3 text-xs uppercase tracking-[0.15em]"
      >
        <span className="btn-sweep-label">Cerca</span>
      </button>
    </form>
  )
}
