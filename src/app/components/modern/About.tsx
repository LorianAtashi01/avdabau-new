'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const stats = [
  { value: '200+', label: 'Erfolgreiche Projekte' },
  { value: '10+', label: 'Jahre Erfahrung' },
  { value: '50+', label: 'Zufriedene Kunden' },
  { value: '100%', label: 'Kundenzufriedenheit' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="ueber-uns" className="relative bg-primary-dark overflow-hidden" ref={ref}>
      {/* Left Column - Full Height Image (absolute positioned) */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="hidden lg:block absolute inset-y-0 left-0 w-1/2"
      >
        <Image
          src="/PHOTO-2025-11-09-15-19-29.jpg"
          alt="AVDA Bau - Qualität auf der Baustelle"
          fill
          className="object-cover"
        />
        {/* Dark overlay like hero */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/30 via-primary-dark/70 to-primary-dark" />
      </motion.div>

      {/* Mobile Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
        className="lg:hidden relative h-[300px]"
      >
        <Image
          src="/PHOTO-2025-11-09-15-19-29.jpg"
          alt="AVDA Bau - Qualität auf der Baustelle"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/30 via-primary-dark/50 to-primary-dark" />
      </motion.div>

      {/* Right Column - Title & Content */}
      <div className="lg:ml-[50%]">
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="py-16 lg:py-24 px-6 sm:px-8 lg:px-16 max-w-2xl"
        >
            {/* Section Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-0.5 bg-primary-blue" />
                <span className="text-primary-blue font-semibold uppercase tracking-[0.2em] text-sm">
                  Über uns
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                Ein Team von zuverlässigen und
                <br />
                <span className="text-primary-blue">erfahrenen Bauexperten</span>
              </h2>
            </div>

            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              AVDA BAU ist Ihr Partner für Tiefbau und Erdarbeiten in Ulm und Umgebung. 
              Mit fundierter Baupraxis und moderner Technik setzen wir Ihre Projekte 
              zuverlässig um.
            </p>
            
            <p className="text-gray-500 mb-8 leading-relaxed">
              Unser Schwerpunkt liegt im Tiefbau – darunter Hausanschlüsse für Fernwärme, 
              Kellerabdichtungen im Außenbereich, Entwässerung sowie Erdarbeiten für 
              Außenanlagen.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mb-10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="border-l-2 border-primary-blue pl-4"
                >
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="#kontakt"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary-blue !text-white font-semibold hover:bg-accent-blue transition-all"
              >
                Angebot anfordern
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="#referenzen"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white !text-white font-semibold hover:bg-white/10 transition-all"
              >
                Mehr erfahren
              </Link>
            </motion.div>
          </motion.div>
        </div>
    </section>
  )
}