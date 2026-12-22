'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Check, MessageCircle, Minus, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'
import {
  FLAGSHIP,
  GROUP_SIZES,
  PICKUP_HUBS,
  STAY_TIERS,
  TRAVEL_MONTHS,
  formatINR,
  whatsappUrl,
} from '@/lib/site'

const TABS = [
  { id: 'days', label: 'Day by day', shortLabel: 'Day by day' },
  { id: 'included', label: 'What’s included', shortLabel: 'Included' },
  { id: 'quote', label: 'Build your quote', shortLabel: 'Quote' },
] as const

type TabId = (typeof TABS)[number]['id']

export function FlagshipBlueprint() {
  const [tab, setTab] = useState<TabId>('days')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const [hubIndex, setHubIndex] = useState(0)
  const [tierIndex, setTierIndex] = useState(0)
  const [groupIndex, setGroupIndex] = useState(0)
  const [monthIndex, setMonthIndex] = useState(0)

  const hub = PICKUP_HUBS[hubIndex]
  const tier = STAY_TIERS[tierIndex]
  const group = GROUP_SIZES[groupIndex]
  const perPerson = tier.price + hub.addOn
  const total = perPerson * group.travelers

  const quoteMessage = `Hi Mercury Travels, please send the quote for ${FLAGSHIP.title} (${FLAGSHIP.duration}). Pickup: ${hub.label}${hub.addOn ? ` (+${formatINR(hub.addOn)}/person)` : ' (included)'}, Stay: ${tier.label}, Travellers: ${group.travelers} (${group.vehicle}), Month: ${TRAVEL_MONTHS[monthIndex]}, Estimated total: ${formatINR(total)}.`

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, position: number) => {
    let next = -1
    if (event.key === 'ArrowRight') next = (position + 1) % TABS.length
    else if (event.key === 'ArrowLeft') next = (position - 1 + TABS.length) % TABS.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = TABS.length - 1
    if (next === -1) return
    event.preventDefault()
    setTab(TABS[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="itinerary" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Flagship blueprint</p>
              <h2 className="section-title mt-4 text-foreground">
                Kanyakumari,
                <br className="hidden sm:block" />{' '}
                <span className="text-sea">end to end.</span>
              </h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                Our signature long weekend: the glass sea bridge, Asia’s largest wooden palace, Western
                Ghats aqueducts and a fort above the ocean — planned to the hour, with room to breathe.
              </p>
            </div>
            <p className="inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-accent-ink/30 bg-accent/12 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-ink opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-accent-ink" />
              </span>
              {FLAGSHIP.urgency}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal variant="scale" delay={80} className="lg:col-span-5 xl:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_56px_-30px_rgba(10,26,31,0.2)] lg:sticky lg:top-24">
              <div className="relative aspect-[4/3]">
                <Image
                  src={FLAGSHIP.image}
                  alt="Sunrise over Vivekananda Rock Memorial at Kanyakumari"
                  fill
                  sizes="(min-width: 1024px) 420px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sea">
                  Kanyakumari · {FLAGSHIP.duration}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight tracking-tight text-foreground">
                  {FLAGSHIP.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {FLAGSHIP.highlights.join(' · ')}
                </p>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-1.5 border-t border-border pt-5">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      From
                    </p>
                    <p className="whitespace-nowrap font-display text-3xl font-semibold tabular-nums tracking-tight text-foreground">
                      {formatINR(FLAGSHIP.price)}
                      <span className="ml-1 whitespace-nowrap font-sans text-xs font-medium tracking-normal text-muted-foreground">
                        / person
                      </span>
                    </p>
                  </div>
                  <p className="pb-1 text-xs whitespace-nowrap text-muted-foreground">
                    {FLAGSHIP.stay}
                  </p>
                </div>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={whatsappUrl(
                      `Hi Mercury Travels, please send me the PDF itinerary for ${FLAGSHIP.title} (${FLAGSHIP.duration}).`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-colors duration-200 hover:bg-sea"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Get itinerary PDF on WhatsApp
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-foreground/20 px-5 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground hover:text-background"
                  >
                    Customise dates
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="up" delay={140} className="lg:col-span-7 xl:col-span-8">
            <div
              role="tablist"
              aria-label="Kanyakumari blueprint details"
              className="grid w-full grid-cols-3 gap-1 rounded-full border border-border bg-card p-1.5 sm:flex sm:w-fit"
            >
              {TABS.map((item, position) => {
                const selected = tab === item.id
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      tabRefs.current[position] = node
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setTab(item.id)}
                    onKeyDown={(event) => onTabKeyDown(event, position)}
                    className={cn(
                      'rounded-full px-2 py-2.5 text-center text-xs font-semibold whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:shrink-0 sm:px-5 sm:text-sm',
                      selected
                        ? 'bg-foreground text-background'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <span className="sm:hidden">{item.shortLabel}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                )
              })}
            </div>

            <div
              key={tab}
              id={`panel-${tab}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              className="panel-enter mt-6 rounded-3xl border border-border bg-card p-6 md:p-8"
            >
              {tab === 'days' && (
                <ol className="flex flex-col">
                  {FLAGSHIP.days.map((day, i) => (
                    <li
                      key={day.number}
                      className={cn(
                        'grid gap-4 sm:grid-cols-[72px_1fr] sm:gap-6',
                        i > 0 && 'mt-6 border-t border-border pt-6',
                      )}
                    >
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                          Day
                        </span>
                        <span className="font-display text-4xl font-semibold tabular-nums leading-none tracking-tight text-accent-ink">
                          {day.number}
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sea">
                          {day.kicker}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                          {day.title}
                        </h3>
                        <ul className="mt-3 flex flex-col gap-2.5">
                          {day.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                            >
                              <span
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-ink"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ))}
                </ol>
              )}

              {tab === 'included' && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                      Included in every booking
                    </h3>
                    <ul className="mt-4 flex flex-col gap-3.5">
                      {FLAGSHIP.inclusions.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                          <span
                            className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sea/10 text-sea"
                            aria-hidden="true"
                          >
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                      Not included
                    </h3>
                    <ul className="mt-4 flex flex-col gap-3.5">
                      {FLAGSHIP.exclusions.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span
                            className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground"
                            aria-hidden="true"
                          >
                            <Minus className="size-3" strokeWidth={3} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {tab === 'quote' && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
                      Shape the trip, see the price
                    </h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Per-person pricing for the same two-night blueprint. Nothing is charged here.
                    </p>
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="quote-hub" className="field-label">
                          Pickup hub
                        </label>
                        <select
                          id="quote-hub"
                          className="field"
                          value={hubIndex}
                          onChange={(event) => setHubIndex(Number(event.target.value))}
                        >
                          {PICKUP_HUBS.map((option, i) => (
                            <option key={option.label} value={i}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {hub.addOn === 0
                            ? 'Included in the price'
                            : `+${formatINR(hub.addOn)} per person`}
                        </p>
                      </div>
                      <div>
                        <label htmlFor="quote-tier" className="field-label">
                          Stay tier
                        </label>
                        <select
                          id="quote-tier"
                          className="field"
                          value={tierIndex}
                          onChange={(event) => setTierIndex(Number(event.target.value))}
                        >
                          {STAY_TIERS.map((option, i) => (
                            <option key={option.label} value={i}>
                              {option.short}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label htmlFor="quote-group" className="field-label">
                          Travellers
                        </label>
                        <select
                          id="quote-group"
                          className="field"
                          value={groupIndex}
                          onChange={(event) => setGroupIndex(Number(event.target.value))}
                        >
                          {GROUP_SIZES.map((option, i) => (
                            <option key={option.travelers} value={i}>
                              {option.travelers} travellers
                            </option>
                          ))}
                        </select>
                        <p className="mt-1.5 text-xs text-muted-foreground">{group.vehicle}</p>
                      </div>
                      <div>
                        <label htmlFor="quote-month" className="field-label">
                          Preferred month
                        </label>
                        <select
                          id="quote-month"
                          className="field"
                          value={monthIndex}
                          onChange={(event) => setMonthIndex(Number(event.target.value))}
                        >
                          {TRAVEL_MONTHS.map((month, i) => (
                            <option key={month} value={i}>
                              {month}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="relative flex flex-col overflow-hidden rounded-2xl bg-night p-6 text-paper">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/15 blur-3xl"
                    />
                    <p className="relative text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
                      Estimated total
                    </p>
                    <p className="relative mt-2 font-display text-5xl font-extrabold tabular-nums tracking-tight text-paper">
                      {formatINR(total)}
                    </p>
                    <p className="mt-1 text-sm text-paper/70">
                      {formatINR(perPerson)} per person · {group.travelers} travellers
                    </p>

                    <dl className="mt-5 flex flex-col gap-2 border-t border-paper/15 pt-5 text-sm">
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-paper/65">{tier.short} stay + cab</dt>
                        <dd className="whitespace-nowrap font-medium text-paper">
                          {formatINR(tier.price)} / pp
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-paper/65">Pickup from {hub.label}</dt>
                        <dd className="whitespace-nowrap font-medium text-paper">
                          {hub.addOn === 0 ? 'Included' : `+${formatINR(hub.addOn)} / pp`}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-paper/65">Departure month</dt>
                        <dd className="font-medium text-paper">{TRAVEL_MONTHS[monthIndex]}</dd>
                      </div>
                    </dl>

                    <a
                      href={whatsappUrl(quoteMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-accent-foreground transition-colors duration-200 hover:bg-accent/90"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Send this quote on WhatsApp
                    </a>
                    <p className="mt-3 text-center text-xs text-paper/70">
                      Free quote · no payment now
                    </p>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
