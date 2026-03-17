'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface NavbarProps {
  variant?: 'premium' | 'minimal'
}

export function Navbar({ variant = 'premium' }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)

  if (variant === 'minimal') {
    return <MinimalNavbar isOpen={isOpen} setIsOpen={setIsOpen} />
  }

  return <PremiumNavbar />
}

function PremiumNavbar() {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">PB</span>
            </div>
            <span className="font-serif text-xl font-semibold text-foreground hidden sm:inline">
              Palm Beach
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Button className="bg-gradient-to-r from-primary to-primary/80 hover:shadow-lg transition-shadow">
              Get Free Quote
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

function MinimalNavbar({ isOpen, setIsOpen }: { isOpen: boolean; setIsOpen: (open: boolean) => void }) {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">PB</span>
            </div>
            <span className="font-serif text-lg font-semibold text-foreground">
              Palm Beach
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-16 bg-white z-40 md:hidden">
          <div className="flex flex-col space-y-6 p-6">
            <NavLinks onItemClick={() => setIsOpen(false)} />
            <Button className="w-full bg-gradient-to-r from-primary to-primary/80">
              Get Free Quote
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}

function NavLinks({ onItemClick }: { onItemClick?: () => void } = {}) {
  const links = [
    { href: '#services', label: 'Services' },
    { href: '#why-us', label: 'Why Choose Us' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={onItemClick}
          className="text-foreground hover:text-primary transition-colors font-medium"
        >
          {link.label}
        </Link>
      ))}
    </>
  )
}
