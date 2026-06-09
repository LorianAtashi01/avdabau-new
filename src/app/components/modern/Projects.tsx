'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

type Project = {
  id: string
  title: string
  slug: string
  category: string
  description: string
  location?: string
  year?: number
  featuredImage: {
    url: string
    alt: string
  }
}

type ProjectsProps = {
  projects: Project[]
}

const categoryLabels: Record<string, string> = {
  tiefbau: 'Tiefbau',
  kanalbau: 'Kanalbau im Tiefbau',
  pflaster: 'Pflasterung',
  abbruch: 'Abbrucharbeiten',
  garten: 'Außenanlagen',
  fernwaerme: 'Fernwärme-Hausanschlüsse',
}

export default function Projects({ projects }: ProjectsProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const categories = ['all', ...new Set(projects.map(p => p.category))]
  
  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <section id="referenzen" className="relative py-24 lg:py-32 bg-white overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-8 lg:mb-0"
          >
            {/* Section Label */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-12 h-[2px] bg-primary-blue" />
              <span className="text-primary-blue font-semibold uppercase tracking-[0.2em] text-sm">
                Aktuelle Arbeiten
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-dark leading-tight">
              Unsere neuesten Projekte
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="#kontakt"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-blue !text-white font-semibold hover:bg-accent-blue transition-all"
            >
              Angebot anfordern
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary-dark text-primary-dark font-semibold hover:bg-primary-dark hover:text-white transition-all"
            >
              Portfolio ansehen
            </Link>
          </motion.div>
        </div>

        {/* Featured Project */}
        {filteredProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <Link href={`/projects/${filteredProjects[0].slug}`} className="group block">
              <div className="grid lg:grid-cols-2 gap-8 bg-primary-dark hover:bg-surface transition-all duration-500">
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={filteredProjects[0].featuredImage?.url || '/images/placeholder.jpg'}
                    alt={filteredProjects[0].featuredImage?.alt || filteredProjects[0].title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                
                {/* Content */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="inline-block px-3 py-1 bg-primary-blue text-white text-xs font-semibold uppercase tracking-wider mb-4 w-fit">
                    {categoryLabels[filteredProjects[0].category] || filteredProjects[0].category}
                  </span>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                    {filteredProjects[0].title}
                  </h3>
                  
                  <p className="text-white/80 mb-6 leading-relaxed">
                    {filteredProjects[0].description}
                  </p>

                  {filteredProjects[0].location && (
                    <div className="flex items-center gap-2 text-white/70">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {filteredProjects[0].location}
                    </div>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Secondary Projects Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.slice(1, 4).map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 40 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <Link href={`/projects/${project.slug}`} className="block bg-primary-dark hover:bg-surface transition-all duration-500">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={project.featuredImage?.url || '/images/placeholder.jpg'}
                      alt={project.featuredImage?.alt || project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-primary-blue text-white text-xs font-semibold uppercase tracking-wider">
                        {categoryLabels[project.category] || project.category}
                      </span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    
                    <p className="text-white/80 text-sm line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
