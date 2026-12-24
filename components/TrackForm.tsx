'use client'
import { useState } from 'react'
import { Search, Loader2 } from 'lucide-react'

type Shipment = { number: string; status: string; origin: string; destination: string; current: string; eta: string; updates: { date: string; place: string; note: string }[] }

export default function TrackForm({ notFound, initial = '' }: { notFound: string; initial?: string }) {
  const [value, setValue] = useState(initial)
  const [state, setState] = useState<'idle' | 'loading' | 'found' | 'missing' | 'error'>('idle')
  const [s, setS] = useState<Shipment | null>(null)

  const track = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return
    setState('loading')
    try {
      const r = await fetch('/api/track', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ number: value }) })
      const d = await r.json()
      if (r.ok && d.shipment) { setS(d.shipment); setState('found') } else { setS(null); setState(r.status === 429 ? 'error' : 'missing') }
    } catch { setState('error') }
  }
  const done = s && /deliver|livr/i.test(s.status) && !/out for/i.test(s.status)

  return (
    <div>
      <form className="track-form" onSubmit={track}>
        <label htmlFor="track-no" className="sr-only" style={{ position: 'absolute', left: -9999 }}>Tracking number</label>
        <input id="track-no" className="input" placeholder="Enter your tracking number" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" />
        <button type="submit" className="btn btn--primary" disabled={state === 'loading'}>
          {state === 'loading' ? <Loader2 size={16} aria-hidden style={{ animation: 'spin 1s linear infinite' }} /> : <Search size={16} aria-hidden />} Track
        </button>
      </form>
      <div aria-live="polite">
        {state === 'missing' && <p className="track-miss" style={{ marginTop: '1rem' }}>{notFound}</p>}
        {state === 'error' && <p className="track-miss" style={{ marginTop: '1rem' }}>Tracking is not available right now. Please try again in a few minutes.</p>}
        {state === 'found' && s && (
          <div className="track-result">
            <div className="track-head"><b>{s.number}</b>{s.status && <span className={`status${done ? ' status--done' : ''}`}>{s.status}</span>}</div>
            <div className="track-facts">
              {s.origin && <div><small>From</small><span>{s.origin}</span></div>}
              {s.destination && <div><small>To</small><span>{s.destination}</span></div>}
              {s.current && <div><small>Current location</small><span>{s.current}</span></div>}
              {s.eta && <div><small>Expected delivery</small><span>{s.eta}</span></div>}
            </div>
            {s.updates.length > 0 && (
              <ol className="timeline">
                {s.updates.map((u, i) => <li key={i}><small>{[u.date, u.place].filter(Boolean).join(' · ')}</small><p>{u.note}</p></li>)}
              </ol>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
