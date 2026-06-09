'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '../../components/modern/Header'
import Footer from '../../components/modern/Footer'

export default function DatenschutzPage() {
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
                Datenschutzerklärung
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
              <div className="bg-surface rounded-lg p-8 lg:p-12 space-y-10">
                
                {/* Section 1 */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-blue text-white text-sm font-bold">1</span>
                    Datenschutz auf einen Blick
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Allgemeine Hinweise</h3>
                      <p className="text-gray-400 leading-relaxed">
                        Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren 
                        personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene 
                        Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. 
                        Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter 
                        diesem Text aufgeführten Datenschutzerklärung.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Datenerfassung auf unserer Website</h3>
                      <div className="space-y-4 text-gray-400 leading-relaxed">
                        <p>
                          <strong className="text-white">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</strong><br />
                          Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. 
                          Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.
                        </p>
                        <p>
                          <strong className="text-white">Wie erfassen wir Ihre Daten?</strong><br />
                          Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. 
                          Hierbei kann es sich z.B. um Daten handeln, die Sie in ein Kontaktformular eingeben.
                        </p>
                        <p>
                          <strong className="text-white">Wofür nutzen wir Ihre Daten?</strong><br />
                          Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website 
                          zu gewährleisten. Andere Daten können zur Analyse Ihres Nutzerverhaltens verwendet werden.
                        </p>
                        <p>
                          <strong className="text-white">Welche Rechte haben Sie bezüglich Ihrer Daten?</strong><br />
                          Sie haben jederzeit das Recht unentgeltlich Auskunft über Herkunft, Empfänger 
                          und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben 
                          außerdem ein Recht, die Berichtigung, Sperrung oder Löschung dieser Daten zu 
                          verlangen. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie 
                          sich jederzeit unter der im Impressum angegebenen Adresse an uns wenden. 
                          Des Weiteren steht Ihnen ein Beschwerderecht bei der zuständigen Aufsichtsbehörde zu.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 2 */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-blue text-white text-sm font-bold">2</span>
                    Allgemeine Hinweise und Pflichtinformationen
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Datenschutz</h3>
                      <div className="space-y-4 text-gray-400 leading-relaxed">
                        <p>
                          Die Betreiber dieser Seiten nehmen den Schutz Ihrer persönlichen Daten sehr ernst. 
                          Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der 
                          gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
                        </p>
                        <p>
                          Wenn Sie diese Website benutzen, werden verschiedene personenbezogene Daten erhoben. 
                          Personenbezogene Daten sind Daten, mit denen Sie persönlich identifiziert werden können. 
                          Die vorliegende Datenschutzerklärung erläutert, welche Daten wir erheben und wofür 
                          wir sie nutzen. Sie erläutert auch, wie und zu welchem Zweck das geschieht.
                        </p>
                        <p>
                          Wir weisen darauf hin, dass die Datenübertragung im Internet (z.B. bei der 
                          Kommunikation per E-Mail) Sicherheitslücken aufweisen kann. Ein lückenloser 
                          Schutz der Daten vor dem Zugriff durch Dritte ist nicht möglich.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Hinweis zur verantwortlichen Stelle</h3>
                      <div className="text-gray-400 leading-relaxed">
                        <p className="mb-4">Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:</p>
                        <div className="bg-primary-dark/50 rounded-lg p-4">
                          <p>Dardan Avdimetaj</p>
                          <p>AVDA BAU</p>
                          <p>Goethestraße 5</p>
                          <p>89160 Dornstadt</p>
                          <p className="mt-2">Telefon: +49 152 33680293</p>
                          <p>E-Mail: info@avdabau.com</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 3 */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-blue text-white text-sm font-bold">3</span>
                    Datenerfassung auf unserer Website
                  </h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Kontaktformular</h3>
                      <div className="space-y-4 text-gray-400 leading-relaxed">
                        <p>
                          Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben 
                          aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten 
                          zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns 
                          gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
                        </p>
                        <p>
                          Die Verarbeitung der in das Kontaktformular eingegebenen Daten erfolgt somit 
                          ausschließlich auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). 
                          Sie können diese Einwilligung jederzeit widerrufen. Dazu reicht eine formlose 
                          Mitteilung per E-Mail an uns. Die Rechtmäßigkeit der bis zum Widerruf erfolgten 
                          Datenverarbeitungsvorgänge bleibt vom Widerruf unberührt.
                        </p>
                        <p>
                          Die von Ihnen im Kontaktformular eingegebenen Daten verbleiben bei uns, bis 
                          Sie uns zur Löschung auffordern, Ihre Einwilligung zur Speicherung widerrufen 
                          oder der Zweck für die Datenspeicherung entfällt (z.B. nach abgeschlossener 
                          Bearbeitung Ihrer Anfrage). Zwingende gesetzliche Bestimmungen – insbesondere 
                          Aufbewahrungsfristen – bleiben unberührt.
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-2">Server-Log-Dateien</h3>
                      <div className="space-y-4 text-gray-400 leading-relaxed">
                        <p>
                          Der Provider der Seiten erhebt und speichert automatisch Informationen in 
                          so genannten Server-Log-Dateien, die Ihr Browser automatisch an uns übermittelt. Dies sind:
                        </p>
                        <ul className="list-disc list-inside space-y-1 ml-4 text-white marker:text-primary-blue">
                          <li><span className="text-gray-400">Browsertyp und Browserversion</span></li>
                          <li><span className="text-gray-400">verwendetes Betriebssystem</span></li>
                          <li><span className="text-gray-400">Referrer URL</span></li>
                          <li><span className="text-gray-400">Hostname des zugreifenden Rechners</span></li>
                          <li><span className="text-gray-400">Uhrzeit der Serveranfrage</span></li>
                          <li><span className="text-gray-400">IP-Adresse</span></li>
                        </ul>
                        <p>
                          Eine Zusammenführung dieser Daten mit anderen Datenquellen wird nicht vorgenommen. 
                          Die Erfassung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Section 4 */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary-blue text-white text-sm font-bold">4</span>
                    Ihre Rechte
                  </h2>
                  
                  <div className="space-y-4 text-gray-400 leading-relaxed">
                    <p>Sie haben folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
                    <ul className="list-disc list-inside space-y-2 ml-4 text-white marker:text-primary-blue">
                      <li><span className="text-gray-400">Recht auf Auskunft</span></li>
                      <li><span className="text-gray-400">Recht auf Berichtigung oder Löschung</span></li>
                      <li><span className="text-gray-400">Recht auf Einschränkung der Verarbeitung</span></li>
                      <li><span className="text-gray-400">Recht auf Widerspruch gegen die Verarbeitung</span></li>
                      <li><span className="text-gray-400">Recht auf Datenübertragbarkeit</span></li>
                    </ul>
                    <p>
                      Sie haben zudem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde über die 
                      Verarbeitung Ihrer personenbezogenen Daten durch uns zu beschweren.
                    </p>
                  </div>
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
