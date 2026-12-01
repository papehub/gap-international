import { aboutSummary, impactSummary } from './editorial-summaries'
import { copy } from './content'
import type { Language } from './content'

type Section = {
  heading: string
  text: string
  emphasis?: boolean
}

type EditorialContent = {
  title: string
  descriptor?: string
  intro: string
  sections: Section[]
}

export const about: Record<Language, EditorialContent> = {
  en: {
    title: aboutSummary.title,
    descriptor: 'Strategy · Technology · Education',
    intro: aboutSummary.intro,
    sections: [
      {
        heading: 'Who we are',
        text: 'GAP International is a Senegal-based consulting and professional development organization. GAP stands for Global Assistance Program, the historical name behind GAP International.',
      },
      {
        heading: 'Our purpose',
        text: 'Community development is central to our mission. Our advisory and professional development work provides the economic foundation for that mission. We seek to connect knowledge with practice, technology with people, and ambition with opportunity.',
      },
      {
        heading: 'Our experience',
        text: 'GAP draws on more than 25 years of its founder’s professional experience in the United States, spanning enterprise technology, service delivery, operations and project coordination. That background informs how we assess needs, organize work and support adoption.',
      },
      {
        heading: 'Our values',
        text: 'We value practical learning, integrity and discretion. We listen first, adapt our work to each setting and respect the confidentiality of the people and organizations we work with.',
      },
      {
        heading: 'Our international perspective',
        text: 'Based in Senegal and working in English and French, GAP brings an international perspective to local priorities. We adapt methods to the languages, working practices and needs of the people who will use them.',
      },
    ],
  },
  fr: {
    title: 'Une expertise professionnelle. Une vocation humaine.',
    descriptor: 'Stratégie · Technologie · Éducation',
    intro: 'GAP International conjugue expérience professionnelle internationale, conseil stratégique, technologie et éducation pour accompagner les organisations, les individus et les communautés dans le renforcement de leurs capacités, l’élargissement de leurs opportunités et leur développement durable.',
    sections: [
      {
        heading: 'Qui nous sommes',
        text: 'GAP International est une organisation de conseil et de développement professionnel basée au Sénégal. Le sigle GAP vient de Global Assistance Program, le nom historique à l’origine de GAP International.',
      },
      {
        heading: 'Notre raison d’être',
        text: 'Le développement des communautés est au cœur de notre mission. Nos activités de conseil et de développement professionnel en constituent le socle économique. Nous cherchons à relier le savoir à la pratique, la technologie aux personnes et l’ambition aux opportunités.',
      },
      {
        heading: 'Notre expérience',
        text: 'GAP s’appuie sur plus de 25 ans d’expérience professionnelle de son fondateur aux États-Unis dans les technologies d’entreprise, la prestation de services, les opérations et la coordination de projets. Ce parcours éclaire notre manière d’analyser les besoins, d’organiser le travail et d’accompagner l’adoption de nouvelles pratiques.',
      },
      {
        heading: 'Nos valeurs',
        text: 'Nous privilégions l’apprentissage par la pratique, l’intégrité et la discrétion. Nous commençons par écouter, adaptons notre démarche à chaque contexte et respectons la confidentialité des personnes et des organisations avec lesquelles nous travaillons.',
      },
      {
        heading: 'Notre ouverture internationale',
        text: 'Ancrés au Sénégal, nous travaillons en français et en anglais et abordons les priorités locales avec une ouverture internationale. Nous adaptons nos méthodes aux langues, aux pratiques et aux besoins des personnes qui les utiliseront.',
      },
    ],
  },
}

type ImpactContent = EditorialContent & { activityNote: Section }

export const impact: Record<Language, ImpactContent> = {
  en: {
    title: impactSummary.title,
    intro: impactSummary.intro,
    sections: [
      {
        heading: 'Professional and organizational development',
        text: 'Our current advisory and development offers focus on practical skills and better ways of working. Professional coaching and workplace English are examples of the support we offer.',
      },
      {
        heading: 'Education and digital inclusion',
        text: 'We aim to make practical digital skills more accessible. Digital literacy workshops and introductory AI education are possible formats for future learning initiatives.',
      },
      {
        heading: 'Community engagement',
        emphasis: true,
        text: 'We welcome conversations with educators and community organizations about local learning needs. A workshop or pilot could be developed once priorities, roles and resources are agreed.',
      },
    ],
    activityNote: {
      heading: 'Documented activities',
      text: 'We will share accounts of individual activities once their scope and supporting evidence have been reviewed and any necessary permissions are in place.',
    },
  },
  fr: {
    title: copy.fr.impactTitle,
    intro: 'Nous concentrons notre action sur trois domaines qui aident les organisations, les personnes et les communautés à mettre le savoir en pratique et à élargir l’accès à la technologie et aux opportunités.',
    sections: [
      {
        heading: 'Développement professionnel et organisationnel',
        text: 'Nos offres actuelles de conseil et de développement professionnel portent sur les compétences pratiques et l’amélioration des méthodes de travail. Le coaching et l’anglais professionnel font partie des accompagnements proposés.',
      },
      {
        heading: 'Éducation et inclusion numérique',
        text: 'Nous souhaitons rendre les compétences numériques pratiques plus accessibles. Des ateliers de culture numérique et d’initiation à l’intelligence artificielle sont des formats envisageables pour de futures initiatives.',
      },
      {
        heading: 'Engagement communautaire',
        emphasis: true,
        text: 'Nous souhaitons échanger avec les acteurs éducatifs et associatifs sur les besoins locaux de formation. Un atelier ou un projet pilote pourrait être conçu après accord sur les priorités, les rôles et les moyens.',
      },
    ],
    activityNote: {
      heading: 'Activités documentées',
      text: 'Nous présenterons des activités précises après examen de leur périmètre et des éléments qui les documentent, et après obtention des autorisations nécessaires.',
    },
  },
}
