import type { Language } from './content'
import { resourcesSummary } from './editorial-summaries'

const links = {
  ibm: 'https://skillsbuild.org/adult-learners',
  ibmFr: 'https://skillsbuild.org/fr/adult-learners',
  microsoft: 'https://learn.microsoft.com/training/',
  openLearn: 'https://www.open.edu/openlearn/free-courses/full-catalogue',
  fun: 'https://www.fun-mooc.fr/fr/',
  itu: 'https://academy.itu.int/',
  unesco: 'https://www.unesco.org/en/articles/ai-competency-framework-teachers',
  unescoFr: 'https://www.unesco.org/fr/articles/referentiel-de-competences-en-ia-pour-les-enseignants',
}

type ResourceLink = { label: string; href: string; language?: Language }
type Resource = { name: string; mark?: string; description: string; access?: string; links: ResourceLink[] }
type ResourcesContent = {
  title: string
  intro: string
  learningTitle: string
  learning: Resource[]
  researchTitle: string
  researchIntro: string
  research: Resource[]
  notice: string
  insightsTitle: string
  articles: { title: string; paragraphs: string[] }[]
  closing: { title: string; text: string }
}

export const resources = {
  en: {
    ...resourcesSummary,
    learningTitle: 'External learning resources',
    learning: [
      {
        name: 'IBM SkillsBuild',
        mark: 'ibm-skillsbuild',
        description: 'Training for adults in AI, digital technology and workplace skills.',
        access: 'Free online learning. English and French entry points.',
        links: [
          { label: 'IBM SkillsBuild in English', href: links.ibm, language: 'en' },
          { label: 'IBM SkillsBuild in French', href: links.ibmFr, language: 'fr' },
        ],
      },
      {
        name: 'Microsoft Learn',
        mark: 'microsoft-learn',
        description: 'Self-paced modules and learning paths for Microsoft technologies, including cloud services, data and AI.',
        access: 'Free training. English and French content is available, with coverage varying by module. Certification exams may carry a fee.',
        links: [{ label: 'Explore Microsoft Learn training', href: links.microsoft }],
      },
      {
        name: 'OpenLearn',
        mark: 'openlearn',
        description: 'Short courses from The Open University on work, digital skills and a wide range of academic subjects.',
        access: 'The linked catalogue lists free courses. English is widely available. Check the catalogue’s language filter for other options.',
        links: [{ label: 'Browse the OpenLearn catalogue', href: links.openLearn, language: 'en' }],
      },
      {
        name: 'France Université Numérique',
        mark: 'fun-mooc',
        description: 'Online courses from higher education institutions across technology, professional skills and other disciplines.',
        access: 'Free courses are available. Some optional certificates carry a fee. French and English availability varies by course.',
        links: [{ label: 'Browse FUN MOOC in French', href: links.fun, language: 'fr' }],
      },
      {
        name: 'ITU Academy',
        mark: 'itu-academy',
        description: 'Training from the International Telecommunication Union in connectivity, telecommunications and digital policy.',
        access: 'The catalogue includes English and French courses. Some courses carry a fee, shown on the course page.',
        links: [{ label: 'Explore ITU Academy', href: links.itu }],
      },
    ],
    researchTitle: 'Research & Perspectives',
    researchIntro: 'Selected references on academic research, educational innovation and digital inclusion.',
    research: [{
      name: 'UNESCO AI competency framework for teachers',
      description: 'A reference for teacher development that covers AI foundations, ethics and practical use in teaching.',
      links: [
        { label: 'Read the UNESCO framework in English', href: links.unesco, language: 'en' },
        { label: 'Read the UNESCO framework in French', href: links.unescoFr, language: 'fr' },
      ],
    }],
    notice: 'External resources are shared for information. Inclusion does not imply partnership, affiliation or endorsement.',
    insightsTitle: 'GAP Insights',
    articles: [{
      title: 'From digital access to digital capability',
      paragraphs: [
        'Access to technology is only the beginning. The ability to use technology confidently, critically and productively is what creates meaningful opportunities.',
        'Effective digital learning should connect new tools with real professional and everyday challenges. Whether preparing a business proposal, managing information, communicating across languages or exploring artificial intelligence, the objective is practical capability and greater independence.',
        'At GAP International, we believe technology is most valuable when it strengthens human potential.',
      ],
    }],
    closing: {
      title: 'Beyond access to information',
      text: "Our curated resources are a starting point. GAP International's broader commitment is to help individuals, organizations and communities turn knowledge into practical capabilities through structured learning, professional guidance and real-world application.",
    },
  },
  fr: {
    title: 'Le savoir ouvre des horizons',
    intro: 'L’apprentissage ne s’arrête pas à l’obtention d’un diplôme ou à l’exercice d’une profession. Découvrez une sélection de ressources, de travaux de recherche et de perspectives pratiques pour continuer à apprendre, à s’adapter et à évoluer.',
    learningTitle: 'Ressources de formation externes',
    learning: [
      {
        name: 'IBM SkillsBuild',
        mark: 'ibm-skillsbuild',
        description: 'Formations pour adultes en intelligence artificielle, technologies numériques et compétences professionnelles.',
        access: 'Formations gratuites en ligne. Accès en français et en anglais.',
        links: [
          { label: 'IBM SkillsBuild en français', href: links.ibmFr, language: 'fr' },
          { label: 'IBM SkillsBuild en anglais', href: links.ibm, language: 'en' },
        ],
      },
      {
        name: 'Microsoft Learn',
        mark: 'microsoft-learn',
        description: 'Modules et parcours à suivre à son rythme sur les technologies Microsoft, dont le cloud, les données et l’IA.',
        access: 'Formations gratuites. Des contenus existent en français et en anglais selon les modules. Les examens de certification peuvent être payants.',
        links: [{ label: 'Découvrir les formations Microsoft Learn', href: links.microsoft }],
      },
      {
        name: 'OpenLearn',
        mark: 'openlearn',
        description: 'Cours courts de The Open University sur le travail, les compétences numériques et diverses disciplines universitaires.',
        access: 'Le catalogue proposé répertorie des cours gratuits, largement disponibles en anglais. Le filtre de langues permet de vérifier les autres options.',
        links: [{ label: 'Consulter le catalogue OpenLearn en anglais', href: links.openLearn, language: 'en' }],
      },
      {
        name: 'France Université Numérique',
        mark: 'fun-mooc',
        description: 'Cours en ligne d’établissements d’enseignement supérieur en technologie, compétences professionnelles et autres disciplines.',
        access: 'Des cours sont accessibles gratuitement. Certains certificats facultatifs sont payants. Les langues, dont le français et l’anglais, varient selon les cours.',
        links: [{ label: 'Consulter le catalogue FUN MOOC', href: links.fun, language: 'fr' }],
      },
      {
        name: 'ITU Academy',
        mark: 'itu-academy',
        description: 'Formations de l’Union internationale des télécommunications sur la connectivité, les télécommunications et les politiques numériques.',
        access: 'Le catalogue propose des cours en français et en anglais. Certains cours sont payants. Les tarifs figurent sur les fiches concernées.',
        links: [{ label: 'Consulter les formations de l’ITU Academy', href: links.itu }],
      },
    ],
    researchTitle: 'Recherche et perspectives',
    researchIntro: 'Une sélection de références sur la recherche universitaire, l’innovation pédagogique et l’inclusion numérique.',
    research: [{
      name: 'Référentiel de compétences en IA pour les enseignants de l’UNESCO',
      description: 'Un cadre pour la formation des enseignants qui aborde les fondamentaux de l’IA, l’éthique et les usages pédagogiques.',
      links: [
        { label: 'Lire le référentiel de l’UNESCO en français', href: links.unescoFr, language: 'fr' },
        { label: 'Lire le référentiel de l’UNESCO en anglais', href: links.unesco, language: 'en' },
      ],
    }],
    notice: 'Les ressources externes sont proposées à titre informatif. Leur présence ne vaut ni partenariat, ni affiliation, ni approbation.',
    insightsTitle: 'Les perspectives de GAP',
    articles: [{
      title: 'De l’accès au numérique à la maîtrise des compétences',
      paragraphs: [
        'L’accès aux technologies n’est qu’un point de départ. C’est la capacité à les utiliser avec confiance, discernement et efficacité qui crée de véritables opportunités.',
        'L’apprentissage du numérique doit relier les nouveaux outils aux défis concrets de la vie professionnelle et quotidienne. Qu’il s’agisse de préparer une proposition commerciale, de gérer l’information, de communiquer dans plusieurs langues ou d’explorer l’intelligence artificielle, l’objectif reste l’acquisition de compétences pratiques et d’une plus grande autonomie.',
        'Chez GAP International, nous croyons que la technologie prend tout son sens lorsqu’elle renforce le potentiel humain.',
      ],
    }],
    closing: {
      title: 'Au-delà de l’accès à l’information',
      text: 'Les ressources que nous sélectionnons constituent un point de départ. L’engagement de GAP International est d’accompagner les individus, les organisations et les communautés dans la transformation des connaissances en compétences concrètes, à travers un apprentissage structuré, un accompagnement professionnel et des applications pratiques.',
    },
  },
} satisfies Record<Language, ResourcesContent>

export type { Resource }
