import { Check } from 'lucide-react'

export function WhyChooseUs() {
  const features = [
    {
      title: 'Premium Quality',
      description: 'Luxury materials sourced from top manufacturers for lasting elegance and durability',
    },
    {
      title: 'Expert Craftsmanship',
      description: 'Master installers with years of experience ensure perfection with every project',
    },
    {
      title: 'Custom Design',
      description: 'Personalized solutions tailored to your home\'s unique architecture and your style',
    },
    {
      title: 'Motorization Available',
      description: 'Smart home integration with convenient automated window treatment solutions',
    },
    {
      title: 'Lifetime Warranty',
      description: 'Industry-leading warranty protecting your investment for years to come',
    },
    {
      title: 'Local Expertise',
      description: 'Palm Beach specialists understanding your region\'s climate and design preferences',
    },
  ]

  return (
    <section id="why-us" className="py-24 bg-gradient-to-b from-white to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Why Choose Palm Beach Shutters
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Industry-leading quality and service that sets us apart from the competition
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 bg-white rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex-shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-accent/20">
                  <Check className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
