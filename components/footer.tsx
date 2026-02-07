'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-bold mb-4">Dr. Maya Reynolds</h3>
            <p className="text-primary-foreground/80 leading-relaxed">
              Compassionate trauma-informed therapy for healing and growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-semibold mb-4 text-sm uppercase tracking-wide">Pages</p>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-accent transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-accent transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link href="/book-now" className="hover:text-accent transition-colors font-semibold">Book Now</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="font-semibold mb-4 text-sm uppercase tracking-wide">Services</p>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-accent transition-colors cursor-pointer">Trauma Therapy</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Anxiety Treatment</li>
              <li className="hover:text-accent transition-colors cursor-pointer">Life Transitions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-semibold mb-4 text-sm uppercase tracking-wide">Contact</p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+1-805-555-0128">(805) 555-0128</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:hello@drmayareynolds.com">hello@drmayareynolds.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Santa Monica, CA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; 2025 Dr. Maya Reynolds, PsyD. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
