/**
 * Single source of truth for everything the site says.
 * Every fact here comes from the CV; edit this file to update the site.
 * French typography (narrow no-break spaces before % : ; etc.) is applied
 * automatically at render time, so write plain spaces.
 */
import type { Profile } from './types'

export const profile: Profile = {
  name: 'Ala Abdessayed',
  givenName: 'Ala',
  familyName: 'Abdessayed',
  role: {
    en: 'DevOps & Cloud engineering student',
    fr: 'Élève-ingénieur DevOps & Cloud',
  },
  location: {
    city: 'Nantes',
    country: { en: 'France', fr: 'France' },
    countryCode: 'FR',
    timeZone: 'Europe/Paris',
  },
  status: {
    label: { en: 'Available', fr: 'Disponible' },
    seeking: {
      en: 'End-of-studies internship (PFE)',
      fr: 'Stage de fin d’études (PFE)',
    },
    duration: { en: '6 months', fr: '6 mois' },
    from: '2027-04',
  },

  intro: {
    lede: {
      en: 'I automate the path from code to production: containers, CI/CD pipelines, infrastructure as code, cloud and observability.',
      fr: 'J’automatise le chemin qui va du code à la production : conteneurs, pipelines CI/CD, infrastructure as code, cloud et observabilité.',
    },
    body: [
      {
        en: 'At Orange Innov I industrialised AI inference services: Docker containers, Debian packaging and a GitLab CI/CD chain — lint, tests, build, compliance, publish — validated end to end on 2 simulated robots running on VMs. The Triton/TensorRT and Nginx architecture I designed, monitored with Prometheus and Grafana, cut latency by 86 %.',
        fr: 'Chez Orange Innov, j’ai industrialisé des services d’inférence IA : conteneurisation Docker, packaging Debian et chaîne GitLab CI/CD — lint, tests, build, conformité, publication — validée de bout en bout sur 2 robots simulés en VMs. L’architecture Triton/TensorRT et Nginx que j’ai conçue, supervisée par Prometheus et Grafana, a réduit la latence de 86 %.',
      },
      {
        en: 'In personal projects I automated the deployment of a three-VM Kubernetes cluster with Ansible, set up a self-hosted Gitea CI/CD on Docker-in-Docker, and provisioned AWS infrastructure with Terraform to deploy a containerised application to EC2 and ECS.',
        fr: 'Sur mes projets personnels, j’ai automatisé avec Ansible le déploiement d’un cluster Kubernetes sur 3 VMs, mis en place une CI/CD Gitea auto-hébergée en Docker-in-Docker, et provisionné avec Terraform une infrastructure AWS pour déployer une application conteneurisée sur EC2 et ECS.',
      },
      {
        en: 'I am looking for a six-month DevOps & Cloud end-of-studies internship (PFE) starting April 2027.',
        fr: 'Je recherche un stage de fin d’études (PFE) de six mois en DevOps & Cloud, à partir d’avril 2027.',
      },
    ],
  },

  contact: {
    email: 'ala.abdessayed@imt-atlantique.net',
    phone: { display: '+33 6 71 93 95 42', href: 'tel:+33671939542' },
    links: [
      {
        label: 'GitHub',
        handle: 'github.com/abdessayedala666',
        href: 'https://github.com/abdessayedala666',
      },
      {
        label: 'LinkedIn',
        handle: 'linkedin.com/in/abdessayedala',
        href: 'https://www.linkedin.com/in/abdessayedala',
      },
    ],
  },

  experience: [
    {
      id: 'EXP-01',
      anchor: 'exp-01',
      org: 'Orange Innov',
      orgNote: {
        en: 'Optimisation and industrialisation of AI services',
        fr: 'Optimisation et industrialisation de services d’IA',
      },
      role: {
        en: 'Engineering Intern — Development & AI',
        fr: 'Stagiaire ingénieur — Développement & IA',
      },
      kind: { en: 'Internship', fr: 'Stage' },
      location: { en: 'Lannion, France', fr: 'Lannion, France' },
      start: '2026-04',
      end: '2026-08',
      points: [
        {
          label: { en: 'Model compression', fr: 'Compression de modèles' },
          text: {
            en: 'Optimised five ITU-standard voice-quality assessment models, halving their size with less than 0.75 % loss in performance.',
            fr: 'Optimisation de 5 modèles d’évaluation de la qualité vocale conformes au standard ITU : taille réduite de 50 % pour une perte de performance inférieure à 0,75 %.',
          },
        },
        {
          label: { en: 'Inference service', fr: 'Service d’inférence' },
          text: {
            en: 'Built a robotics inference service with FastAPI and ONNX: memory footprint down 91 % (520 MB), inference time down 66.7 % (1 s).',
            fr: 'Développement d’un service d’inférence robotique FastAPI/ONNX : empreinte mémoire réduite de 91 % (520 Mo), temps d’inférence réduit de 66,7 % (1 s).',
          },
        },
        {
          label: { en: 'Serving architecture', fr: 'Architecture de service' },
          text: {
            en: 'Designed a centralised architecture on Triton/TensorRT, FastAPI and Nginx, monitored with Prometheus and Grafana: latency down 86 % (12 ms), throughput up 225 % (13 req/s).',
            fr: 'Conception d’une architecture centralisée Triton/TensorRT, FastAPI et Nginx, supervisée par Prometheus/Grafana : latence réduite de 86 % (12 ms), débit augmenté de 225 % (13 req/s).',
          },
        },
        {
          label: { en: 'Industrialisation & CI/CD', fr: 'Industrialisation & CI/CD' },
          text: {
            en: 'Docker containerisation, Debian packaging and a GitLab CI/CD chain covering lint, tests, build, compliance and publication — validated end to end on two simulated robots running on VMs.',
            fr: 'Conteneurisation Docker, packaging Debian et mise en place d’une chaîne GitLab CI/CD (lint, tests, build, conformité, publication), validée de bout en bout via 2 robots simulés sur VMs.',
          },
        },
      ],
      results: [
        {
          metric: { en: 'Model size', fr: 'Taille des modèles' },
          scope: { en: '5 ITU voice-quality models', fr: '5 modèles qualité vocale ITU' },
          change: -50,
          detail: { en: '< 0.75 % perf. loss', fr: '< 0,75 % de perte' },
        },
        {
          metric: { en: 'Memory footprint', fr: 'Empreinte mémoire' },
          scope: { en: 'FastAPI/ONNX service', fr: 'Service FastAPI/ONNX' },
          change: -91,
          detail: { en: '520 MB', fr: '520 Mo' },
        },
        {
          metric: { en: 'Inference time', fr: 'Temps d’inférence' },
          scope: { en: 'FastAPI/ONNX service', fr: 'Service FastAPI/ONNX' },
          change: -66.7,
          detail: { en: '1 s', fr: '1 s' },
        },
        {
          metric: { en: 'Latency', fr: 'Latence' },
          scope: { en: 'Triton/TensorRT architecture', fr: 'Architecture Triton/TensorRT' },
          change: -86,
          detail: { en: '12 ms', fr: '12 ms' },
        },
        {
          metric: { en: 'Throughput', fr: 'Débit' },
          scope: { en: 'Triton/TensorRT architecture', fr: 'Architecture Triton/TensorRT' },
          change: 225,
          detail: { en: '13 req/s', fr: '13 req/s' },
        },
      ],
      pipeline: {
        stages: {
          en: ['lint', 'tests', 'build', 'compliance', 'publish'],
          fr: ['lint', 'tests', 'build', 'conformité', 'publication'],
        },
        note: {
          en: 'Validated end to end on 2 simulated robots (VMs)',
          fr: 'Validée de bout en bout via 2 robots simulés (VMs)',
        },
      },
      stack: [
        'Python',
        'FastAPI',
        'ONNX',
        'Triton',
        'TensorRT',
        'Nginx',
        'Prometheus',
        'Grafana',
        'Docker',
        'GitLab CI/CD',
        'Linux',
      ],
    },
    {
      id: 'EXP-02',
      anchor: 'exp-02',
      org: 'Qlang',
      orgNote: { en: 'Software development', fr: 'Développement logiciel' },
      role: { en: 'Part-time Developer', fr: 'Développeur à temps partiel' },
      kind: { en: 'Part-time', fr: 'Temps partiel' },
      location: { en: 'Tunisia', fr: 'Tunisie' },
      start: '2026-01',
      end: null,
      points: [
        {
          label: { en: 'E-learning platform', fr: 'Plateforme e-learning' },
          text: {
            en: 'Developing an administrative and teaching-management platform for high schools with React and Express.js — courses, students and progress tracking.',
            fr: 'Développement d’une plateforme de gestion administrative et pédagogique des lycées avec React et Express.js (cours, élèves, suivi pédagogique).',
          },
        },
        {
          label: { en: 'AI recommendations', fr: 'Recommandations IA' },
          text: {
            en: 'Integrated the Google Gemini API to analyse learning data and generate personalised recommendations.',
            fr: 'Intégration de Google Gemini (API) pour analyser les données d’apprentissage et générer des recommandations personnalisées.',
          },
        },
      ],
      stack: ['React', 'Express.js', 'Google Gemini API'],
    },
  ],

  projects: [
    {
      id: 'PRJ-01',
      anchor: 'prj-01',
      title: {
        en: 'Kubernetes infrastructure & automated CI/CD',
        fr: 'Infrastructure Kubernetes & CI/CD automatisé',
      },
      shortTitle: { en: 'Kubernetes & CI/CD', fr: 'Kubernetes & CI/CD' },
      kind: { en: 'Personal project', fr: 'Projet personnel' },
      summary: {
        en: 'A local Kubernetes cluster deployed with Ansible on VMware, paired with a self-hosted Gitea CI/CD stack that builds Docker images inside its own pipelines.',
        fr: 'Un cluster Kubernetes local déployé avec Ansible sur VMware, couplé à une chaîne CI/CD Gitea auto-hébergée qui construit des images Docker dans ses propres pipelines.',
      },
      specs: [
        {
          key: { en: 'Topology', fr: 'Topologie' },
          value: { en: '3 VMware VMs — 1 master, 2 workers', fr: '3 VMs VMware — 1 master, 2 workers' },
        },
        {
          key: { en: 'Provisioning', fr: 'Provisionnement' },
          value: {
            en: 'Ansible — nodes, cluster, required components',
            fr: 'Ansible — nœuds, cluster, composants nécessaires',
          },
        },
        {
          key: { en: 'CI/CD', fr: 'CI/CD' },
          value: { en: 'Gitea + Gitea Runners', fr: 'Gitea + Gitea Runners' },
        },
        {
          key: { en: 'Builds', fr: 'Builds' },
          value: {
            en: 'Docker-in-Docker, daemon exposed as a service',
            fr: 'Docker-in-Docker, daemon exposé comme service',
          },
        },
      ],
      points: [
        {
          label: { en: 'Cluster', fr: 'Cluster' },
          text: {
            en: 'Automated the configuration and deployment of a local Kubernetes cluster on three VMware VMs — one master, two workers — with Ansible: node configuration, cluster deployment and the components it needs to run.',
            fr: 'Configuration et déploiement automatisés d’un cluster Kubernetes local sur 3 VMs VMware (1 master, 2 workers) avec Ansible : configuration des nœuds, déploiement du cluster et mise en place des composants nécessaires à son fonctionnement.',
          },
        },
        {
          label: { en: 'CI/CD', fr: 'CI/CD' },
          text: {
            en: 'Deployed Gitea and Gitea Runners on a Docker-in-Docker (DinD) architecture that exposes the Docker daemon as a service, so pipelines can create and manage their job environments and build Docker images directly.',
            fr: 'Déploiement de Gitea et de Gitea Runners sur une architecture Docker-in-Docker (DinD) exposant le daemon Docker comme service, pour créer et gérer les environnements d’exécution des jobs et construire des images Docker directement dans les pipelines.',
          },
        },
      ],
      stack: ['Kubernetes', 'Ansible', 'VMware', 'Gitea', 'Docker'],
      figure: 'cluster',
      links: [
        {
          label: { en: 'abdessayedala666/k8s', fr: 'abdessayedala666/k8s' },
          href: 'https://github.com/abdessayedala666/k8s',
        },
      ],
    },
    {
      id: 'PRJ-02',
      anchor: 'prj-02',
      title: {
        en: 'Full-stack card game & cloud deployment',
        fr: 'Jeu de cartes full-stack & déploiement cloud',
      },
      shortTitle: { en: 'Card game on AWS', fr: 'Jeu de cartes sur AWS' },
      kind: { en: 'Personal project', fr: 'Projet personnel' },
      summary: {
        en: 'A Spring Boot and Angular card game taken from source to AWS: images built by GitHub Actions, infrastructure provisioned with Terraform, containers deployed to both EC2 and ECS.',
        fr: 'Un jeu de cartes Spring Boot / Angular mené du code jusqu’à AWS : images construites par GitHub Actions, infrastructure provisionnée avec Terraform, conteneurs déployés sur EC2 et sur ECS.',
      },
      specs: [
        {
          key: { en: 'Application', fr: 'Application' },
          value: {
            en: 'Spring Boot backend · Angular frontend',
            fr: 'Backend Spring Boot · frontend Angular',
          },
        },
        {
          key: { en: 'CI', fr: 'CI' },
          value: { en: 'GitHub Actions — image builds', fr: 'GitHub Actions — build des images' },
        },
        {
          key: { en: 'Infrastructure', fr: 'Infrastructure' },
          value: { en: 'AWS, provisioned with Terraform', fr: 'AWS, provisionnée avec Terraform' },
        },
        {
          key: { en: 'Deployment', fr: 'Déploiement' },
          value: {
            en: 'EC2 via Ansible + Docker Compose; ECS in parallel',
            fr: 'EC2 via Ansible + Docker Compose ; ECS en parallèle',
          },
        },
      ],
      points: [
        {
          label: { en: 'Development & CI', fr: 'Développement & CI' },
          text: {
            en: 'Built a full-stack card game with Spring Boot and Angular, containerised with Docker and wired into a GitHub Actions pipeline that automates image builds.',
            fr: 'Développement d’un jeu de cartes full-stack avec Spring Boot et Angular, conteneurisé avec Docker et intégré à une pipeline GitHub Actions automatisant la construction des images.',
          },
        },
        {
          label: { en: 'Cloud infrastructure', fr: 'Infrastructure cloud' },
          text: {
            en: 'Provisioned the AWS infrastructure with Terraform and automated EC2 configuration and deployment with Ansible and Docker Compose.',
            fr: 'Provisionnement de l’infrastructure AWS avec Terraform et automatisation de la configuration des instances EC2 et du déploiement avec Ansible et Docker Compose.',
          },
        },
        {
          label: { en: 'Continuous deployment', fr: 'Déploiement continu' },
          text: {
            en: 'Set up a CD process that deploys the containers to AWS ECS in parallel, alongside the EC2 deployment.',
            fr: 'Mise en place d’un processus CD permettant le déploiement parallèle des conteneurs sur AWS ECS, en complément du déploiement sur EC2.',
          },
        },
      ],
      stack: [
        'AWS',
        'Terraform',
        'Ansible',
        'Docker',
        'Docker Compose',
        'GitHub Actions',
        'Spring Boot',
        'Angular',
      ],
      figure: 'cloud',
      links: [
        {
          label: { en: 'abdessayedala666/exposed', fr: 'abdessayedala666/exposed' },
          href: 'https://github.com/abdessayedala666/exposed',
        },
      ],
    },
  ],

  skills: [
    {
      group: { en: 'Containers & CI/CD', fr: 'Conteneurs & CI/CD' },
      items: [
        { name: 'Docker' },
        { name: 'Docker Compose' },
        { name: 'Kubernetes' },
        { name: 'GitLab CI/CD' },
        { name: 'GitHub Actions' },
        { name: 'Gitea' },
      ],
    },
    {
      group: { en: 'IaC, Cloud & Observability', fr: 'IaC, Cloud & Observabilité' },
      items: [
        { name: 'Terraform' },
        { name: 'Ansible' },
        { name: 'AWS', detail: 'EC2, ECS' },
        { name: 'Prometheus' },
        { name: 'Grafana' },
        { name: 'Nginx' },
      ],
    },
    {
      group: { en: 'Development', fr: 'Développement' },
      items: [
        { name: 'Python' },
        { name: 'Java' },
        { name: 'Spring Boot' },
        { name: 'FastAPI' },
        { name: 'Express.js' },
        { name: 'Angular' },
        { name: 'React' },
        { name: 'REST APIs' },
      ],
    },
    {
      group: { en: 'Databases & Systems', fr: 'Bases de données & Systèmes' },
      items: [
        { name: 'SQL' },
        { name: 'MongoDB' },
        { name: 'Linux' },
        { name: 'Git' },
        { name: 'VMware' },
      ],
    },
    {
      group: { en: 'AI serving', fr: 'Inférence IA' },
      note: { en: 'From experience', fr: 'Issu de l’expérience' },
      items: [
        { name: 'ONNX' },
        { name: 'Triton' },
        { name: 'TensorRT' },
        { name: 'Google Gemini API' },
      ],
    },
  ],

  education: [
    {
      anchor: 'edu-imt',
      school: 'IMT Atlantique',
      schoolShort: 'IMT Atlantique',
      degree: {
        en: 'General engineering programme — Software Engineering major',
        fr: 'Ingénieur généraliste, spécialité Génie logiciel',
      },
      country: { en: 'France', fr: 'France' },
      start: '2025-08',
      end: '2027-09',
    },
    {
      anchor: 'edu-supcom',
      school: 'École supérieure des communications de Tunis',
      schoolShort: 'SUP’COM',
      degree: {
        en: 'Engineering degree in Telecommunications',
        fr: 'Diplôme d’ingénieur en Télécommunications',
      },
      country: { en: 'Tunisia', fr: 'Tunisie' },
      start: '2023-09',
      end: '2027-09',
    },
    {
      anchor: 'edu-ipein',
      school: 'Institut préparatoire aux études d’ingénieurs de Nabeul',
      schoolShort: 'IPEIN',
      degree: {
        en: 'Preparatory classes, Mathematics–Physics track',
        fr: 'Cycle préparatoire Math-Physique',
      },
      country: { en: 'Tunisia', fr: 'Tunisie' },
      start: '2021-09',
      end: '2023-06',
      note: {
        en: 'Ranked 101 of 1,780 in the national engineering entrance exam.',
        fr: 'Rang 101/1780 au concours national d’entrée aux écoles d’ingénieurs.',
      },
    },
  ],

  credentials: [
    {
      name: 'TOEIC',
      value: { en: '990 / 990', fr: '990 / 990' },
      note: { en: 'Maximum score', fr: 'Score maximal' },
    },
  ],

  languages: [
    { name: { en: 'Arabic', fr: 'Arabe' }, code: 'AR', level: 'native' },
    { name: { en: 'French', fr: 'Français' }, code: 'FR', level: 'C1' },
    {
      name: { en: 'English', fr: 'Anglais' },
      code: 'EN',
      level: 'C1',
      note: { en: 'TOEIC 990/990', fr: 'TOEIC 990/990' },
    },
  ],
}
