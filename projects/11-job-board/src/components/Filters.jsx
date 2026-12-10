import { useState } from 'react'
import { JOB_TYPES } from '../lib/jobs.js'

export default function Filters({ q, type, remote, onChange }) {
  const [text, setText] = useState(q)

  function handleSubmit(e) {
    e.preventDefault()
    onChange({ q: text })
  }

  return (
    <form className="filters" onSubmit={handleSubmit} role="search">
      <input
        type="search"
        placeholder="Search title, company or city"
        aria-label="Search jobs"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select aria-label="Job type" value={type} onChange={(e) => onChange({ type: e.target.value })}>
        <option value="">All types</option>
        {JOB_TYPES.map((t) => (
          <option key={t} value={t}>{t}</option>
        ))}
      </select>
      <label className="check">
        <input type="checkbox" checked={remote} onChange={(e) => onChange({ remote: e.target.checked })} />
        Remote only
      </label>
      <button className="btn" type="submit">Search</button>
    </form>
  )
}
