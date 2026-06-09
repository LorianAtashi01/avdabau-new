// Static project data with local images
export type Project = {
  id: string
  title: string
  slug: string
  category: string
  description: string
  content?: string
  location?: string
  year?: number
  featuredImage: {
    url: string
    alt: string
  }
  gallery?: {
    url: string
    alt: string
  }[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Fernwärme Hausanschlüsse Erbach',
    slug: 'fernwaerme-hausanschluesse-erbach',
    category: 'fernwaerme',
    description: 'Tiefbauarbeiten für mehrere Fernwärme-Hausanschlüsse in Erbach – Graben, Leitungsverlegung und Anschluss im Erdreich.',
    content: 'Im Rahmen dieses Projekts haben wir die Tiefbauarbeiten für mehrere Hausanschlüsse an das Fernwärmenetz in Erbach durchgeführt. Die Arbeiten umfassten Graben, Rohrverlegung im Erdreich und die Anbindung an das bestehende Netz. Alle Arbeiten wurden termingerecht und zur vollsten Zufriedenheit des Auftraggebers abgeschlossen.',
    location: 'Erbach',
    year: 2024,
    featuredImage: {
      url: '/fernwaerme/PHOTO-2024-11-16-14-34-33.jpg',
      alt: 'Fernwärme Hausanschlüsse Erbach',
    },
    gallery: [
      { url: '/fernwaerme/PHOTO-2024-11-16-14-34-33.jpg', alt: 'Fernwärme Baustelle' },
      { url: '/fernwaerme/PHOTO-2024-11-16-14-34-35.jpg', alt: 'Rohrverlegung' },
      { url: '/fernwaerme/PHOTO-2024-11-16-14-34-35 2.jpg', alt: 'Grabungsarbeiten' },
      { url: '/fernwaerme/PHOTO-2024-11-16-16-22-32.jpg', alt: 'Fertigstellung' },
    ],
    featured: true,
  },
  {
    id: '2',
    title: 'Kellerabdichtung Dornstadt',
    slug: 'kellerabdichtung-dornstadt',
    category: 'tiefbau',
    description: 'Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich für ein Einfamilienhaus in Dornstadt.',
    content: 'Bei diesem Projekt haben wir die Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich durchgeführt. Die Arbeiten beinhalteten Erdarbeiten, Abdichtung der Kellerwände sowie die Verlegung einer Ringdrainage. Das Gebäude ist nun dauerhaft vor Feuchtigkeit geschützt.',
    location: 'Dornstadt',
    year: 2024,
    featuredImage: {
      url: '/dornstadt/dornstadt1.jpg',
      alt: 'Kellerabdichtung Dornstadt',
    },
    gallery: [
      { url: '/dornstadt/dornstadt1.jpg', alt: 'Kellerfreilegung' },
      { url: '/dornstadt/PHOTO-2025-07-18-12-06-04.jpg', alt: 'Abdichtungsarbeiten' },
      { url: '/dornstadt/PHOTO-2025-07-18-12-06-12.jpg', alt: 'Drainage Installation' },
      { url: '/dornstadt/PHOTO-2025-07-18-12-06-121.jpg', alt: 'Fertigstellung' },
    ],
    featured: true,
  },
  {
    id: '3',
    title: 'Außenanlagen Blaustein',
    slug: 'aussenanlagen-blaustein',
    category: 'garten',
    description: 'Erdarbeiten und Gestaltung eines Privatgartens mit Terrasse, Wegen und Pflasterflächen im Außenbereich.',
    content: 'Für diesen Privatgarten haben wir die Erdarbeiten und Außenanlagen im Tiefbau umgesetzt. Die Arbeiten umfassten Geländemodellierung, Terrassenunterbau, Verlegung von Gehwegplatten sowie die Vorbereitung der Flächen. Das Ergebnis ist ein ansprechender und nutzbarer Außenbereich.',
    location: 'Blaustein',
    year: 2024,
    featuredImage: {
      url: '/garten/IMG_5100.JPG',
      alt: 'Gartengestaltung Blaustein',
    },
    gallery: [
      { url: '/garten/IMG_5100.JPG', alt: 'Gartenübersicht' },
      { url: '/garten/IMG_5101.JPG', alt: 'Terrassenarbeiten' },
      { url: '/garten/IMG_5102.JPG', alt: 'Wegegestaltung' },
      { url: '/garten/IMG_5103.JPG', alt: 'Pflanzarbeiten' },
      { url: '/garten/IMG_5104.JPG', alt: 'Detailansicht' },
      { url: '/garten/IMG_5105.JPG', alt: 'Fertigstellung' },
    ],
    featured: false,
  },
  {
    id: '4',
    title: 'Kellerabdichtung Ulm',
    slug: 'kellerabdichtung-ulm',
    category: 'tiefbau',
    description: 'Kellerfreilegung, Bitumenabdichtung und Ringdrainage im Außenbereich für einen feuchten Keller in Ulm.',
    content: 'Ein Keller in Ulm wurde aufgrund von Feuchtigkeitsproblemen saniert. Wir haben die Außenwände freigelegt, eine mehrlagige Bitumenabdichtung aufgebracht und eine Ringdrainage im Tiefbau verlegt. Der Keller ist nun vollständig trocken.',
    location: 'Ulm',
    year: 2023,
    featuredImage: {
      url: '/keller/PHOTO-2024-10-12-22-26-40.jpg',
      alt: 'Kellerabdichtung Ulm',
    },
    gallery: [
      { url: '/keller/PHOTO-2024-10-12-22-26-40.jpg', alt: 'Ausgangszustand' },
      { url: '/keller/PHOTO-2024-10-12-22-26-41.jpg', alt: 'Freilegung' },
      { url: '/keller/PHOTO-2024-10-12-22-26-41 2.jpg', alt: 'Abdichtung' },
      { url: '/keller/PHOTO-2024-10-12-22-26-42.jpg', alt: 'Drainage' },
      { url: '/keller/PHOTO-2024-10-12-22-26-43.jpg', alt: 'Fertigstellung' },
    ],
    featured: false,
  },
]

