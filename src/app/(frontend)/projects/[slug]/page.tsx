'use client'

import { projects, getProjectBySlug } from '@/data/content'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useState, use } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '../../../components/modern/Header'
import Footer from '../../../components/modern/Footer'

const categoryLabels: Record<string, string> = {
  tiefbau: 'Tiefbau',
  kanalbau: 'Kanalbau im Tiefbau',
  pflaster: 'Pflasterung',
  abbruch: 'Abbrucharbeiten',
  garten: 'Außenanlagen',
  fernwaerme: 'Fernwärme-Hausanschlüsse',
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const [selectedImage, setSelectedImage] = useState<number>(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  
  // Use React.use() to unwrap the params promise
  const { slug } = use(params)
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const relatedProjects = projects
    .filter(p => p.category === project.category && p.id !== project.id)
    .slice(0, 3)

  return (
    <>
      <Header />
    <main className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[500px]">
        <Image
          src={project.featuredImage.url}
          alt={project.featuredImage.alt}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 pb-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-white/60 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Startseite</Link>
              <span>/</span>
              <Link href="/projects" className="hover:text-white transition-colors">Referenzen</Link>
              <span>/</span>
              <span className="text-white">{project.title}</span>
            </nav>

            <span className="inline-block px-3 py-1 bg-primary-blue text-white text-xs font-semibold uppercase tracking-wider mb-4">
              {categoryLabels[project.category] || project.category}
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">
              {project.title}
            </h1>
            
            {(project.location || project.year) && (
              <div className="flex items-center gap-4 text-white/70">
                {project.location && (
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {project.location}
                  </div>
                )}
                {project.year && (
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {project.year}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-primary-dark mb-6">Projektbeschreibung</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                {project.description}
              </p>
              {project.content && (
                <p className="text-gray-600 leading-relaxed">
                  {project.content}
                </p>
              )}

              {/* Gallery */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="mt-12">
                  <h2 className="text-2xl font-bold text-primary-dark mb-6">Projektgalerie</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {project.gallery.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setSelectedImage(index)
                          setLightboxOpen(true)
                        }}
                        className="relative aspect-square overflow-hidden group cursor-pointer"
                      >
                        <Image
                          src={image.url}
                          alt={image.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-primary-dark/0 group-hover:bg-primary-dark/40 transition-all flex items-center justify-center">
                          <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-8 sticky top-24">
                <h3 className="text-xl font-bold text-primary-dark mb-6">Projektdetails</h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-200 pb-4">
                    <span className="text-gray-500">Kategorie</span>
                    <span className="font-semibold text-primary-dark">
                      {categoryLabels[project.category] || project.category}
                    </span>
                  </div>
                  
                  {project.location && (
                    <div className="flex justify-between border-b border-gray-200 pb-4">
                      <span className="text-gray-500">Standort</span>
                      <span className="font-semibold text-primary-dark">{project.location}</span>
                    </div>
                  )}
                  
                  {project.year && (
                    <div className="flex justify-between border-b border-gray-200 pb-4">
                      <span className="text-gray-500">Jahr</span>
                      <span className="font-semibold text-primary-dark">{project.year}</span>
                    </div>
                  )}
                </div>

                <Link
                  href="/#kontakt"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-primary-blue !text-white font-semibold hover:bg-accent-blue transition-all"
                >
                  Ähnliches Projekt anfragen
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-primary-dark mb-8">Ähnliche Projekte</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedProjects.map((relProject) => (
                <Link 
                  key={relProject.id} 
                  href={`/projects/${relProject.slug}`}
                  className="group block bg-primary-dark hover:bg-surface transition-all duration-500"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={relProject.featuredImage.url}
                      alt={relProject.featuredImage.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2">
                      {relProject.title}
                    </h3>
                    <p className="text-white/70 text-sm line-clamp-2">
                      {relProject.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && project.gallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(prev => (prev === 0 ? project.gallery!.length - 1 : prev - 1))
              }}
              className="absolute left-4 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="relative w-full max-w-5xl aspect-video" onClick={(e) => e.stopPropagation()}>
              <Image
                src={project.gallery[selectedImage].url}
                alt={project.gallery[selectedImage].alt}
                fill
                className="object-contain"
              />
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation()
                setSelectedImage(prev => (prev === project.gallery!.length - 1 ? 0 : prev + 1))
              }}
              className="absolute right-4 text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Thumbnails */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {project.gallery.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedImage(index)
                  }}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === selectedImage ? 'bg-primary-blue' : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
    <Footer />
    </>
  )
}
