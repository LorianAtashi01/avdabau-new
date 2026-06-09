'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import Header from '../../components/modern/Header'
import Footer from '../../components/modern/Footer'

const stats = [
  { value: '200+', label: 'Erfolgreiche Projekte' },
  { value: '10+', label: 'Jahre Erfahrung' },
  { value: '50+', label: 'Zufriedene Kunden' },
  { value: '100%', label: 'Kundenzufriedenheit' },
]

const values = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Qualität',
    description: 'Wir setzen auf höchste Qualitätsstandards bei jedem Projekt. Nur die besten Materialien und bewährte Techniken kommen zum Einsatz.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Pünktlichkeit',
    description: 'Termintreue ist für uns selbstverständlich. Wir halten Deadlines ein und kommunizieren transparent bei Änderungen.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Teamwork',
    description: 'Unser erfahrenes Team arbeitet Hand in Hand. Gemeinsam finden wir die beste Lösung für Ihr Bauprojekt.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ),
    title: 'Regional',
    description: 'Als lokales Unternehmen kennen wir die Region Ulm und Umgebung. Kurze Wege bedeuten schnelle Reaktionszeiten.',
  },
]

const services = [
  'Tiefbau & Erdarbeiten',
  'Fernwärme-Hausanschlüsse',
  'Kellerabdichtung',
  'Entwässerung & Drainage',
  'Baggerarbeiten',
  'Transport & Entsorgung',
]

export default function UeberUnsPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <>
      <Header />
      <main className="bg-primary-dark min-h-screen">
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center">
          <div className="absolute inset-0">
            <Image
              src="/PHOTO-2025-11-09-15-19-29.jpg"
              alt="AVDA Bau Team"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/90 to-primary-dark/70" />
          </div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-12 h-0.5 bg-primary-blue" />
                <span className="text-primary-blue font-semibold uppercase tracking-[0.2em] text-sm">
                  Über uns
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
                Ihr Partner für
                <br />
                <span className="text-primary-blue">professionellen Tiefbau</span>
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl">
                Mit Leidenschaft und Expertise verwirklichen wir Ihre Bauprojekte 
                in Ulm und Umgebung seit über 10 Jahren.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-24 lg:py-32 bg-white" ref={ref}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-primary-dark mb-6">
                  Unsere Geschichte
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    AVDA BAU wurde mit einer klaren Vision gegründet: Qualitativ hochwertige 
                    Baudienstleistungen zu fairen Preisen anzubieten. Was als kleines 
                    Familienunternehmen begann, ist heute ein etablierter Name im Tiefbau.
                  </p>
                  <p>
                    Unter der Leitung von Dardan Avdimetaj haben wir uns auf Tiefbau 
                    und Erdarbeiten spezialisiert – darunter Hausanschlüsse für Fernwärme, 
                    Kellerabdichtungen im Außenbereich sowie Entwässerung und Drainage. 
                    Unser Erfolg basiert auf praxisnaher Bauerfahrung und modernen Techniken.
                  </p>
                  <p>
                    Heute sind wir stolz darauf, über 200 erfolgreiche Projekte abgeschlossen 
                    zu haben und eine wachsende Zahl zufriedener Stammkunden zu betreuen.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-2 gap-6"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="bg-primary-dark p-6 rounded-lg border-l-4 border-primary-blue"
                  >
                    <div className="text-4xl font-bold !text-white mb-2">{stat.value}</div>
                    <div className="text-sm !text-white">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-24 lg:py-32 bg-surface">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-12 h-0.5 bg-primary-blue" />
                <span className="text-primary-blue font-semibold uppercase tracking-[0.2em] text-sm">
                  Unsere Werte
                </span>
                <span className="w-12 h-0.5 bg-primary-blue" />
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                Was uns auszeichnet
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-primary-dark p-8 rounded-lg text-center group hover:bg-primary-dark/80 transition-colors"
                >
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-blue/10 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
                  Unsere Leistungen
                </h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  Von Erdarbeiten über Fernwärme-Hausanschlüsse bis zur Kellerabdichtung – 
                  unser Leistungsspektrum konzentriert sich auf den Tiefbau.
                </p>
                <ul className="space-y-4 mb-8">
                  {services.map((service, index) => (
                    <motion.li
                      key={service}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="flex items-center gap-3 text-gray-300"
                    >
                      <svg className="w-5 h-5 text-primary-blue flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {service}
                    </motion.li>
                  ))}
                </ul>
                <Link
                  href="/#leistungen"
                  className="inline-flex items-center gap-2 text-primary-blue hover:text-accent-blue transition-colors font-semibold"
                >
                  Alle Leistungen ansehen
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative h-[500px] rounded-lg overflow-hidden">
                  <Image
                    src="/PHOTO-2025-12-12-15-28-14.jpg"
                    alt="AVDA Bau Arbeit"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/60 to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-primary-blue rounded-lg -z-10" />
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
