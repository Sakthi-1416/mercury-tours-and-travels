'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowUpRight, MessageCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'
import {
  PACKAGES,
  PACKAGE_CATEGORIES,
  formatINR,
  whatsappUrl,
  type PackageCategory,
  type TourPackage,
} from '@/lib/site'

type Filter = 'All' | PackageCategory

export function PackagesSection() {
  const [filter, setFilter] = useState<Filter>('All')
  const [selected, setSelected] = useState<TourPackage | null>(null)

  const visible = useMemo(
    () => (filter === 'All' ? PACKAGES : PACKAGES.filter((pkg) => pkg.category === filter)),
    [filter],
  )

  return (
    <section
      id="packages"
      className="scroll-mt-24 border-y border-border bg-secondary/60 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Routes &amp; escapes</p>
              <h2 className="section-title mt-4 text-foreground">Pick a route. We handle the rest.</h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                Transparent per-person pricing across Kanyakumari, the Tamil Nadu hills and the
                international routes our travellers ask for most.
              </p>
            </div>
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Showing <span className="font-semibold text-foreground">{visible.length}</span> of{' '}
              {PACKAGES.length} routes
            </p>
          </div>
        </Reveal>

        <div
          role="group"
          aria-label="Filter routes by region"
          className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [mask-image:linear-gradient(to_right,black_88%,transparent)] md:mx-0 md:flex-wrap md:px-0 md:[mask-image:none]"
        >
          {PACKAGE_CATEGORIES.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                aria-pressed={active}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary',
                  active
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-card text-muted-foreground hover:border-foreground/40 hover:text-foreground',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((pkg, idx) => (
            <Reveal key={pkg.id} variant="up" delay={(idx % 3) * 80} className="h-full">
              <article
                id={`package-${pkg.id}`}
                className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-sea/45 hover:shadow-[0_28px_55px_-30px_rgba(10,26,31,0.32)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={pkg.image}
                  alt={pkg.title}
                  fill
                  sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute left-4 top-4 rounded-full bg-night/75 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-paper backdrop-blur-md">
                  {pkg.urgency}
                </span>
                <span className="absolute bottom-3 right-3 rounded-full bg-paper/92 px-3 py-1 text-[11px] font-bold tracking-[0.04em] text-night backdrop-blur-sm">
                  {pkg.duration}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-sea">
                  {pkg.category} · {pkg.duration}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold leading-tight tracking-tight text-foreground">
                  {pkg.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pkg.highlights.join(' · ')}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-4 border-t border-border pt-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                        From
                      </p>
                      <p className="whitespace-nowrap font-display text-2xl font-semibold tabular-nums tracking-tight text-foreground">
                        {formatINR(pkg.price)}
                        <span className="ml-1 font-sans text-xs font-medium tracking-normal text-muted-foreground">
                          / person
                        </span>
                      </p>
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelected(pkg)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-colors duration-200 hover:bg-sea focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                      >
                        Itinerary
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </button>
                      <a
                        href={whatsappUrl(
                          `Hi Mercury Travels, please send details for ${pkg.title} (${pkg.duration}, ${formatINR(pkg.price)}/person).`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${pkg.title} on WhatsApp`}
                        className="grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null)
        }}
      >
        {selected && (
          <Dialog.Portal>
            <Dialog.Backdrop className="dialog-backdrop fixed inset-0 z-[70] bg-night/70 backdrop-blur-sm" />
            <Dialog.Popup
              style={{ translate: '-50% -50%' }}
              className="dialog-popup fixed left-1/2 top-1/2 z-[80] max-h-[min(88svh,860px)] w-[calc(100vw-2rem)] max-w-2xl overflow-y-auto rounded-3xl border border-border bg-background shadow-[0_40px_80px_-24px_rgba(7,19,21,0.55)] outline-none"
            >
              <div className="relative h-44 md:h-56">
                <Image
                  src={selected.image}
                  alt={selected.title}
                  fill
                  sizes="(min-width: 768px) 672px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/25 to-night/10" />
                <Dialog.Close
                  aria-label="Close itinerary"
                  className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-night/70 text-paper backdrop-blur-md transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </Dialog.Close>
                <span className="absolute bottom-4 left-5 rounded-full bg-paper/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-night md:left-8">
                  {selected.category} · {selected.duration}
                </span>
              </div>

              <div className="p-6 md:p-8">
                <Dialog.Title className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-4xl">
                  {selected.title}
                </Dialog.Title>
                <Dialog.Description className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  A hand-built route with private cab, verified stays and a planner on WhatsApp from
                  pickup to drop-off.
                </Dialog.Description>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selected.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground/80"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <h4 className="mt-8 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  Day by day
                </h4>
                <ol className="mt-3 flex flex-col gap-3">
                  {selected.days.map((day, i) => (
                    <li
                      key={day}
                      className="flex gap-4 rounded-2xl border border-border bg-card p-4"
                    >
                      <span className="font-display text-lg font-semibold tabular-nums leading-none tracking-tight text-accent-ink">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm leading-relaxed text-foreground/85">
                        {day.replace(/^Day \d+:\s*/, '')}
                      </span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-col gap-5 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                      From
                    </p>
                    <p className="font-display text-3xl font-semibold tabular-nums tracking-tight text-foreground">
                      {formatINR(selected.price)}
                      <span className="ml-1.5 font-sans text-xs font-medium tracking-normal text-muted-foreground">
                        / person
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={whatsappUrl(
                        `Hi Mercury Travels, please send the full PDF itinerary for ${selected.title} (${selected.duration}, starting at ${formatINR(selected.price)}/person).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-bold text-accent-foreground transition-colors duration-200 hover:bg-accent/90"
                    >
                      <MessageCircle className="size-4" aria-hidden="true" />
                      WhatsApp PDF
                    </a>
                    <a
                      href="#contact"
                      onClick={() => {
                        const value = `${selected.title} (${selected.duration})`
                        window.dispatchEvent(
                          new CustomEvent('mercury:select-route', { detail: value }),
                        )
                        setSelected(null)
                      }}
                      className="inline-flex h-11 items-center gap-1.5 rounded-full border border-foreground/20 px-5 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground hover:text-background"
                    >
                      Enquire
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </section>
  )
}
