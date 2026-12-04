import type { L } from './types'

export type SectionId = 'overview' | 'experience' | 'projects' | 'toolkit' | 'education' | 'contact'

export interface SectionMeta {
  id: SectionId
  number: string
  kicker: L
  title: L
  description: L
}

export const sections: SectionMeta[] = [
  {
    id: 'overview',
    number: '00',
    kicker: { en: 'Overview', fr: 'Vue d’ensemble' },
    title: { en: 'Chronology', fr: 'Chronologie' },
    description: {
      en: 'Studies and work at a glance, 2021 to 2027.',
      fr: 'Études et expériences en un coup d’œil, de 2021 à 2027.',
    },
  },
  {
    id: 'experience',
    number: '01',
    kicker: { en: 'Log', fr: 'Journal' },
    title: { en: 'Experience', fr: 'Expérience' },
    description: {
      en: 'Professional experience, most recent first.',
      fr: 'Expérience professionnelle, de la plus récente à la plus ancienne.',
    },
  },
  {
    id: 'projects',
    number: '02',
    kicker: { en: 'Case studies', fr: 'Études de cas' },
    title: { en: 'Selected projects', fr: 'Projets choisis' },
    description: {
      en: 'Personal projects, documented as short case studies.',
      fr: 'Projets personnels, présentés sous forme de courtes études de cas.',
    },
  },
  {
    id: 'toolkit',
    number: '03',
    kicker: { en: 'Index', fr: 'Index' },
    title: { en: 'Toolkit', fr: 'Boîte à outils' },
    description: {
      en: 'Tools grouped by domain, cross-referenced to the entries where they were used.',
      fr: 'Outils regroupés par domaine, avec renvoi vers les entrées où ils ont été utilisés.',
    },
  },
  {
    id: 'education',
    number: '04',
    kicker: { en: 'Records', fr: 'Parcours' },
    title: { en: 'Education & credentials', fr: 'Formation & certifications' },
    description: {
      en: 'Engineering studies between France and Tunisia.',
      fr: 'Études d’ingénieur entre la France et la Tunisie.',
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
  index: { en: 'Index', fr: 'Sommaire' },
  contents: { en: 'Contents', fr: 'Sommaire' },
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
  timeline: {
    caption: {
      en: 'Chronology of studies and work. Bars cover each period; the vertical line marks today.',
      fr: 'Chronologie des études et expériences. Chaque barre couvre une période ; la ligne verticale marque aujourd’hui.',
    },
    groups: {
      education: { en: 'Education', fr: 'Formation' },
      work: { en: 'Work', fr: 'Expérience' },
      next: { en: 'Next', fr: 'À venir' },
    },
    today: { en: 'today', fr: 'auj.' },
    done: { en: 'Completed', fr: 'Réalisé' },
    planned: { en: 'Scheduled', fr: 'Prévu' },
    open: { en: 'Open position sought', fr: 'Poste recherché' },
    pfeNote: { en: '6 months · open', fr: '6 mois · ouvert' },
  },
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
    languages: { en: 'Languages', fr: 'Langues' },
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
  colophon: {
    title: { en: 'Colophon', fr: 'Colophon' },
    text: {
      en: 'Set in Newsreader and IBM Plex Mono. Written in React and TypeScript, prerendered to static HTML with Vite and deployed to GitHub Pages by GitHub Actions. No trackers, no cookies.',
      fr: 'Composé en Newsreader et IBM Plex Mono. Écrit en React et TypeScript, prérendu en HTML statique avec Vite et déployé sur GitHub Pages par GitHub Actions. Ni traceurs, ni cookies.',
    },
    build: { en: 'Build', fr: 'Build' },
    top: { en: 'Back to top', fr: 'Haut de page' },
    end: { en: 'End of log', fr: 'Fin du journal' },
  },
  notFound: {
    title: { en: 'No such entry.', fr: 'Aucune entrée à cette adresse.' },
    text: {
      en: 'The page you asked for is not in this log. It may have moved, or never existed.',
      fr: 'La page demandée ne figure pas dans ce journal. Elle a peut-être été déplacée, ou n’a jamais existé.',
    },
    back: { en: 'Return to the index', fr: 'Retour au sommaire' },
  },
} satisfies Record<string, unknown>
