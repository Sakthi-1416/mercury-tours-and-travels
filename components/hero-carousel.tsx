'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Compass, Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HERO_DESTINATIONS, formatINR } from '@/lib/site'

const SLIDE_MS = 3800
const COUNT = HERO_DESTINATIONS.length
const SWIPE_THRESHOLD = 48

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [focusWithin, setFocusWithin] = useState(false)
  const [tabHidden, setTabHidden] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [progress, setProgress] = useState(0)
  const [parallaxY, setParallaxY] = useState(0)

  const touchStartX = useRef<number | null>(null)
  const pillStripRef = useRef<HTMLDivElement>(null)
  const pillRefs = useRef<Array<HTMLButtonElement | null>>([])
  const elapsedRef = useRef(0)
  const lastTickRef = useRef<number | null>(null)

  // Keep the active mobile destination pill centered when carousel auto-advances
  useEffect(() => {
    const strip = pillStripRef.current
    const activePill = pillRefs.current[index]
    if (!strip || !activePill) return
    const targetLeft = activePill.offsetLeft - strip.clientWidth / 2 + activePill.clientWidth / 2
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
  }, [index])

  useEffect(() => {
    if (reducedMotion) return
    let rafId = 0
    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const y = window.scrollY
        if (y < window.innerHeight * 1.2) {
          setParallaxY(Math.round(y * 0.2))
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [reducedMotion])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  const autoplaying = !userPaused && !hovering && !focusWithin && !tabHidden && !reducedMotion

  const goTo = useCallback((target: number) => {
    const nextIndex = ((target % COUNT) + COUNT) % COUNT
    elapsedRef.current = 0
    lastTickRef.current = null
    setProgress(0)
    setIndex(nextIndex)
    setCycle((c) => c + 1)
  }, [])

  // Fast, smooth autoplay loop that pauses & resumes cleanly without losing elapsed time
  useEffect(() => {
    if (!autoplaying) {
      lastTickRef.current = null
      return
    }

    let rafId = 0
    const step = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now
      } else {
        const delta = Math.min(now - lastTickRef.current, 100)
        lastTickRef.current = now
        elapsedRef.current += delta
        setProgress(Math.min(elapsedRef.current / SLIDE_MS, 1))

        if (elapsedRef.current >= SLIDE_MS) {
          elapsedRef.current = 0
          lastTickRef.current = now
          setProgress(0)
          setIndex((current) => (current + 1) % COUNT)
          setCycle((c) => c + 1)
          return
        }
      }
      rafId = window.requestAnimationFrame(step)
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [autoplaying, cycle])

  const slide = HERO_DESTINATIONS[index]
  const previews = [1, 2, 3].map((offset) => {
    const slideIndex = (index + offset) % COUNT
    return { destination: HERO_DESTINATIONS[slideIndex], slideIndex }
  })

  const onKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goTo(index - 1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      goTo(index + 1)
    }
  }

  const onTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < SWIPE_THRESHOLD) return
    goTo(delta < 0 ? index + 1 : index - 1)
  }

  const prevIndex = (index - 1 + COUNT) % COUNT
  const nextIndex = (index + 1) % COUNT

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Featured destinations"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovering(true)
      }}
      onPointerLeave={() => setHovering(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocusWithin(false)
        }
      }}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-paper"
    >
      {/* Background slides with snappy crossfade + dynamic zoom + destination ambient glow */}
      <div className="absolute inset-0 -z-10">
        {HERO_DESTINATIONS.map((destination, i) => {
          const isActive = i === index
          const isAdjacent = i === prevIndex || i === nextIndex
          return (
            <div
              key={destination.id}
              aria-hidden="true"
              className={cn(
                'absolute inset-0 transition-opacity duration-[650ms] ease-out motion-reduce:transition-none',
                isActive ? 'opacity-100' : 'opacity-0',
              )}
            >
              <Image
                src={destination.image}
                alt=""
                fill
                priority={i === 0}
                loading={isActive || isAdjacent || i === 0 ? 'eager' : 'lazy'}
                sizes="100vw"
                style={{
                  transform:
                    isActive && !reducedMotion
                      ? `translate3d(0, ${parallaxY}px, 0) scale(${(1.01 + progress * 0.08).toFixed(4)})`
                      : `translate3d(0, ${parallaxY}px, 0) scale(1)`,
                }}
                className="object-cover object-center transition-transform duration-100 ease-linear motion-reduce:transition-none"
              />
            </div>
          )
        })}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(ellipse 60% 55% at 88% 14%, ${slide.glow}, transparent 70%)`,
          }}
          className="absolute inset-0 transition-[background] duration-700"
        />
      </div>

      {/* Main hero layout */}
      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 pb-6 pt-24 sm:pt-28 md:px-8 md:pb-10 md:pt-32">
        <div className="flex flex-1 items-center py-4 sm:py-6 md:py-10">
          <div className="grid w-full grid-cols-1 items-end gap-8 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-10">
            {/* Left: Crisp, professional sans-serif headline & CTA */}
            <div className="min-w-0 max-w-3xl">
              <div
                key={`${slide.id}-${cycle}`}
                className="hero-copy [text-shadow:0_2px_22px_rgba(10,26,31,0.82),0_1px_4px_rgba(10,26,31,0.88)]"
              >
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-paper/20 bg-night/45 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-paper backdrop-blur-md [text-shadow:none]">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {slide.region}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.3rem,10vw,3.75rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-paper lg:text-[clamp(3.6rem,5.8vw,5.25rem)]">
                  {slide.name}
                </h1>

                <p className="mt-4 max-w-xl text-pretty text-[0.95rem] leading-relaxed text-paper sm:text-base md:mt-5 md:text-[1.05rem]">
                  {slide.blurb}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-paper [text-shadow:none]">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-night/48 px-3 py-1.5 backdrop-blur-md">
                    <Compass className="size-3.5 text-accent" aria-hidden="true" />
                    {slide.style}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-night/48 px-3 py-1.5 backdrop-blur-md">
                    <Calendar className="size-3.5 text-accent" aria-hidden="true" />
                    Best {slide.bestSeason}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-7 md:mt-9 [text-shadow:none]">
                  <a
                    href={slide.href}
                    className="group inline-flex max-w-full items-center gap-3 rounded-full bg-accent py-2 pl-5 pr-2 text-xs font-bold uppercase tracking-[0.09em] text-accent-foreground shadow-[0_16px_38px_-12px_rgba(232,155,60,0.65)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#f2a84a] sm:pl-6 sm:text-[13px]"
                  >
                    <span className="truncate">Explore {slide.name}</span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-night text-accent transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </a>
                  <p className="inline-flex items-center gap-1.5 rounded-full bg-night/40 px-3 py-1.5 text-xs font-medium text-paper backdrop-blur-sm sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm sm:backdrop-blur-none sm:[text-shadow:0_2px_14px_rgba(10,26,31,0.75)]">
                    {slide.duration} · from{' '}
                    <span className="font-display text-sm font-bold tabular-nums text-paper sm:text-lg">
                      {formatINR(slide.price)}
                    </span>{' '}
                    <span className="text-paper/80">/ person</span>
                  </p>
                </div>
              </div>

              {/* Mobile horizontal destination pills — auto-centers active pill with fade hint */}
              <div
                ref={pillStripRef}
                className="no-scrollbar -mx-5 mt-7 flex gap-2 overflow-x-auto px-5 pb-1 [mask-image:linear-gradient(to_right,black_88%,transparent)] lg:hidden"
                aria-label="Choose a destination"
              >
                {HERO_DESTINATIONS.map((destination, i) => (
                  <button
                    key={destination.id}
                    ref={(node) => {
                      pillRefs.current[i] = node
                    }}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === index ? 'true' : undefined}
                    className={cn(
                      'shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold whitespace-nowrap backdrop-blur-md transition-colors duration-200',
                      i === index
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-paper/25 bg-night/45 text-paper hover:border-paper/55',
                    )}
                  >
                    {destination.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Upcoming destination queue with live animated progress track */}
            <div className="hidden flex-col gap-3 lg:flex">
              <div className="flex items-center justify-between px-0.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-paper/75">
                  Up next
                </p>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'size-1.5 rounded-full bg-accent',
                      autoplaying && 'animate-pulse',
                    )}
                  />
                  {autoplaying ? 'Fast Auto · 3.8s' : userPaused ? 'Paused' : 'Holding'}
                </span>
              </div>
              {previews.map(({ destination, slideIndex }, queuePos) => (
                <button
                  key={destination.id}
                  type="button"
                  onClick={() => goTo(slideIndex)}
                  className={cn(
                    'group relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-3 text-left backdrop-blur-md transition duration-200 hover:-translate-x-1 hover:border-accent/70 hover:bg-night/70 motion-reduce:transition-none motion-reduce:hover:translate-x-0',
                    queuePos === 0
                      ? 'border-accent/55 bg-night/60 shadow-[0_14px_34px_-18px_rgba(232,155,60,0.45)]'
                      : 'border-paper/12 bg-night/42',
                  )}
                >
                  {queuePos === 0 && (
                    <span
                      aria-hidden="true"
                      style={{ transform: `scaleX(${progress})` }}
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-accent shadow-[0_0_12px_rgba(232,155,60,0.75)] transition-transform duration-75 ease-linear"
                    />
                  )}
                  <span className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={destination.image}
                      alt=""
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-500 group-hover:scale-108 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-paper/65 tabular-nums">
                      <span>{String(slideIndex + 1).padStart(2, '0')} · {destination.region}</span>
                    </span>
                    <span className="mt-1 block font-display text-base font-bold leading-tight tracking-tight text-paper">
                      {destination.name}
                    </span>
                    <span className="mt-1.5 flex items-center gap-2 text-xs font-medium tabular-nums text-accent">
                      <span>{destination.duration} · {formatINR(destination.price)}</span>
                      {queuePos === 0 && (
                        <span className="rounded bg-accent/20 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-accent">
                          Next
                        </span>
                      )}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-paper/45 transition-colors duration-200 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom carousel controls — clean 2-row layout on mobile, single row on desktop */}
        <div className="mt-5 flex flex-col gap-3 border-t border-paper/20 pt-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:pt-6">
          {/* Progress track: full-width top row on mobile, centered middle track on desktop */}
          <div className="order-first flex w-full items-center gap-2 sm:order-2 sm:max-w-md sm:flex-1">
            {HERO_DESTINATIONS.map((destination, i) => {
              const isCurrent = i === index
              const isPast = i < index
              return (
                <button
                  key={destination.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${destination.name}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="group relative flex-1 py-2 outline-none"
                >
                  <span className="relative block h-1 w-full overflow-hidden rounded-full bg-paper/30 transition-colors group-hover:bg-paper/50">
                    <span
                      style={{
                        transform: isCurrent
                          ? `scaleX(${progress})`
                          : isPast
                            ? 'scaleX(1)'
                            : 'scaleX(0)',
                      }}
                      className={cn(
                        'block h-full w-full origin-left rounded-full transition-transform duration-75 ease-linear',
                        isCurrent
                          ? 'bg-accent shadow-[0_0_10px_rgba(232,155,60,0.9)]'
                          : isPast
                            ? 'bg-paper/70'
                            : 'bg-transparent',
                      )}
                    />
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex items-center justify-between sm:contents">
            <div className="flex items-center gap-2 sm:order-1">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                aria-label="Previous destination"
                className="grid size-10 place-items-center rounded-full border border-paper/30 bg-night/40 text-paper backdrop-blur-md transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground sm:size-11"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                aria-label="Next destination"
                className="grid size-10 place-items-center rounded-full border border-paper/30 bg-night/40 text-paper backdrop-blur-md transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground sm:size-11"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setUserPaused((paused) => !paused)}
                aria-label={userPaused ? 'Resume slideshow' : 'Pause slideshow'}
                aria-pressed={userPaused}
                className="ml-1 inline-flex h-10 items-center gap-2 rounded-full border border-paper/28 bg-night/40 px-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-paper backdrop-blur-md transition-colors duration-200 hover:border-accent/65 hover:text-accent sm:h-11"
              >
                {userPaused ? (
                  <>
                    <Play className="size-3.5 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="size-3.5" aria-hidden="true" />
                    <span>Auto</span>
                  </>
                )}
              </button>
            </div>

            <p className="rounded-full bg-night/40 px-3 py-1.5 font-display text-xs font-bold tabular-nums tracking-[0.16em] text-paper backdrop-blur-md sm:order-3 sm:bg-transparent sm:px-0 sm:py-0 sm:text-sm sm:backdrop-blur-none sm:[text-shadow:0_2px_12px_rgba(10,26,31,0.75)]">
              <span>{String(index + 1).padStart(2, '0')}</span>{' '}
              <span className="text-paper/65">/ {String(COUNT).padStart(2, '0')}</span>
            </p>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {`Slide ${index + 1} of ${COUNT}: ${slide.name}, ${slide.region}`}
        </p>
      </div>
    </section>
  )
}
