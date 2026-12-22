import { site } from '@/lib/site'

const EXPLORE_LINKS = [
  { label: 'Kanyakumari blueprint', href: '#itinerary' },
  { label: 'All packages', href: '#packages' },
  { label: 'Traveller reviews', href: '#reviews' },
  { label: 'Plan a trip', href: '#contact' },
]

const ROUTE_LINKS = [
  { label: 'Kanyakumari Complete · 2N/3D', href: '#package-kk-complete' },
  { label: 'Ooty & Nilgiris · 3N/4D', href: '#package-tn-ooty' },
  { label: 'Bali Honeymoon · 5N/6D', href: '#package-intl-bali' },
  { label: 'Dubai Escape · 4N/5D', href: '#package-intl-dubai' },
]

export function SiteFooter() {
  return (
    <footer className="bg-night-deep text-paper">
      <div className="mx-auto max-w-[1280px] px-5 pb-28 pt-16 md:px-8 md:pb-12 md:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_0.7fr_0.9fr_1fr]">
          <div>
            <a
              href="#top"
              className="inline-flex items-baseline gap-1 font-display text-2xl font-extrabold uppercase tracking-[0.12em] text-paper"
            >
              Mercury
              <span aria-hidden="true" className="size-2 -translate-y-0.5 rounded-full bg-accent" />
            </a>
            <p className="mt-4 max-w-xs text-pretty text-sm leading-relaxed text-paper/60">
              Hand-built holidays from the southern tip of India — Kanyakumari, the Tamil Nadu hills
              and a short list of international escapes we know by heart.
            </p>
          </div>

          <nav aria-label="Explore">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-paper/60">Explore</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-paper/75 transition-colors duration-200 hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Popular routes">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-paper/60">Routes</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm">
              {ROUTE_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-paper/75 transition-colors duration-200 hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-paper/60">
              Nagercoil / Kanyakumari HQ
            </p>
            <address className="mt-4 flex flex-col gap-2.5 text-sm not-italic text-paper/75">
              <span>{site.address}</span>
              <a href={site.phoneHref} className="transition-colors duration-200 hover:text-accent">
                {site.phoneDisplay}
              </a>
              <a href={`mailto:${site.email}`} className="transition-colors duration-200 hover:text-accent">
                {site.email}
              </a>
              <span className="text-paper/65">{site.hours}</span>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mercury Travels. All rights reserved.</p>
          <p>Crafted in Nagercoil with transparent pricing &amp; care.</p>
        </div>
      </div>
    </footer>
  )
}
