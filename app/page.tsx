import { Navbar } from '@/components/navigation/navbar'
import { HeroSection } from '@/components/sections/hero-section'
import { ServicesGrid } from '@/components/sections/services-grid'
import { WhyChooseUs } from '@/components/sections/why-choose-us'
import { GallerySection } from '@/components/sections/gallery-section'
import { TestimonialsSlider } from '@/components/sections/testimonials-slider'
import { CTAStrip } from '@/components/sections/cta-strip'
import { Footer } from '@/components/sections/footer'

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* Navigation - Premium variant (can be changed to 'minimal') */}
      <Navbar variant="premium" />

      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesGrid />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Gallery */}
      <GallerySection />

      {/* Testimonials */}
      <TestimonialsSlider />

      {/* Call to Action Strip */}
      <CTAStrip />

      {/* Footer */}
      <Footer />
    </main>
  )
}
