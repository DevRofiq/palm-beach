'use client'

import { useState } from 'react'
import { X } from 'lucide-react'

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const gallery = [
    { id: 1, src: '/images/gallery-1.jpg', alt: 'Elegant shutters in modern living room' },
    { id: 2, src: '/images/gallery-2.jpg', alt: 'White plantation shutters' },
    { id: 3, src: '/images/gallery-3.jpg', alt: 'Premium motorized shades' },
    { id: 4, src: '/images/gallery-4.jpg', alt: 'Luxury interior design with window treatments' },
    { id: 5, src: '/images/gallery-5.jpg', alt: 'Coastal home with custom shutters' },
    { id: 6, src: '/images/gallery-6.jpg', alt: 'Contemporary shades in modern office' },
  ]

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
            Our Portfolio
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Beautiful installations from satisfied customers across Palm Beach
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item.src)}
              className="group relative overflow-hidden rounded-xl aspect-square cursor-pointer"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-semibold text-lg">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Close"
            >
              <X size={32} />
            </button>
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  )
}
