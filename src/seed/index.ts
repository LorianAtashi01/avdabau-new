import { getPayload } from 'payload'
import config from '../payload.config'

const servicesData = [
  {
    title: 'Fernwärme-Hausanschlüsse',
    slug: 'fernwaermeleitungen',
    description: 'Graben, Leitungsverlegung und Anschlussarbeiten im Erdreich für Nah- und Fernwärmenetze.',
    icon: '/graphics/heating-pipes-icon.svg',
    order: 1,
  },
  {
    title: 'Tiefbau & Erdarbeiten',
    slug: 'tiefbau-erdarbeiten',
    description: 'Baugrubenaushub, Kanalgraben, Geländemodellierung und vorbereitende Erdarbeiten.',
    icon: '/graphics/excavation-icon.svg',
    order: 2,
  },
  {
    title: 'Kellerabdichtung',
    slug: 'kellerabdichtung',
    description: 'Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich.',
    icon: '/graphics/minimal-foundation-icon.svg',
    order: 3,
  },
  {
    title: 'Entwässerung & Drainage',
    slug: 'entwaesserung',
    description: 'Verlegung von Drainage- und Entwässerungsleitungen im Tiefbau.',
    icon: '/graphics/drainage-icon.svg',
    order: 4,
  },
  {
    title: 'Baggerarbeiten',
    slug: 'baggerarbeiten',
    description: 'Baggerarbeiten und Erdbewegungen für Baustellen aller Art.',
    icon: '/graphics/excavator-icon.svg',
    order: 5,
  },
  {
    title: 'Transport',
    slug: 'transport',
    description: 'Abtransport von Bauschutt und Aushubmaterial.',
    icon: '/graphics/transport-icon.svg',
    order: 6,
  },
]

const projectsData = [
  {
    title: 'Fernwärmeanbindung Ulm',
    slug: 'fernwaerme-ulm',
    category: 'fernwaerme',
    description: 'Tiefbauarbeiten für Fernwärme-Hausanschlüsse in einem Wohngebiet in Ulm.',
    location: 'Ulm',
    year: 2024,
    featured: true,
  },
  {
    title: 'Kellerabdichtung Dornstadt',
    slug: 'kellerabdichtung-dornstadt',
    category: 'tiefbau',
    description: 'Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich für ein Einfamilienhaus.',
    location: 'Dornstadt',
    year: 2024,
    featured: true,
  },
  {
    title: 'Außenanlagen Blaustein',
    slug: 'aussenanlagen-blaustein',
    category: 'garten',
    description: 'Erdarbeiten und Außenanlagen mit Terrasse, Wegen und Pflasterflächen im Tiefbau.',
    location: 'Blaustein',
    year: 2024,
    featured: false,
  },
  {
    title: 'Kanalsanierung Neu-Ulm',
    slug: 'kanalsanierung-neu-ulm',
    category: 'kanalbau',
    description: 'Kanalgraben und Neuverlegung von Abwasserleitungen im Erdreich in einem Altbaugebiet.',
    location: 'Neu-Ulm',
    year: 2023,
    featured: false,
  },
  {
    title: 'Pflasterung Gewerbegebiet',
    slug: 'pflasterung-gewerbegebiet',
    category: 'pflaster',
    description: 'Erdarbeiten und Pflasterung für Parkplätze und Zufahrten in einem Gewerbegebiet.',
    location: 'Ulm',
    year: 2023,
    featured: false,
  },
  {
    title: 'Abriss Industriegebäude',
    slug: 'abriss-industriegebaeude',
    category: 'abbruch',
    description: 'Abriss und Entsorgung eines alten Industriegebäudes mit anschließender Aufbereitung des Geländes.',
    location: 'Ulm',
    year: 2023,
    featured: false,
  },
]

async function seed() {
  console.log('🌱 Seeding database...')
  
  const payload = await getPayload({ config })

  // Clear existing data
  console.log('🗑️  Clearing existing data...')
  
  try {
    const existingServices = await payload.find({ collection: 'services', limit: 100 })
    for (const service of existingServices.docs) {
      await payload.delete({ collection: 'services', id: service.id })
    }
    
    const existingProjects = await payload.find({ collection: 'projects', limit: 100 })
    for (const project of existingProjects.docs) {
      await payload.delete({ collection: 'projects', id: project.id })
    }
  } catch (error) {
    console.log('No existing data to clear')
  }

  // Seed Services
  console.log('📦 Seeding services...')
  for (const service of servicesData) {
    await payload.create({
      collection: 'services',
      data: service,
    })
    console.log(`  ✅ Created service: ${service.title}`)
  }

  // Seed Projects (without images for now - you can add them via Admin Panel)
  console.log('🏗️  Seeding projects...')
  
  // First, create a placeholder media item
  let placeholderImage
  try {
    const existingMedia = await payload.find({
      collection: 'media',
      where: { alt: { equals: 'Placeholder' } },
      limit: 1,
    })
    
    if (existingMedia.docs.length > 0) {
      placeholderImage = existingMedia.docs[0]
    }
  } catch (error) {
    console.log('No placeholder image found, projects will need images added manually')
  }

  for (const project of projectsData) {
    try {
      const projectData: any = {
        ...project,
      }
      
      // If we have a placeholder image, use it
      if (placeholderImage) {
        projectData.featuredImage = placeholderImage.id
      }
      
      await payload.create({
        collection: 'projects',
        data: projectData,
      })
      console.log(`  ✅ Created project: ${project.title}`)
    } catch (error: any) {
      console.log(`  ⚠️  Skipped project ${project.title}: ${error.message}`)
    }
  }

  console.log('\n✨ Seeding complete!')
  console.log('\n📝 Note: Projects need featured images. Please add them via the Admin Panel at /admin')
  
  process.exit(0)
}

seed().catch((error) => {
  console.error('Error seeding database:', error)
  process.exit(1)
})
