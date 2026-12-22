'use client'

import { useEffect, useState } from 'react'
import { Menu, MessageCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { site, whatsappUrl } from '@/lib/site'

const NAV_LINKS = [
  { label: 'Kanyakumari', href: '#itinerary' },
  { label: 'Packages', href: '#packages' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeHref, setActiveHref] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.href.slice(1))).filter(
      (section): section is HTMLElement => section !== null,
    )

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const solid = scrolled || menuOpen

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
        solid
          ? 'border-paper/10 bg-night/85 backdrop-blur-md'
          : 'border-transparent bg-transparent [text-shadow:0_1px_12px_rgba(10,26,31,0.6)]',
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <a
          href="#top"
          aria-label="Mercury Travels — back to top"
          className="group inline-flex items-baseline gap-1 font-display text-lg font-extrabold uppercase tracking-[0.12em] text-paper md:text-xl"
        >
          Mercury
          <span
            aria-hidden="true"
            className="size-1.5 -translate-y-0.5 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'true' : undefined}
                className={cn(
                  'relative py-1.5 text-sm font-medium text-paper/75 transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300 hover:text-paper hover:after:scale-x-100',
                  isActive ? 'text-paper after:scale-x-100' : 'after:scale-x-0',
                )}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-night [text-shadow:none] transition-colors duration-200 hover:bg-accent hover:text-accent-foreground sm:inline-flex"
          >
            Plan my trip
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className={cn(
              'grid size-10 place-items-center rounded-full border text-paper transition-colors duration-200 hover:border-accent lg:hidden',
              solid
                ? 'border-paper/25 bg-transparent'
                : 'border-paper/35 bg-night/35 backdrop-blur-md',
            )}
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!menuOpen} className="lg:hidden">
        {menuOpen && (
          <div className="flex max-h-[calc(100svh-4rem)] min-h-[calc(100svh-4rem)] flex-col overflow-y-auto border-t border-paper/10 bg-night px-5 pb-8 pt-4 md:px-8">
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between border-b border-paper/10 py-4 font-display text-2xl font-extrabold uppercase tracking-tight text-paper transition-colors duration-200 hover:text-accent"
                >
                  {link.label}
                  <span className="font-sans text-xs font-semibold tracking-[0.18em] text-paper/55">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </a>
              ))}
            </nav>
            <a
              href={whatsappUrl('Hi Mercury Travels, I would like to plan a custom holiday.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-accent-foreground"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <p className="mt-4 text-center text-xs text-paper/65">
              {site.phoneDisplay} · {site.hours}
            </p>
          </div>
        )}
      </div>
    </header>
  )
}
