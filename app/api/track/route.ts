import { NextRequest, NextResponse } from 'next/server'
import { getContent } from '@/cms/store'

// Looks up one shipment by its exact tracking number. The list of shipments
// is never sent to the browser.
export const dynamic = 'force-dynamic'
const hits = new Map<string, number[]>()
const norm = (s: string) => s.toUpperCase().replace(/[^A-Z0-9]/g, '')

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000)
  recent.push(now); hits.set(ip, recent)
  if (recent.length > 20) return NextResponse.json({ error: 'rate_limited' }, { status: 429 })

  const body = await req.json().catch(() => null)
  const number = norm(String(body?.number || '').slice(0, 60))
  if (number.length < 3) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  const s = getContent().tracking.shipments.find((x) => x.number.trim() && norm(x.number) === number)
  if (!s) return NextResponse.json({ error: 'not_found' }, { status: 404 })
  return NextResponse.json({ shipment: { number: s.number, status: s.status, origin: s.origin, destination: s.destination, current: s.current, eta: s.eta, updates: s.updates.filter((u) => u.note || u.date || u.place) } })
}
