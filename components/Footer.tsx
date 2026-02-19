import Link from 'next/link'
import { Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react'

interface FooterLink {
  label: string
  href: string
}

const quickLinks: FooterLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Reservations', href: '/reservations' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

const hours: FooterLink[] = [
  { label: 'Mon-Thu: 5pm - 10pm', href: '#' },
  { label: 'Fri-Sat: 5pm - 11pm', href: '#' },
  { label: 'Sun: 4pm - 9pm', href: '#' },
]

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">La Dolce Vita</h3>
            <p className="text-sm text-primary-foreground/80">
              Authentic Italian cuisine inspired by four generations of family recipes, served in the heart of Little
              Italy.
            </p>
            <div className="flex items-center gap-3 text-primary-foreground/80">
              <a href="https://instagram.com" aria-label="Instagram" className="hover:text-primary-foreground">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" aria-label="Facebook" className="hover:text-primary-foreground">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-primary-foreground/80 hover:text-primary-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Hours</h4>
            <ul className="mt-4 space-y-2">
              {hours.map((item) => (
                <li key={item.label} className="text-sm text-primary-foreground/80">
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                247 Mulberry Street, Little Italy, NY
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                (555) 234-5678
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                reservations@ladolcevita.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/20 pt-6 text-center text-xs text-primary-foreground/70">
          © 2024 La Dolce Vita. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
