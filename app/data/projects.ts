export interface Project {
  id: string
  title: string
  description: string
  type: 'web' | 'mobile' | 'odoo' | 'backend'
  tech: string[]
  image?: string
  link?: string
  repo?: string
  isConfidential?: boolean
  requestAccess?: boolean
  caseStudy?: string
  year?: string
  icon?: string
}

export const projects: Project[] = [
  {
    id: 'cycle_flow',
    title: 'CycleFlow',
    description: 'projects_data.cycle_flow.description',
    type: 'mobile',
    tech: ['Flutter', 'NestJS', 'Prisma', 'PostgreSQL'],
    image: '/assets/images/projects/cycle-flow.png', // Placeholder
    repo: 'https://github.com/diallohouleymatou/cycle-flow-frontend',
    year: '2024',
    icon: 'i-heroicons-device-phone-mobile'
  },
  {
    id: 'gs_academie',
    title: 'GSAcademie',
    description: 'projects_data.gs_academie.description',
    type: 'web',
    tech: ['PHP', 'CodeIgniter', 'MySQL', 'Bootstrap'],
    image: '/assets/images/projects/gsacademie.png',
    isConfidential: true,
    requestAccess: true,
    year: '2023',
    icon: 'i-heroicons-academic-cap'
  },
  {
    id: 'signalement_senegal',
    title: 'SunuSignal',
    description: 'projects_data.signalement_senegal.description',
    type: 'backend',
    tech: ['Laravel', 'JWT', 'MySQL', 'API REST'],
    image: '/assets/images/projects/sunu-signal.png',
    repo: 'https://github.com/diallohouleymatou/SignalementProjet',
    year: '2023',
    icon: 'i-heroicons-megaphone'
  },
  {
    id: 'odoo_sabs',
    title: 'SABS Odoo Module',
    description: 'projects_data.odoo_sabs.description',
    type: 'odoo',
    tech: ['Python', 'Odoo 17', 'XML', 'QWeb'],
    image: '/assets/images/projects/sabs.png',
    year: '2024',
    icon: 'i-simple-icons-odoo'
  },
  {
    id: 'cine_critique',
    title: 'CineCritique API',
    description: 'projects_data.cine_critique.description',
    type: 'backend',
    tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose'],
    image: '/assets/images/projects/cinecritique.png',
    repo: 'https://github.com/diallohouleymatou/cinecritique',
    year: '2024',
    icon: 'i-heroicons-film'
  }
]
