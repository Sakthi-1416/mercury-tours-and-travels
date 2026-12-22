'use client'

import { useEffect, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { site, whatsappUrl } from '@/lib/site'

export function FloatingActions() {
  const [pastHero, setPastHero] = useState(false)
  const [footerVisible, setFooterVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.75)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    const footer = document.querySelector('footer')
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { rootMargin: '0px 0px -48px 0px' },
    )
    if (footer) observer.observe(footer)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      observer.disconnect()
    }
  }, [])

  if (!pastHero) return null

  return (
    <>
      {!footerVisible && (
        <a
          href={whatsappUrl('Hi Mercury Travels, I would like to chat with a trip planner.')}
          target="_blank"
          rel="noopener noreferrer"
          className="panel-enter fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full border border-paper/15 bg-night/90 py-2 pl-3 pr-5 text-sm font-semibold text-paper shadow-[0_18px_40px_-18px_rgba(7,19,21,0.7)] backdrop-blur-md transition-colors duration-200 hover:border-accent hover:text-accent md:inline-flex"
        >
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
          </span>
          Chat with a trip planner
        </a>
      )}

      <div className="panel-enter fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-border bg-background/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <a
          href={site.phoneHref}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-foreground/20 text-sm font-semibold text-foreground"
        >
          <Phone className="size-4" aria-hidden="true" />
          Call now
        </a>
        <a
          href={whatsappUrl('Hi Mercury Travels, I would like to enquire about a tour package.')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-sm font-bold text-accent-foreground"
        >
          <MessageCircle className="size-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </>
  )
}