export const services = [
  {
    id: '1',
    title: 'Fernwärme-Hausanschlüsse',
    slug: 'fernwaermeleitungen',
    description: 'Graben, Leitungsverlegung und Anschlussarbeiten im Erdreich für Nah- und Fernwärmenetze.',
    icon: '/graphics/heating-pipes-icon.svg',
    order: 1,
  },
  {
    id: '2',
    title: 'Tiefbau & Erdarbeiten',
    slug: 'tiefbau-erdarbeiten',
    description: 'Baugrubenaushub, Kanalgraben, Geländemodellierung und vorbereitende Erdarbeiten.',
    icon: '/graphics/excavation-icon.svg',
    order: 2,
  },
  {
    id: '3',
    title: 'Kellerabdichtung',
    slug: 'kellerabdichtung',
    description: 'Kellerfreilegung, Bauwerksabdichtung und Drainage im Außenbereich.',
    icon: '/graphics/minimal-foundation-icon.svg',
    order: 3,
  },
  {
    id: '4',
    title: 'Entwässerung & Drainage',
    slug: 'entwaesserung',
    description: 'Verlegung von Drainage- und Entwässerungsleitungen im Tiefbau.',
    icon: '/graphics/drainage-icon.svg',
    order: 4,
  },
  {
    id: '5',
    title: 'Baggerarbeiten',
    slug: 'baggerarbeiten',
    description: 'Baggerarbeiten und Erdbewegungen für Baustellen aller Art.',
    icon: '/graphics/excavator-icon.svg',
    order: 5,
  },
  {
    id: '6',
    title: 'Transport',
    slug: 'transport',
    description: 'Abtransport von Bauschutt und Aushubmaterial.',
    icon: '/graphics/transport-icon.svg',
    order: 6,
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find(p => p.slug === slug)
}

export function getProjectsByCategory(category: string): Project[] {
  return projects.filter(p => p.category === category)
}

export function getFeaturedProjects(): Project[] {
  return projects.filter(p => p.featured)
}
