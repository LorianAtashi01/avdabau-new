'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

const footerLinks = {
  leistungen: [
    { name: 'Tiefbau & Erdarbeiten', href: '/#leistungen' },
    { name: 'Fernwärme-Hausanschlüsse', href: '/#leistungen' },
    { name: 'Kellerabdichtung', href: '/#leistungen' },
    { name: 'Entwässerung & Drainage', href: '/#leistungen' },
    { name: 'Baggerarbeiten', href: '/#leistungen' },
  ],
  unternehmen: [
    { name: 'Über uns', href: '/ueber-uns' },
    { name: 'Referenzen', href: '/projects' },
    { name: 'Kontakt', href: '/contact' },
  ],
  rechtliches: [
    { name: 'Impressum', href: '/impressum' },
    { name: 'Datenschutz', href: '/datenschutz' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      {/* CTA Section */}
      <div className="bg-primary-blue">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                Bereit für Ihr nächstes Projekt?
              </h2>
              <p className="text-white">
                Holen Sie sich noch heute ein unverbindliches Angebot.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/contact"
                className="px-8 py-4 bg-primary-dark text-white font-semibold hover:bg-surface transition-all"
              >
                Angebot anfordern
              </Link>
              <a
                href="tel:+4915233680293"
                className="px-8 py-4 border-2 border-primary-blue text-primary-blue font-semibold hover:bg-primary-blue hover:text-white transition-all text-center"
              >
                +49 152 33680293
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo-white.svg"
                alt="AVDA Bau Logo"
                width={160}
                height={48}
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Ihr verlässlicher Partner für Tiefbau und Erdarbeiten 
              in Ulm und Umgebung.
            </p>
            {/* Address */}
            <div className="text-sm text-gray-400">
              <p>Goethestr. 5</p>
              <p>89160 Dornstadt</p>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-wider">
              Leistungen
            </h4>
            <ul className="space-y-3">
              {footerLinks.leistungen.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 text-sm hover:text-primary-blue transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-wider">
              Unternehmen
            </h4>
            <ul className="space-y-3">
              {footerLinks.unternehmen.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 text-sm hover:text-primary-blue transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 text-sm uppercase tracking-wider">
              Rechtliches
            </h4>
            <ul className="space-y-3">
              {footerLinks.rechtliches.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href} 
                    className="text-gray-400 text-sm hover:text-primary-blue transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} AVDA Bau. Alle Rechte vorbehalten.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
