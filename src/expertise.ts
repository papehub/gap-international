import { copy } from './content'
import { pageHead } from './page-head'

export const expertiseKeys = ['advisory', 'development', 'community'] as const
export type Expertise = (typeof expertiseKeys)[number]
export const expertisePaths = expertiseKeys.map((key) => `/expertise/${key}`)

type Detail = {
  intro: string
  audience: string
  services: [string, string][]
  format: string
  deliverables: string[]
  contact: string
}

export const expertiseCopy = {
  en: {
    back: 'All expertise',
    audience: 'Who we work with',
    services: 'Scope of work',
    format: 'How we work',
    deliverables: 'Potential deliverables',
    resources: 'Brochure',
    view: 'View brochure (PNG)',
    download: 'Download brochure (PNG)',
    caption: 'Illustration of a facilitated workshop.',
    details: {
      advisory: {
        intro: 'Turn strategic priorities into practical decisions, coordinated projects and digital tools your team can use with confidence.',
        audience: 'Business leaders, small and medium-sized enterprises, and institutions in Senegal or working across markets.',
        services: [
          ['Strategy and operational improvement', 'Review priorities, responsibilities and bottlenecks. Clarify what to change first and how to track progress.'],
          ['Project coordination', 'Define scope, milestones, responsibilities and reporting so teams can coordinate decisions and manage delivery.'],
          ['Digital adoption', 'Assess how work gets done, select tools that fit, and plan how staff will adopt shared files, collaboration tools and reporting practices.'],
          ['International business development', 'Assess market-entry priorities, prepare for cross-border discussions and identify information needed before making commitments.'],
        ],
        format: 'A focused diagnostic, an advisory engagement or support through implementation, depending on the priorities agreed with your team.',
        deliverables: ['A prioritized roadmap with milestones and measures', 'A workflow map and recommendations for improving operations', 'A project plan with responsibilities and a reporting schedule'],
        contact: 'Discuss an advisory need',
      },
      development: {
        intro: 'Develop the communication, leadership and digital skills that make everyday work more effective. Coaching and training start from the situations people face on the job.',
        audience: 'Executives, managers, professionals and teams who work in English or French, including people who collaborate across borders.',
        services: [
          ['Executive coaching and business English', 'Practice leading meetings, presenting decisions, writing clear professional messages and communicating with international colleagues.'],
          ['Digital foundations', 'Build confidence with file and cloud organization, effective online meetings, shared documents and routine reporting.'],
          ['Applied AI and digital productivity', 'Work on more advanced tasks such as summarizing information and preparing reports. Practice checking outputs, protecting sensitive information and deciding when human review is needed.'],
        ],
        format: 'One-to-one coaching or facilitated group training. Foundational sessions establish core habits. More advanced sessions apply them to realistic professional tasks.',
        deliverables: ['A learning plan agreed with the participant or team', 'Practice exercises and reusable communication or reporting templates', 'A checklist for applying and reviewing new practices at work'],
        contact: 'Discuss a development need',
      },
      community: {
        intro: 'Help more people access the digital skills, professional English and practical learning that can widen their options for work and study.',
        audience: 'Young people, adult learners and job seekers, as well as educators, community organizations and institutions interested in developing learning initiatives.',
        services: [
          ['Digital access and skills', 'Explore practical sessions on using shared devices, organizing documents and navigating online learning or public resources safely.'],
          ['English and employability', 'Design exercises for workplace introductions, job searches, applications and everyday professional communication.'],
          ['Institutional collaboration', 'Discuss how a local organization could help identify learner needs, host sessions and gather participant feedback.'],
        ],
        format: 'These are areas for proposed initiatives. Workshop, pilot or train-the-facilitator formats can be developed with local organizations once needs, resources and responsibilities are agreed.',
        deliverables: ['A learner needs assessment and an outline for a pilot', 'A facilitator guide and accessible practice materials', 'A plan to gather participant feedback and assess next steps'],
        contact: 'Discuss a community initiative',
      },
    },
  },
  fr: {
    back: 'Toutes nos expertises',
    audience: 'À qui s’adresse notre accompagnement',
    services: 'Domaines d’intervention',
    format: 'Modalités d’accompagnement',
    deliverables: 'Exemples de livrables possibles',
    resources: 'Brochure',
    view: 'Consulter la brochure (PNG)',
    download: 'Télécharger la brochure (PNG)',
    caption: 'Illustration d’un atelier animé en équipe.',
    details: {
      advisory: {
        intro: 'Traduisons vos priorités stratégiques en décisions concrètes, en projets coordonnés et en outils numériques que vos équipes peuvent s’approprier.',
        audience: 'Dirigeants, PME et institutions au Sénégal, dans l’espace francophone ou actifs sur plusieurs marchés.',
        services: [
          ['Stratégie et amélioration des opérations', 'Examiner les priorités, les responsabilités et les points de blocage. Définir les premières actions et les moyens de suivre leur mise en œuvre.'],
          ['Coordination de projets', 'Préciser le périmètre, les étapes, les responsabilités et les modalités de suivi pour faciliter les décisions et la coordination des équipes.'],
          ['Adoption des outils numériques', 'Analyser les pratiques de travail, choisir des outils adaptés et préparer leur adoption pour le partage de fichiers, la collaboration et le suivi des activités.'],
          ['Développement international', 'Évaluer les priorités d’accès à de nouveaux marchés, préparer les échanges et préciser les informations à réunir avant de s’engager.'],
        ],
        format: 'Un diagnostic ciblé, une mission de conseil ou un appui à la mise en œuvre, selon les priorités convenues avec votre équipe.',
        deliverables: ['Une feuille de route priorisée avec des jalons et des indicateurs de suivi', 'Une cartographie des processus et des pistes d’amélioration', 'Un plan de projet précisant les responsabilités et le calendrier de suivi'],
        contact: 'Échanger sur un besoin de conseil',
      },
      development: {
        intro: 'Développez des compétences en communication, en management et dans les usages numériques. Le coaching et la formation s’appuient sur des situations professionnelles concrètes.',
        audience: 'Dirigeants, managers, professionnels et équipes du Sénégal et de l’espace francophone, notamment ceux qui travaillent aussi en anglais.',
        services: [
          ['Coaching de dirigeants et anglais professionnel', 'S’exercer à animer une réunion, à présenter une décision, à rédiger un message clair et à communiquer avec des interlocuteurs internationaux.'],
          ['Fondamentaux numériques', 'Structurer ses fichiers et espaces partagés, organiser des réunions en ligne et préparer des documents de suivi.'],
          ['IA appliquée et productivité numérique', 'S’exercer à des tâches plus avancées, comme la synthèse d’informations ou la préparation de rapports. Vérifier les résultats, protéger les données sensibles et prévoir une validation humaine lorsque nécessaire.'],
        ],
        format: 'Coaching individuel ou formation en groupe. Les séances d’initiation installent les pratiques de base, puis le perfectionnement les applique à des situations de travail réalistes.',
        deliverables: ['Un parcours défini avec la personne ou l’équipe', 'Des exercices et des modèles réutilisables pour la communication ou le suivi', 'Une liste de repères pour appliquer les acquis et faire le point en situation de travail'],
        contact: 'Échanger sur un besoin de formation',
      },
      community: {
        intro: 'Élargir l’accès aux compétences numériques, à l’anglais professionnel et aux apprentissages qui ouvrent des perspectives d’emploi et de formation.',
        audience: 'Jeunes, adultes en formation et demandeurs d’emploi, ainsi que les acteurs éducatifs, associations et institutions souhaitant développer des initiatives au Sénégal et dans l’espace francophone.',
        services: [
          ['Accès et compétences numériques', 'Envisager des ateliers pratiques sur l’usage d’équipements partagés, l’organisation de documents et l’accès sûr aux ressources et formations en ligne.'],
          ['Anglais et employabilité', 'Concevoir des exercices pour se présenter, chercher un emploi, préparer une candidature et communiquer dans des situations professionnelles courantes.'],
          ['Collaboration avec les acteurs locaux', 'Étudier comment une structure locale pourrait identifier les besoins, accueillir des séances et recueillir les retours des participants.'],
        ],
        format: 'Ces pistes concernent des initiatives à construire. Le choix entre un atelier, un projet pilote ou une formation d’animateurs dépendra des besoins, des moyens et des responsabilités convenus avec les structures intéressées.',
        deliverables: ['Une analyse des besoins et une proposition de projet pilote', 'Un guide d’animation et des supports d’exercice accessibles', 'Une méthode pour recueillir les retours et définir la suite'],
        contact: 'Échanger sur une initiative communautaire',
      },
    },
  },
} satisfies Record<'en' | 'fr', { details: Record<Expertise, Detail>; [key: string]: string | Record<Expertise, Detail> }>

export function expertiseHead(key: Expertise) {
  const [title] = copy.en.expertise[expertiseKeys.indexOf(key)]
  return pageHead(`/expertise/${key}`, `${title} | GAP International`, expertiseCopy.en.details[key].intro)
}
