import type { L } from './types'

export type SectionId = 'education' | 'experience' | 'projects' | 'toolkit' | 'contact' | 'languages'

export interface SectionMeta {
  id: SectionId
  number: string
  kicker: L
  title: L
  description: L
}

export const sections: SectionMeta[] = [
  {
    id: 'education',
    number: '01',
    kicker: { en: 'Records', fr: 'Parcours' },
    title: { en: 'Education & credentials', fr: 'Formation & certifications' },
    description: {
      en: 'Engineering studies between France and Tunisia.',
      fr: 'Études d’ingénieur entre la France et la Tunisie.',
    },
  },
  {
    id: 'experience',
    number: '02',
    kicker: { en: 'Log', fr: 'Journal' },
    title: { en: 'Experience', fr: 'Expérience' },
    description: {
      en: 'Professional experience, most recent first.',
      fr: 'Expérience professionnelle, de la plus récente à la plus ancienne.',
    },
  },
  {
    id: 'projects',
    number: '03',
    kicker: { en: 'Case studies', fr: 'Études de cas' },
    title: { en: 'Selected projects', fr: 'Projets choisis' },
    description: {
      en: 'Personal projects, documented as short case studies.',
      fr: 'Projets personnels, présentés sous forme de courtes études de cas.',
    },
  },
  {
    id: 'toolkit',
    number: '04',
    kicker: { en: 'Index', fr: 'Index' },
    title: { en: 'Toolkit', fr: 'Boîte à outils' },
    description: {
      en: 'Tools grouped by domain, cross-referenced to the entries where they were used.',
      fr: 'Outils regroupés par domaine, avec renvoi vers les entrées où ils ont été utilisés.',
    },
  },
  {
    id: 'contact',
    number: '05',
    kicker: { en: 'Correspondence', fr: 'Correspondance' },
    title: { en: 'Contact', fr: 'Contact' },
    description: {
      en: 'Email, phone or the usual networks — and the CV as a PDF.',
      fr: 'E-mail, téléphone ou réseaux — et le CV en PDF.',
    },
  },
  {
    id: 'languages',
    number: '06',
    kicker: { en: 'Communication', fr: 'Communication' },
    title: { en: 'Languages', fr: 'Langues' },
    description: {
      en: 'Levels on the Common European Framework (CEFR).',
      fr: 'Niveaux selon le Cadre européen commun de référence (CECRL).',
    },
  },
]

