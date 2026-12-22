import { TRUST_STATS } from '@/lib/site'
import { Reveal } from '@/components/reveal'

export function TrustBar() {
  return (
    <section aria-label="Why travellers book with Mercury" className="border-b border-border bg-card">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:gap-x-8 md:grid-cols-4 md:px-8 md:py-12">
        {TRUST_STATS.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 70}>
            <div className="relative border-t border-border pt-4">
              <span
                aria-hidden="true"
                className="absolute left-0 -top-px h-[2px] w-8 bg-sea"
              />
              <p className="font-display text-3xl font-extrabold tabular-nums tracking-tight text-foreground md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 max-w-[15rem] text-sm leading-snug text-muted-foreground">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
