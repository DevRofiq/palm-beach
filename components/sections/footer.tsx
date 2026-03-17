import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-foreground text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-secondary rounded-lg flex items-center justify-center">
                <span className="text-foreground font-bold text-lg">PB</span>
              </div>
              <span className="font-serif text-lg font-semibold">Palm Beach</span>
            </div>
            <p className="text-white/70 mb-6">
              Premium window treatments for discerning homeowners.
            </p>
            <div className="flex gap-4">
              {/* Social links placeholder */}
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                in
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 hover:bg-primary rounded-lg flex items-center justify-center transition-colors">
                ig
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Services</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">Custom Shutters</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">Premium Shades</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">Installation</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">Motorization</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">Testimonials</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white/70 text-sm">Phone</p>
                  <p className="text-white">+1 (561) 555-0123</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white/70 text-sm">Email</p>
                  <p className="text-white">info@palmbeachshutters.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white/70 text-sm">Location</p>
                  <p className="text-white">Palm Beach, FL</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm">
              © {currentYear} Palm Beach Shutters and Shades. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link href="#" className="text-white/70 hover:text-white text-sm transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
