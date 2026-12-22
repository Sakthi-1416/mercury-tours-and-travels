import { Star } from 'lucide-react'
import { REVIEWS } from '@/lib/site'
import { Reveal } from '@/components/reveal'

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative isolate scroll-mt-24 overflow-hidden bg-night py-20 text-paper md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-0 -z-10 h-80 w-80 rounded-full bg-sea/25 blur-3xl"
      />
      <div className="mx-auto max-w-[1280px] px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow-dark">Traveller stories</p>
              <h2 className="section-title mt-4 text-paper">
                Stories from the <span className="text-accent">road.</span>
              </h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-paper/75">
                Real notes from families, couples and weekend wanderers who let us plan the details.
              </p>
            </div>
            <div className="flex items-center gap-5 rounded-2xl border border-paper/12 bg-paper/[0.04] px-5 py-4 backdrop-blur-sm">
              <p className="font-display text-4xl font-extrabold tabular-nums tracking-tight text-paper">
                4.7/5
              </p>
              <div>
                <div className="flex items-center gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-3.5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mt-1 text-xs leading-snug text-paper/70">
                  Average from 570+
                  <br />
                  traveller reviews
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.name} delay={i * 90} className="h-full">
              <figure className="flex h-full flex-col rounded-3xl border border-paper/12 bg-paper/[0.04] p-6 backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-accent/45 hover:bg-paper/[0.06] motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-7">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="size-3.5 fill-accent text-accent" />
                    ))}
                  </div>
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl leading-none text-accent/55"
                  >
                    “
                  </span>
                </div>
                <span className="sr-only">Rated 5 out of 5</span>
                <blockquote className="mt-4 text-pretty text-[0.975rem] leading-relaxed text-paper/88">
                  {review.quote}
                </blockquote>
                <figcaption className="mt-auto pt-6">
                  <div className="flex items-end justify-between gap-4 border-t border-paper/12 pt-5">
                    <div>
                      <p className="font-display text-base font-semibold tracking-tight text-paper">
                        {review.name}
                      </p>
                      <p className="mt-0.5 text-xs text-paper/65">{review.meta}</p>
                    </div>
                    <p className="pb-0.5 text-right text-[11px] font-bold uppercase tracking-[0.12em] text-accent">
                      {review.trip}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
