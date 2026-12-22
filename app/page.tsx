import { EnquirySection } from '@/components/enquiry-section'
import { FlagshipBlueprint } from '@/components/flagship-blueprint'
import { FloatingActions } from '@/components/floating-actions'
import { HeroCarousel } from '@/components/hero-carousel'
import { PackagesSection } from '@/components/packages-section'
import { ProcessSection } from '@/components/process-section'
import { ReviewsSection } from '@/components/reviews-section'
import { ScrollProgress } from '@/components/scroll-progress'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { TrustBar } from '@/components/trust-bar'

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <SiteHeader />
      <main>
        <HeroCarousel />
        <TrustBar />
        <FlagshipBlueprint />
        <PackagesSection />
        <ReviewsSection />
        <ProcessSection />
        <EnquirySection />
      </main>
      <SiteFooter />
      <FloatingActions />
    </div>
  )
}
