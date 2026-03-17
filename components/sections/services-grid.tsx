import { ServiceCard } from '@/components/ui/service-card'
import { Blinds, Lightbulb, Shield } from 'lucide-react'

export function ServicesGrid() {
  const services = [
    {
      icon: Blinds,
      title: 'Custom Shutters',
      description: 'Handcrafted plantation shutters with precision engineering for the perfect fit and timeless elegance.',
      imageUrl: '/images/shutters-showcase.jpg',
    },
    {
      icon: Lightbulb,
      title: 'Premium Shades',
      description: 'Motorized roller shades and cellular shades offering superior light control and energy efficiency.',
      imageUrl: '/images/shades-showcase.jpg',
    },
    {
      icon: Shield,
      title: 'Expert Installation',
      description: 'Professional installation by certified technicians ensuring flawless fit and lasting performance.',
      imageUrl: '/images/installation-showcase.jpg',
    },
  ]

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of premium window treatment solutions designed for modern homes
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              imageUrl={service.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
