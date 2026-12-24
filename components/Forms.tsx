'use client'
import { useState } from 'react'
import { sendForm } from '@/cms/client'

function useFormState<T extends Record<string, string>>(initial: T) {
  const [form, setForm] = useState(initial)
  const [hp, setHp] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')
  const set = (k: keyof T) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const submit = (kind: string) => async (e: React.FormEvent) => {
    e.preventDefault(); setStatus('sending'); setError('')
    const r = await sendForm(kind, form, hp)
    if (r.ok) { setStatus('sent'); setForm(initial) } else { setStatus('error'); setError(r.message || 'The message could not be sent.') }
  }
  const honeypot = (
    <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden>
      <label>Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
    </div>
  )
  return { form, set, status, error, submit, honeypot }
}

const Err = ({ error, email }: { error: string; email: string }) => (
  <p className="form-error" role="alert">{error}{email && <> You can also email <a href={`mailto:${email}`} style={{ textDecoration: 'underline' }}>{email}</a>.</>}</p>
)

export function ContactForm({ services, success, email }: { services: string[]; success: string; email: string }) {
  const f = useFormState({ name: '', company: '', email: '', phone: '', service: '', message: '' })
  if (f.status === 'sent') return <div className="form-success" role="status">{success}</div>
  return (
    <form className="form" onSubmit={f.submit('contact')}>
      {f.honeypot}
      <div className="form-row">
        <div><label className="label" htmlFor="c-name">Name *</label><input id="c-name" className="input" autoComplete="name" required value={f.form.name} onChange={f.set('name')} /></div>
        <div><label className="label" htmlFor="c-company">Company</label><input id="c-company" className="input" autoComplete="organization" value={f.form.company} onChange={f.set('company')} /></div>
      </div>
      <div className="form-row">
        <div><label className="label" htmlFor="c-email">Email *</label><input id="c-email" type="email" className="input" autoComplete="email" required value={f.form.email} onChange={f.set('email')} /></div>
        <div><label className="label" htmlFor="c-phone">Phone / WhatsApp</label><input id="c-phone" type="tel" className="input" autoComplete="tel" value={f.form.phone} onChange={f.set('phone')} /></div>
      </div>
      <div>
        <label className="label" htmlFor="c-service">Service</label>
        <select id="c-service" className="input" value={f.form.service} onChange={f.set('service')}>
          <option value="">Select a service (optional)</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div><label className="label" htmlFor="c-msg">Message *</label><textarea id="c-msg" className="input" rows={5} required value={f.form.message} onChange={f.set('message')} /></div>
      <button type="submit" className="btn btn--primary" disabled={f.status === 'sending'}>{f.status === 'sending' ? 'Sending…' : 'Send Message'}</button>
      {f.status === 'error' && <Err error={f.error} email={email} />}
    </form>
  )
}

export function QuoteForm({ services, success, initialService, email }: { services: string[]; success: string; initialService: string; email: string }) {
  const f = useFormState({ name: '', company: '', email: '', phone: '', service: services.includes(initialService) ? initialService : '', origin: '', destination: '', cargo: '', weight: '', date: '', message: '' })
  if (f.status === 'sent') return <div className="form-success" role="status">{success}</div>
  return (
    <form className="form" onSubmit={f.submit('quote')}>
      {f.honeypot}
      <div className="form-row">
        <div><label className="label" htmlFor="q-name">Name *</label><input id="q-name" className="input" autoComplete="name" required value={f.form.name} onChange={f.set('name')} /></div>
        <div><label className="label" htmlFor="q-company">Company</label><input id="q-company" className="input" autoComplete="organization" value={f.form.company} onChange={f.set('company')} /></div>
      </div>
      <div className="form-row">
        <div><label className="label" htmlFor="q-email">Email *</label><input id="q-email" type="email" className="input" autoComplete="email" required value={f.form.email} onChange={f.set('email')} /></div>
        <div><label className="label" htmlFor="q-phone">Phone / WhatsApp</label><input id="q-phone" type="tel" className="input" autoComplete="tel" value={f.form.phone} onChange={f.set('phone')} /></div>
      </div>
      <div>
        <label className="label" htmlFor="q-service">Service *</label>
        <select id="q-service" className="input" required value={f.form.service} onChange={f.set('service')}>
          <option value="">Select a service…</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="form-row">
        <div><label className="label" htmlFor="q-from">From *</label><input id="q-from" className="input" required placeholder="City, country" value={f.form.origin} onChange={f.set('origin')} /></div>
        <div><label className="label" htmlFor="q-to">To *</label><input id="q-to" className="input" required placeholder="City, country" value={f.form.destination} onChange={f.set('destination')} /></div>
      </div>
      <div className="form-row">
        <div><label className="label" htmlFor="q-cargo">Type of cargo</label><input id="q-cargo" className="input" placeholder="e.g. 2 pallets of electronics" value={f.form.cargo} onChange={f.set('cargo')} /></div>
        <div><label className="label" htmlFor="q-weight">Weight / volume</label><input id="q-weight" className="input" placeholder="e.g. 1,200 kg or one 20ft container" value={f.form.weight} onChange={f.set('weight')} /></div>
      </div>
      <div><label className="label" htmlFor="q-date">Ready to ship on</label><input id="q-date" className="input" placeholder="e.g. next week, 15 March" value={f.form.date} onChange={f.set('date')} /></div>
      <div><label className="label" htmlFor="q-msg">Other details</label><textarea id="q-msg" className="input" rows={4} value={f.form.message} onChange={f.set('message')} /></div>
      <button type="submit" className="btn btn--primary" disabled={f.status === 'sending'}>{f.status === 'sending' ? 'Sending…' : 'Request My Quote'}</button>
      {f.status === 'error' && <Err error={f.error} email={email} />}
    </form>
  )
}
