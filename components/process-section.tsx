import { PROCESS_STEPS } from '@/lib/site'
import { Reveal } from '@/components/reveal'

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-24 bg-background py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title mt-4 text-foreground">Three steps, one planner.</h2>
          </div>
        </Reveal>

        <ol className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.number}>
              <Reveal delay={i * 100} className="relative border-t border-foreground/15 pt-6">
                <span
                  aria-hidden="true"
                  className="absolute left-0 -top-px h-[2px] w-12 bg-accent-ink"
                />
                <p className="flex items-baseline gap-3">
                  <span className="font-display text-5xl font-extrabold tabular-nums leading-none tracking-tight text-accent-ink">
                    {step.number}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-sea">
                    {step.kicker}
                  </span>
                </p>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-sm text-pretty leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
