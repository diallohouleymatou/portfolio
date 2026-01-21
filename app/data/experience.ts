export interface Experience {
  id: string
  role: {
    fr: string
    en: string
  }
  company: string
  period: string
  description: {
    fr: string
    en: string
  }
  skills: {
    fr: string[]
    en: string[]
  }
  icon?: string
}

export const experiences: Experience[] = [
  {
    id: 'stellar',
    role: {
      fr: 'Consultante Informatique',
      en: 'IT Consultant'
    },
    company: 'Stellar Consulting',
    period: 'Nov 2025 - Présent',
    description: {
      fr: 'Développement et personnalisation de solutions Odoo. Supervision de l\'infrastructure Microsoft 365 et implémentation de mesures de sécurité avancées (MFA, Surveillance).',
      en: 'Development and customization of Odoo solutions. Supervision of Microsoft 365 infrastructure and implementation of advanced security measures (MFA, Monitoring).'
    },
    skills: {
      fr: ['Odoo', 'Sécurité', 'Microsoft 365', 'Infrastructure'],
      en: ['Odoo', 'Security', 'Microsoft 365', 'Infrastructure']
    }
  },
  {
    id: 'megatic',
    role: {
      fr: 'Développeuse de Logiciels',
      en: 'Software Developer'
    },
    company: 'Megatic (Remote)',
    period: 'Nov 2025 - Présent',
    description: {
      fr: 'Conception et implémentation de solutions full-stack pour la modernisation de systèmes existants. Analyse, conception et application des bonnes pratiques.',
      en: 'Design and implementation of full-stack solutions for modernizing existing systems. Analysis, design, and application of best practices.'
    },
    skills: {
      fr: ['Fullstack', 'Modernisation', 'Analyse'],
      en: ['Fullstack', 'Modernization', 'Analysis']
    }
  },
  {
    id: 'simen',
    role: {
      fr: 'Développeuse de Logiciels',
      en: 'Software Developer'
    },
    company: 'SIMEN (Ministère de l\'Éducation)',
    period: 'Sept 2025 - Oct 2025',
    description: {
      fr: 'Participation au développement d\'une application de gestion scolaire (classes, élèves, notes). Réalisation de tableaux de bord statistiques pour le suivi pédagogique.',
      en: 'Participation in the development of a school management application (classes, students, grades). Creation of statistical dashboards for pedagogical tracking.'
    },
    skills: {
      fr: ['Gestion Scolaire', 'Dashboard', 'Fullstack'],
      en: ['School Management', 'Dashboard', 'Fullstack']
    }
  },
  {
    id: 'volkeno',
    role: {
      fr: 'Développeuse Full Stack',
      en: 'Full Stack Developer'
    },
    company: 'Volkeno',
    period: 'Sept 2025 - Oct 2025',
    description: {
      fr: 'Développement complet d\'une application web en un mois. Backend Node.js, Frontend React. Sécurisation API (JWT) et déploiement CI/CD.',
      en: 'Complete development of a web application in one month. Node.js backend, React frontend. API security (JWT) and CI/CD deployment.'
    },
    skills: {
      fr: ['Node.js', 'React', 'JWT', 'CI/CD'],
      en: ['Node.js', 'React', 'JWT', 'CI/CD']
    }
  },
  {
    id: 'education',
    role: {
      fr: 'Licence en Génie Logiciel',
      en: 'Bachelor in Software Engineering'
    },
    company: 'Institut Supérieur d\'Informatique',
    period: '2023 - 2025',
    description: {
      fr: 'Major de promotion. Certificat d\'excellence pour performances académiques exceptionnelles.',
      en: 'Valedictorian. Certificate of excellence for exceptional academic performance.'
    },
    skills: {
      fr: ['Génie Logiciel', 'TIC', 'Excellence'],
      en: ['Software Engineering', 'ICT', 'Excellence']
    },
    icon: 'i-heroicons-academic-cap'
  }
]