'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '../../components/modern/Header'
import Footer from '../../components/modern/Footer'

export default function ImpressumPage() {
  return (
    <>
      <Header />
      <main className="bg-primary-dark min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 bg-primary-dark">
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark via-primary-dark/95 to-primary-dark" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-12 h-0.5 bg-primary-blue" />
                <span className="text-primary-blue font-semibold uppercase tracking-[0.2em] text-sm">
                  Rechtliches
                </span>
                <span className="w-12 h-0.5 bg-primary-blue" />
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
                Impressum
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              <div className="bg-surface rounded-lg p-8 lg:p-12 space-y-8">
                <section>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-primary-blue" />
                    Angaben gemäß § 5 TMG
                  </h2>
                  <div className="text-gray-400 leading-relaxed">
                    <p>Dardan Avdimetaj</p>
                    <p>AVDA BAU</p>
                    <p>Goethestraße 5</p>
                    <p>89160 Dornstadt</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-primary-blue" />
                    Vertreten durch
                  </h2>
                  <p className="text-gray-400 leading-relaxed">
                    Dardan Avdimetaj, Inhaber
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-primary-blue" />
                    Kontakt
                  </h2>
                  <div className="text-gray-400 leading-relaxed">
                    <p>Telefon: +49 152 33680293</p>
                    <p>E-Mail: info@avdabau.com</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-primary-blue" />
                    Hinweis zu Registereintrag
                  </h2>
                  <p className="text-gray-400 leading-relaxed">
                    Nicht im Handelsregister eingetragen
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-primary-blue" />
                    Umsatzsteuer-ID
                  </h2>
                  <div className="text-gray-400 leading-relaxed">
                    <p>Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz:</p>
                    <p className="font-semibold text-white mt-1">DE370192078</p>
                  </div>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-primary-blue" />
                    Hinweis zu unseren Leistungen
                  </h2>
                  <p className="text-gray-400 leading-relaxed">
                    AVDA BAU erbringt Leistungen im Bereich Tiefbau und Erdarbeiten. 
                    Tätigkeiten, die gesetzlich einem zulassungs- oder meisterpflichtigen 
                    Handwerk vorbehalten sind, werden – sofern im Projekt erforderlich – 
                    in Zusammenarbeit mit entsprechend zugelassenen Fachbetrieben ausgeführt.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-primary-blue" />
                    Streitbeilegung
                  </h2>
                  <p className="text-gray-400 leading-relaxed">
                    Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren 
                    vor einer Verbraucherschlichtungsstelle teilzunehmen.
                  </p>
                </section>

                <div className="pt-8 border-t border-gray-700">
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-primary-blue hover:text-accent-blue transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                    </svg>
                    Zurück zur Startseite
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
