import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CTAStrip() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-accent opacity-95" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 text-balance">
          Ready to Transform Your Home?
        </h2>
        <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
          Get your free consultation and discover how premium shutters and shades can elevate your space
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-lg h-auto font-semibold"
          >
            <Link href="#contact" className="flex items-center gap-2">
              Get Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg h-auto"
          >
            <Link href="#gallery">View Our Work</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
