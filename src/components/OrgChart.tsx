import { useState } from 'react'
import { useStructures } from '../lib/cms'

export default function OrgChart() {
  const { data: structures } = useStructures()
  const [id, setId] = useState('')
  const s = structures.find((x) => x.id === id) ?? structures[0]
  if (!s) return null
  return (
    <div>
      <div role="group" aria-label="Pilih struktur" className="flex flex-wrap gap-2">
        {structures.map((x) => (
          <button key={x.id} type="button" aria-pressed={s.id === x.id} onClick={() => setId(x.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${s.id === x.id ? 'bg-forest text-white' : 'bg-sage text-forest hover:bg-sage/70'}`}>{x.label}</button>
        ))}
      </div>
      <h3 className="mt-8 font-display text-xl font-semibold text-forest">{s.title}</h3>
      <div className="mt-6 flex flex-col items-center">
        {s.levels.map((level, i) => (
          <div key={i} className="flex w-full flex-col items-center">
            {i > 0 && <span className="h-6 w-px bg-forest/30" aria-hidden="true" />}
            <ul className="flex w-full flex-wrap justify-center gap-3">
              {level.map((r) => (
                <li key={r.role} className="w-full max-w-[17rem] overflow-hidden rounded-2xl bg-white text-center shadow-soft ring-1 ring-forest/10 sm:w-auto sm:min-w-[11rem]">
                  <p className="bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">{r.role}</p>
                  <div className="px-4 py-3">
                    {r.names.map((n) => <p key={n} className="font-semibold text-ink">{n}</p>)}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {s.members && (
          <>
            <span className="h-6 w-px bg-forest/30" aria-hidden="true" />
            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-forest/10">
              <p className="bg-forest px-4 py-2 text-center text-xs font-semibold uppercase tracking-wider text-white">{s.members.title}</p>
              <ul className="divide-y divide-forest/10">
                {s.members.names.map((n) => <li key={n} className="bg-sage-light/60 px-4 py-2 text-center text-sm font-medium text-ink">{n}</li>)}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