/** Interface copy. Content lives in profile.ts. */
export const ui = {
  meta: {
    title: {
      en: 'Ala Abdessayed — DevOps & Cloud engineering student',
      fr: 'Ala Abdessayed — Élève-ingénieur DevOps & Cloud',
    },
    description: {
      en: 'Ala Abdessayed, DevOps & Cloud engineering student at IMT Atlantique and SUP’COM. Docker, Kubernetes, CI/CD, Terraform, AWS and AI inference services. Seeking a 6-month end-of-studies internship from April 2027.',
      fr: 'Ala Abdessayed, élève-ingénieur DevOps & Cloud à IMT Atlantique et SUP’COM. Docker, Kubernetes, CI/CD, Terraform, AWS et services d’inférence IA. Recherche un stage de fin d’études de 6 mois à partir d’avril 2027.',
    },
  },
  skip: { en: 'Skip to content', fr: 'Aller au contenu' },
  portfolio: { en: 'Logbook', fr: 'Carnet' },
  intro: { en: 'Introduction', fr: 'Introduction' },
  language: { en: 'Language', fr: 'Langue' },
  theme: {
    toDark: { en: 'Dark', fr: 'Sombre' },
    toLight: { en: 'Light', fr: 'Clair' },
    labelToDark: { en: 'Switch to dark theme', fr: 'Passer au thème sombre' },
    labelToLight: { en: 'Switch to light theme', fr: 'Passer au thème clair' },
  },
  status: { en: 'Status', fr: 'Statut' },
  from: { en: 'from', fr: 'dès' },
  based: { en: 'Based in', fr: 'Basé à' },
  localTime: { en: 'Local time', fr: 'Heure locale' },
  studying: { en: 'Studying at', fr: 'Études' },
  languages: { en: 'Languages', fr: 'Langues' },
  updated: { en: 'Last updated', fr: 'Mis à jour' },
  present: { en: 'present', fr: 'présent' },
  ongoing: { en: 'Ongoing', fr: 'En cours' },
  inProgress: { en: 'In progress', fr: 'En cours' },
  months: { en: 'mo', fr: 'mois' },
  entries: { en: 'entries', fr: 'entrées' },
  projectsCount: { en: 'projects', fr: 'projets' },
  toolsCount: { en: 'tools', fr: 'outils' },
  schoolsCount: { en: 'schools', fr: 'écoles' },
  languagesCount: { en: 'languages', fr: 'langues' },
  channels: { en: 'channels', fr: 'canaux' },
  stack: { en: 'Stack', fr: 'Stack' },
  location: { en: 'Location', fr: 'Lieu' },
  type: { en: 'Type', fr: 'Type' },
  country: { en: 'Country', fr: 'Pays' },
  links: { en: 'Source', fr: 'Code source' },
  notes: { en: 'Notes', fr: 'Notes' },
  key: { en: 'Key', fr: 'Légende' },
  fig: { en: 'Fig.', fr: 'Fig.' },
  scrollHint: { en: 'Scroll sideways to see the whole figure', fr: 'Faites défiler horizontalement' },
  results: {
    caption: {
      en: 'Reported results, indexed to the original value (before = 100).',
      fr: 'Résultats obtenus, indexés sur la valeur initiale (avant = 100).',
    },
    metric: { en: 'Metric', fr: 'Mesure' },
    change: { en: 'Change', fr: 'Évolution' },
    detail: { en: 'Detail', fr: 'Détail' },
    before: { en: 'before', fr: 'avant' },
    after: { en: 'after', fr: 'après' },
  },
  pipeline: {
    caption: { en: 'GitLab CI/CD chain', fr: 'Chaîne GitLab CI/CD' },
  },
  toolkit: {
    usedIn: { en: 'Used in', fr: 'Utilisé dans' },
  },
  education: {
    credentials: { en: 'Credentials', fr: 'Certifications' },
  },
  languageLevel: {
    native: { en: 'Native', fr: 'Langue maternelle' },
    cefr: { en: 'CEFR', fr: 'CECRL' },
  },
  contact: {
    lead: {
      en: 'Open to a six-month end-of-studies internship in DevOps & Cloud, starting April 2027.',
      fr: 'Ouvert à un stage de fin d’études de six mois en DevOps & Cloud, à partir d’avril 2027.',
    },
    email: { en: 'Email', fr: 'E-mail' },
    phone: { en: 'Phone', fr: 'Téléphone' },
    cv: { en: 'CV', fr: 'CV' },
    cvLabel: { en: 'Download CV', fr: 'Télécharger le CV' },
    cvLang: { en: 'PDF, in French', fr: 'PDF, en français' },
    copy: { en: 'Copy', fr: 'Copier' },
    copied: { en: 'Copied', fr: 'Copié' },
    copyLabel: { en: 'Copy email address', fr: 'Copier l’adresse e-mail' },
    copiedLabel: { en: 'Email address copied', fr: 'Adresse e-mail copiée' },
    opensNew: { en: 'opens in a new tab', fr: 'nouvel onglet' },
  },
  notFound: {
    title: { en: 'No such entry.', fr: 'Aucune entrée à cette adresse.' },
    text: {
      en: 'The page you asked for is not in this log. It may have moved, or never existed.',
      fr: 'La page demandée ne figure pas dans ce journal. Elle a peut-être été déplacée, ou n’a jamais existé.',
    },
    back: { en: 'Back to the home page', fr: 'Retour à l’accueil' },
  },
} satisfies Record<string, unknown>
