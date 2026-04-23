import { FloatingNavbar } from '@/components/layout/floating-navbar'
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider'
import { HeroSection } from '@/components/sections/hero-section'
import { FounderStory } from '@/components/sections/founder-story'
import { OriginSection } from '@/components/sections/origin-section'
import { ProductShowcase } from '@/components/sections/product-showcase'
import { ProcessTimeline } from '@/components/sections/process-timeline'
import { ExportReadiness } from '@/components/sections/export-readiness'
import { GlobalReach3D } from '@/components/sections/global-reach-3d'
import { GalleryGrid } from '@/components/sections/gallery-grid'
import { FAQSection } from '@/components/sections/faq'
import { ContactFooter } from '@/components/sections/contact-footer'
import { siteContent } from '@/lib/content'

export default function Page() {
  return (
    <SmoothScrollProvider>
      <FloatingNavbar sections={siteContent.nav} />

      <main className="min-h-screen bg-[#0b0908] text-white selection:bg-amber-200 selection:text-black">
        <HeroSection content={siteContent.hero} />
        <FounderStory content={siteContent.founder} />
        <OriginSection content={siteContent.origin} />
        <ProductShowcase content={siteContent.products} />
        <ProcessTimeline content={siteContent.process} />
        <ExportReadiness content={siteContent.exportReadiness} />
        <GlobalReach3D content={siteContent.globalReach} />
        <GalleryGrid content={siteContent.gallery} />
        <FAQSection content={siteContent.faq} />
        <ContactFooter content={siteContent.contact} />
      </main>
    </SmoothScrollProvider>
  )
}