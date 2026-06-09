import { getProjects } from '@/lib/data'
import Header from '../../components/modern/Header'
import Footer from '../../components/modern/Footer'
import ProjectsGrid from '../../components/ProjectsGrid'

export const dynamic = 'force-dynamic'
export const revalidate = 60 // Revalidate every 60 seconds

export default async function ProjectsPage() {
  const projects = await getProjects()

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-primary-dark pt-32 pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-primary-blue" />
              <span className="text-primary-blue font-semibold uppercase tracking-[0.2em] text-sm">
                Unsere Arbeiten
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Referenzen
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl">
              Entdecken Sie unsere erfolgreich abgeschlossenen Projekte im Tiefbau – 
              von Fernwärme-Hausanschlüssen bis zu Kellerabdichtungen und Außenanlagen.
            </p>
          </div>
        </section>

        <ProjectsGrid projects={projects} />
      </main>
      <Footer />
    </>
  )
}
