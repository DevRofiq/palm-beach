'use client'

import { useState, useEffect } from 'react'
import { TestimonialCard } from '@/components/ui/testimonial-card'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  const testimonials = [
    {
      quote: 'The quality of these shutters is exceptional. They completely transformed the look of our home and the installation was flawless.',
      author: 'Sarah Johnson',
      role: 'Homeowner',
      rating: 5,
      avatarUrl: '/images/avatar-1.jpg',
    },
    {
      quote: 'Professional, courteous, and detail-oriented. They worked with us to find the perfect solution for our entire home.',
      author: 'Michael Chen',
      role: 'Luxury Home Owner',
      rating: 5,
      avatarUrl: '/images/avatar-2.jpg',
    },
    {
      quote: 'Best investment in our home. The motorized shades are convenient and they look absolutely stunning.',
      author: 'Jennifer Martinez',
      role: 'Interior Designer',
      rating: 5,
      avatarUrl: '/images/avatar-3.jpg',
    },
    {
      quote: 'Their expertise in matching shutters to our home\'s architecture was remarkable. Highly recommend!',
      author: 'Robert Williams',
      role: 'Homeowner',
      rating: 5,
      avatarUrl: '/images/avatar-4.jpg',
    },
  ]

  useEffect(() => {
    if (!autoPlay) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [autoPlay, testimonials.length])

  const goToIndex = (index: number) => {
    setCurrentIndex(index)
    setAutoPlay(false)
  }

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setAutoPlay(false)
  }

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setAutoPlay(false)
  }

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-white to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            What Our Customers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trusted by hundreds of satisfied homeowners in Palm Beach
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative">
          {/* Carousel */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="max-w-2xl mx-auto px-4">
                    <TestimonialCard
                      quote={testimonial.quote}
                      author={testimonial.author}
                      role={testimonial.role}
                      rating={testimonial.rating}
                      avatarUrl={testimonial.avatarUrl}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 p-2 rounded-full bg-white border border-border hover:bg-muted transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 p-2 rounded-full bg-white border border-border hover:bg-muted transition-colors z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dot Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-primary w-8'
                    : 'bg-border w-3 hover:bg-primary/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
