'use client'

import { useEffect, useState } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { PACKAGES, PICKUP_HUBS, site, whatsappUrl } from '@/lib/site'
import { Reveal } from '@/components/reveal'

const CONTACT_DETAILS = [
  { icon: MapPin, label: 'Head office', value: site.address },
  { icon: Phone, label: 'Phone / WhatsApp', value: site.phoneDisplay, href: site.phoneHref },
  { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: Clock, label: 'Desk hours', value: site.hours },
]

export function EnquirySection() {
  const [preparedLink, setPreparedLink] = useState<string | null>(null)
  const [selectedRoute, setSelectedRoute] = useState(`${PACKAGES[0].title} (${PACKAGES[0].duration})`)

  useEffect(() => {
    const onSelectRoute = (event: Event) => {
      const value = (event as CustomEvent<string>).detail
      if (typeof value === 'string' && value.length > 0) {
        setSelectedRoute(value)
      }
    }
    window.addEventListener('mercury:select-route', onSelectRoute)
    return () => window.removeEventListener('mercury:select-route', onSelectRoute)
  }, [])

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const route = String(data.get('route') ?? '').trim()
    const hub = String(data.get('hub') ?? '').trim()
    const notes = String(data.get('notes') ?? '').trim()

    const message = [
      `Hi Mercury Travels, I am ${name}${phone ? ` (${phone})` : ''}.`,
      `Interested in: ${route}.`,
      `Pickup city: ${hub}.`,
      notes ? `Notes: ${notes}` : '',
    ]
      .filter(Boolean)
      .join(' ')

    const link = whatsappUrl(message)
    setPreparedLink(link)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="scroll-mt-24 border-t border-border bg-background py-20 md:py-28">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal variant="left">
          <div>
          <p className="eyebrow">Start planning</p>
          <h2 className="section-title mt-4 text-foreground">Tell us where. We’ll build the rest.</h2>
          <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">
            Share your dates and pickup city and a Nagercoil-based planner will reply on WhatsApp —
            usually within the hour.
          </p>

          <ul className="mt-8 flex flex-col gap-5">
            {CONTACT_DETAILS.map((detail) => (
              <li key={detail.label} className="flex items-start gap-4">
                <span
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-card text-sea"
                  aria-hidden="true"
                >
                  <detail.icon className="size-4" />
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {detail.label}
                  </span>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      className="mt-0.5 block text-sm font-medium text-foreground underline-offset-4 hover:text-sea hover:underline"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="mt-0.5 block max-w-xs text-sm font-medium text-foreground">
                      {detail.value}
                    </span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          </div>
        </Reveal>

        <Reveal variant="right" delay={100}>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-[0_24px_56px_-30px_rgba(10,26,31,0.16)] md:p-8">
          <form onSubmit={onSubmit}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="enq-name" className="field-label">
                  Full name
                </label>
                <input
                  id="enq-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="enq-phone" className="field-label">
                  WhatsApp / phone
                </label>
                <input
                  id="enq-phone"
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="+91 98765 43210"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="enq-route" className="field-label">
                  Route or destination
                </label>
                <select
                  id="enq-route"
                  name="route"
                  className="field"
                  value={selectedRoute}
                  onChange={(event) => setSelectedRoute(event.target.value)}
                >
                  {PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={`${pkg.title} (${pkg.duration})`}>
                      {pkg.shortTitle}
                    </option>
                  ))}
                  <option value="Something custom">Something custom</option>
                </select>
              </div>
              <div>
                <label htmlFor="enq-hub" className="field-label">
                  Pickup city
                </label>
                <select id="enq-hub" name="hub" className="field" defaultValue={PICKUP_HUBS[0].label}>
                  {PICKUP_HUBS.map((hub) => (
                    <option key={hub.label} value={hub.label}>
                      {hub.label}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="enq-notes" className="field-label">
                  Notes <span className="normal-case tracking-normal">(optional)</span>
                </label>
                <textarea
                  id="enq-notes"
                  name="notes"
                  rows={4}
                  placeholder="Preferred dates, number of travellers, hotel tier…"
                  className="field resize-y"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-bold text-accent-foreground transition-colors duration-200 hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Send brief on WhatsApp
              </button>
              <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
                Opens WhatsApp with your brief filled in — nothing is sent until you press send
                there.
              </p>
            </div>

            <div role="status" aria-live="polite" className="mt-4">
              {preparedLink && (
                <p className="rounded-2xl border border-sea/25 bg-sea/[0.07] px-4 py-3 text-sm leading-relaxed text-foreground">
                  Your brief is ready in WhatsApp. Press send there and a planner will reply shortly.
                  If nothing opened,{' '}
                  <a
                    href={preparedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-sea underline underline-offset-4"
                  >
                    open it here
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
