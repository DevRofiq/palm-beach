import React from 'react'
import { Star } from 'lucide-react'

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  rating: number
  avatarUrl?: string
}

export function TestimonialCard({ quote, author, role, rating, avatarUrl }: TestimonialCardProps) {
  return (
    <div className="flex flex-col p-8 bg-white rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
      {/* Rating stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-5 h-5 fill-accent text-accent" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-foreground leading-relaxed mb-6 italic">
        "{quote}"
      </p>

      {/* Author info */}
      <div className="flex items-center gap-4 mt-auto">
        {avatarUrl && (
          <img
            src={avatarUrl}
            alt={author}
            className="w-12 h-12 rounded-full object-cover bg-muted"
          />
        )}
        <div>
          <p className="font-semibold text-foreground">{author}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    </div>
  )
}
