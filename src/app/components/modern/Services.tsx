'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

const services = [
  {
    icon: '/graphics/heating-pipes-icon.svg',
    title: 'Fernwärme-Hausanschlüsse',
    description: 'Graben, Leitungsverlegung und Anschlussarbeiten im Erdreich für Nah- und Fernwärmenetze.',
  },
  {
    icon: '/graphics/excavation-icon.svg',
    title: 'Tiefbau & Erdarbeiten',
    description: 'Baugrubenaushub, Kanalgraben, Geländemodellierung und vorbereitende Erdarbeiten.',
  },
  {
    icon: '/graphics/minimal-foundation-icon.svg',
    title: 'Kellerabdichtung',
    description: 'Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich.',
  },
  {
    icon: '/graphics/drainage-icon.svg',
    title: 'Entwässerung & Drainage',
    description: 'Verlegung von Drainage- und Entwässerungsleitungen im Tiefbau.',
  },
  {
    icon: '/graphics/excavator-icon.svg',
    title: 'Baggerarbeiten',
    description: 'Baggerarbeiten und Erdbewegungen für Baustellen aller Art.',
  },
  {
    icon: '/graphics/transport-icon.svg',
    title: 'Transport',
    description: 'Abtransport von Bauschutt und Aushubmaterial.',
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="leistungen" className="relative py-24 lg:py-32 bg-white overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16"
        >
          <div className="mb-8 lg:mb-0">
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-primary-blue" />
              <span className="text-primary-blue font-semibold uppercase tracking-[0.2em] text-sm">
                Unsere Leistungen
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-dark leading-tight">
              Leistungen im Tiefbau
            </h2>
          </div>
          
          <p className="text-gray-600 max-w-md leading-relaxed">
            Von der Grabenplanung bis zur fertigen Baustelle – unser Leistungsspektrum 
            konzentriert sich auf Tiefbau und Erdarbeiten.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="group relative bg-primary-dark p-8 hover:bg-surface transition-all duration-500"
            >
              {/* Accent corner */}
              <div className="absolute top-0 left-0 w-full h-1 bg-primary-blue" />
              
              {/* Icon */}
              <div className="w-16 h-16 bg-primary-blue flex items-center justify-center mb-6 group-hover:bg-accent-blue transition-all duration-300">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={32}
                  height={32}
                  className="w-8 h-8 brightness-0 invert transition-all duration-300"
                />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/80 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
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
            className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary-blue text-primary-blue font-semibold hover:bg-primary-blue hover:text-white transition-all"
          >
            Alle Leistungen ansehen
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
