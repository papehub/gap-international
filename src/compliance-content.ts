import type { Language } from './content'

type Section = {
  heading: string
  paragraphs?: string[]
  details?: [string, string][]
}

const registration = {
  brand: 'GAP International',
  name: 'GLOBAL ASSISTANCE PROGRAM',
  acronym: 'G.A.P',
  proprietor: 'Mamadou Boye Diallo',
  ninea: '011281566',
  rccm: 'SN THS 2024 A 7113',
  telephone: '+221 77 303 5866',
}
const host = 'Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107'
const hostTelephone = '+1 650 319 8930'
const operator = `${registration.proprietor}, trading as ${registration.name} (GAP International)`
const operatorFr = `${registration.proprietor}, exploitant sous le nom commercial ${registration.name} (GAP International)`

export const compliance: Record<Language, {
  label: string
  contact: string
  legal: { title: string; intro: string; sections: Section[] }
  privacy: { title: string; intro: string; sections: Section[] }
}> = {
  en: {
    label: 'Website information',
    contact: 'Contact',
    legal: {
      title: 'Legal Notice',
      intro: 'Publisher, business registration and hosting information for the GAP International website.',
      sections: [
        {
          heading: 'Website publisher',
          details: [
            ['Public brand', registration.brand],
            ['Registered commercial name', registration.name],
            ['Registered acronym', registration.acronym],
            ['Registered proprietor', registration.proprietor],
            ['Publication director', registration.proprietor],
            ['Legal form', 'Sole proprietorship'],
            ['Registered business telephone', registration.telephone],
            ['Registered establishment and proprietor’s domicile', 'Keur Guilaye, Commune de Keur Moussa, Thiès, Senegal'],
            ['RCCM', `${registration.rccm} · registered 13 December 2024`],
            ['NINEA', `${registration.ninea} · registered 19 December 2024`],
          ],
        },
        {
          heading: 'Hosting',
          paragraphs: [`${host}, United States. Cloudflare Pages is the hosting service for this release. Telephone: ${hostTelephone}.`],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      intro: 'How GAP International handles inquiries, optional Anta questions, website requests and your browser language preference.',
      sections: [
        {
          heading: 'Controller and purpose',
          paragraphs: [`${operator}, is the controller for website inquiries and Anta questions. The registered establishment is in Keur Guilaye, Commune de Keur Moussa, Thiès, Senegal. GAP uses the information to review your inquiry, reply and follow up on the services or collaboration you ask about.`],
        },
        {
          heading: 'Website inquiries',
          paragraphs: [
            'When the direct form is enabled and you submit it, our server processes your name, email address, optional organization, topic and message. We use Resend to forward the inquiry to GAP’s OVHcloud mailbox. Replies go to the address you enter. You may also email us directly.',
            'The copy option writes the address or draft to your device clipboard when you select it. Your device settings may retain or sync clipboard content. Avoid including sensitive information unrelated to your inquiry.',
          ],
        },
        {
          heading: 'Anta — optional AI assistant',
          paragraphs: [
            'When Anta is available, visitors can choose to ask questions about GAP International. The question and selected chat language are sent to the OpenAI API to generate a reply. Please do not enter names, contact details or confidential or sensitive information. You can use the contact form or email instead.',
            'GAP does not keep a chat history in its website application; the temporary conversation disappears when the page is closed or reloaded. The API request disables response storage, but OpenAI may retain abuse-monitoring logs including prompts and replies, normally for up to 30 days, subject to its applicable data controls and exceptions. OpenAI does not use API data for model training by default unless data sharing is enabled.',
            'Cloudflare Turnstile verifies requests to Anta to prevent abuse. It may process IP address, browser and other technical signals for security and fraud prevention. Anta does not send messages or act on a visitor’s behalf; its answers may be inaccurate.',
          ],
        },
        {
          heading: 'Providers, logs and browser storage',
          paragraphs: [
            'Cloudflare Pages hosts this website. Its hosting and security systems may process request data such as IP address, requested URL, time and browser or device information to deliver, protect and troubleshoot the site. The GAP mailbox uses OVHcloud email delivery. Your own email provider also handles mail you send.',
            'The application stores the EN or FR preference in browser local storage. Clearing site data removes it. The application does not include advertising or analytics trackers. Security services, including Turnstile when Anta is used, may use technical browser data. The protected preview uses Cloudflare Access, which may use session cookies and record sign-in events.',
          ],
        },
        {
          heading: 'Retention and deletion',
          paragraphs: ['GAP retains inquiries that do not lead to a client engagement for 12 months after the last contact, unless applicable law requires longer retention.'],
        },
        {
          heading: 'International processing',
          paragraphs: ['Cloudflare, OpenAI when Anta is used, and the email delivery chain, including Resend and OVHcloud, may process data outside Senegal.'],
        },
        {
          heading: 'Your rights',
          paragraphs: ['Under Senegalese Law No. 2008-12, you may request access to or correction of your data, object to processing on legitimate grounds, or request deletion where the law allows. Send requests to the email address below. We may need to verify your identity. You may also contact the CDP.'],
        },
      ],
    },
  },
  fr: {
    label: 'Informations sur le site',
    contact: 'Contact',
    legal: {
      title: 'Mentions légales',
      intro: 'Identification de l’éditeur, immatriculation et hébergement du site de GAP International.',
      sections: [
        {
          heading: 'Éditeur du site',
          details: [
            ['Marque publique', registration.brand],
            ['Nom commercial enregistré', registration.name],
            ['Sigle enregistré', registration.acronym],
            ['Exploitant enregistré', registration.proprietor],
            ['Directeur de la publication', registration.proprietor],
            ['Forme juridique', 'Entreprise individuelle'],
            ['Téléphone professionnel enregistré', registration.telephone],
            ['Établissement enregistré et domicile de l’exploitant', 'Keur Guilaye, Commune de Keur Moussa, Thiès, Sénégal'],
            ['RCCM', `${registration.rccm} · immatriculé le 13 décembre 2024`],
            ['NINEA', `${registration.ninea} · enregistré le 19 décembre 2024`],
          ],
        },
        {
          heading: 'Hébergement',
          paragraphs: [`${host}, États-Unis. Cloudflare Pages est le service d’hébergement de cette version. Téléphone : ${hostTelephone}.`],
        },
      ],
    },
    privacy: {
      title: 'Politique de confidentialité',
      intro: 'Traitement des demandes, des questions facultatives adressées à Anta, des requêtes techniques et de la préférence de langue sur le site de GAP International.',
      sections: [
        {
          heading: 'Responsable et finalités du traitement',
          paragraphs: [`${operatorFr}, est le responsable du traitement des demandes et des questions adressées à Anta. L’établissement enregistré est situé à Keur Guilaye, Commune de Keur Moussa, Thiès, Sénégal. GAP utilise ces informations pour examiner votre demande, y répondre et assurer le suivi des prestations ou collaborations qui vous intéressent.`],
        },
        {
          heading: 'Demandes en ligne',
          paragraphs: [
            'Lorsque le formulaire d’envoi direct est activé et que vous le soumettez, notre serveur traite vos nom, adresse e-mail, organisation (facultative), sujet et message. Resend transmet la demande à la boîte OVHcloud de GAP. Nous répondons à l’adresse indiquée. Vous pouvez aussi nous écrire directement.',
            'Si vous choisissez de copier l’adresse ou le texte, le contenu est placé dans le presse-papiers de votre appareil. Selon vos réglages, il peut y être conservé ou synchronisé. Évitez de communiquer des informations sensibles sans rapport avec votre demande.',
          ],
        },
        {
          heading: 'Anta — assistante virtuelle facultative',
          paragraphs: [
            'Lorsque Anta est disponible, les visiteurs peuvent lui poser des questions sur GAP International. La question et la langue de discussion choisie sont transmises à l’interface de programmation d’OpenAI pour générer une réponse. Ne saisissez pas de noms, de coordonnées ni d’informations confidentielles ou sensibles. Vous pouvez utiliser le formulaire de contact ou nous écrire par courriel.',
            'GAP ne conserve pas d’historique des conversations dans son application web ; la conversation temporaire disparaît à la fermeture ou au rechargement de la page. La requête désactive l’enregistrement des réponses, mais OpenAI peut conserver des journaux de surveillance des abus incluant les questions et réponses, normalement jusqu’à 30 jours, conformément à ses paramètres de traitement et aux exceptions applicables. Par défaut, OpenAI n’utilise pas les données de son interface de programmation pour entraîner ses modèles, sauf activation du partage des données.',
            'Cloudflare Turnstile vérifie les requêtes à Anta afin de prévenir les abus. Il peut traiter l’adresse IP, des informations sur le navigateur et d’autres signaux techniques à des fins de sécurité et de prévention des fraudes. Anta n’envoie pas de messages et n’agit pas au nom des visiteurs ; ses réponses peuvent être inexactes.',
          ],
        },
        {
          heading: 'Prestataires, journaux techniques et stockage local',
          paragraphs: [
            'Cloudflare Pages héberge ce site. Ses systèmes d’hébergement et de sécurité peuvent traiter l’adresse IP, l’URL demandée, l’heure et des informations sur le navigateur ou l’appareil pour fournir, sécuriser et dépanner le service. La messagerie de GAP utilise le service de courrier d’OVHcloud. Votre propre prestataire traite aussi les courriels que vous envoyez.',
            'Le site mémorise votre choix EN ou FR dans le stockage local de votre navigateur. Vous pouvez le supprimer en effaçant les données du site. L’application n’intègre aucun traceur publicitaire ni outil d’analyse d’audience. Les services de sécurité, dont Turnstile lors de l’utilisation d’Anta, peuvent utiliser des données techniques du navigateur. La préversion protégée utilise Cloudflare Access, qui peut déposer des cookies de session et journaliser les tentatives de connexion.',
          ],
        },
        {
          heading: 'Conservation et suppression',
          paragraphs: ['GAP conserve pendant 12 mois après le dernier contact les demandes qui ne débouchent pas sur une relation client, sauf obligation légale de conservation plus longue.'],
        },
        {
          heading: 'Traitements hors du Sénégal',
          paragraphs: ['Cloudflare, OpenAI lorsque vous utilisez Anta, et les prestataires de messagerie, dont Resend et OVHcloud, peuvent traiter des données hors du Sénégal.'],
        },
        {
          heading: 'Vos droits',
          paragraphs: ['La loi sénégalaise n° 2008-12 prévoit des droits d’accès et de rectification, d’opposition pour des motifs légitimes et de suppression dans les conditions prévues par la loi. Adressez vos demandes au courriel ci-dessous. Une vérification de votre identité peut être nécessaire. Vous pouvez également contacter la CDP.'],
        },
      ],
    },
  },
}
