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
const operator = `${registration.proprietor}, trading as ${registration.name} (GAP International)`
const operatorFr = `${registration.proprietor}, exploitant sous le nom commercial ${registration.name} (GAP International)`

export const compliance: Record<Language, {
  draft: string
  contact: string
  legal: { title: string; intro: string; sections: Section[] }
  privacy: { title: string; intro: string; sections: Section[] }
}> = {
  en: {
    draft: 'Draft for owner approval',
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
            ['Legal form', 'Sole proprietorship'],
            ['Registered business telephone', registration.telephone],
            ['Registered establishment', 'Keur Guilaye, Commune de Keur Moussa, Thiès, Senegal'],
            ['RCCM', `${registration.rccm} · registered 13 December 2024`],
            ['NINEA', `${registration.ninea} · registered 19 December 2024`],
          ],
        },
        {
          heading: 'Hosting',
          paragraphs: [`${host}, United States. Cloudflare Pages hosts the V4 preview and is the planned host for the public website. The applicable contracting entity and hosting telephone are pending confirmation.`],
        },
        {
          heading: 'Publication details pending confirmation',
          paragraphs: ['Before publication, confirm the address that satisfies the proprietor domicile requirement, and the publication director and editorial contact as applicable. The registration address above identifies the establishment.'],
        },
      ],
    },
    privacy: {
      title: 'Privacy Policy',
      intro: 'How GAP International handles inquiries, website requests and your browser language preference.',
      sections: [
        {
          heading: 'Controller and purpose',
          paragraphs: [`${operator}, is the controller for inquiries. The registered establishment is in Keur Guilaye, Commune de Keur Moussa, Thiès, Senegal. GAP uses the information to review your inquiry, reply and follow up on the services or collaboration you ask about.`],
        },
        {
          heading: 'Inquiries and email drafts',
          paragraphs: [
            'The draft form asks for name, work email, organization, topic and message. These fields are needed to use the form. You can also email us directly. The form prepares the message in your browser and passes it to your chosen email app. There is no form submission to a GAP website server. Your email app or provider may save a draft. GAP receives the inquiry when you send the message.',
            'The copy option writes the draft to your device clipboard when you select it. Your device settings may retain or sync clipboard content. Avoid including sensitive information unrelated to your inquiry.',
          ],
        },
        {
          heading: 'Providers, logs and browser storage',
          paragraphs: [
            'Cloudflare Pages serves the V4 preview and is the planned public website host. Its hosting and security systems may process request data such as IP address, requested URL, time and browser or device information to deliver, protect and troubleshoot the site. The GAP mailbox uses OVHcloud email delivery. Your own email provider also handles mail you send. Account-specific access, log retention and email backup settings are pending confirmation.',
            'The application stores the EN or FR preference in browser local storage. Clearing site data removes it. The audited application does not set cookies or include analytics, advertising or tracking code. The protected preview uses Cloudflare Access, which may use session cookies and record sign-in events. Confirm the provider settings and log retention before publication.',
          ],
        },
        {
          heading: 'Retention and deletion',
          paragraphs: ['The proposed retention period is 12 months after the last contact for inquiries that do not lead to a client engagement, subject to owner confirmation and applicable law. Confirm deletion procedures, backup expiry and separate retention periods for client records and technical logs before publication.'],
        },
        {
          heading: 'International processing',
          paragraphs: ['Cloudflare and the email delivery chain, including OVHcloud, may process data outside Senegal. Confirm with the CDP whether the processing requires a declaration or authorization. Confirm the applicable countries, providers and safeguards, and address any required notification or authorization with Senegal’s Commission de Protection des Données Personnelles (CDP) before publication.'],
        },
        {
          heading: 'Your rights',
          paragraphs: ['Under Senegalese Law No. 2008-12, you may request access to or correction of your data, object to processing on legitimate grounds, or request deletion where the law allows. Send requests to the email address below. We may need to verify your identity. You may also contact the CDP.'],
        },
      ],
    },
  },
  fr: {
    draft: 'Projet soumis à l’approbation du propriétaire',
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
            ['Forme juridique', 'Entreprise individuelle'],
            ['Téléphone professionnel enregistré', registration.telephone],
            ['Établissement enregistré', 'Keur Guilaye, Commune de Keur Moussa, Thiès, Sénégal'],
            ['RCCM', `${registration.rccm} · immatriculé le 13 décembre 2024`],
            ['NINEA', `${registration.ninea} · enregistré le 19 décembre 2024`],
          ],
        },
        {
          heading: 'Hébergement',
          paragraphs: [`${host}, États-Unis. Cloudflare Pages héberge la préversion V4 et est l’hébergeur prévu pour le site public. L’entité contractante et le numéro de téléphone de l’hébergeur restent à confirmer.`],
        },
        {
          heading: 'Informations à confirmer avant publication',
          paragraphs: ['Confirmer l’adresse à publier au titre du domicile de l’exploitant, ainsi que le nom du directeur de la publication et, le cas échéant, du responsable de la rédaction. L’adresse ci-dessus désigne l’établissement enregistré.'],
        },
      ],
    },
    privacy: {
      title: 'Politique de confidentialité',
      intro: 'Traitement des demandes, des requêtes techniques et de la préférence de langue sur le site de GAP International.',
      sections: [
        {
          heading: 'Responsable et finalités du traitement',
          paragraphs: [`${operatorFr}, est le responsable du traitement des demandes. L’établissement enregistré est situé à Keur Guilaye, Commune de Keur Moussa, Thiès, Sénégal. GAP utilise ces informations pour examiner votre demande, y répondre et assurer le suivi des prestations ou collaborations qui vous intéressent.`],
        },
        {
          heading: 'Demandes et brouillons de courriel',
          paragraphs: [
            'Le formulaire demande votre nom, votre adresse professionnelle, votre organisation, le sujet et votre message. Ces champs sont nécessaires pour préparer le brouillon. Vous pouvez aussi nous écrire directement. Le formulaire prépare le message dans votre navigateur et le transmet à la messagerie de votre choix. Il n’envoie pas de formulaire à un serveur web de GAP. Votre messagerie peut enregistrer le brouillon. GAP reçoit la demande lorsque vous envoyez le courriel.',
            'Si vous choisissez de copier le texte, le brouillon est placé dans le presse-papiers de votre appareil. Selon vos réglages, il peut y être conservé ou synchronisé. Évitez de communiquer des informations sensibles sans rapport avec votre demande.',
          ],
        },
        {
          heading: 'Prestataires, journaux techniques et stockage local',
          paragraphs: [
            'Cloudflare Pages héberge la préversion V4 et est l’hébergeur prévu pour le site public. Ses systèmes d’hébergement et de sécurité peuvent traiter l’adresse IP, l’URL demandée, l’heure et des informations sur le navigateur ou l’appareil pour fournir, sécuriser et dépanner le service. La messagerie de GAP utilise le service de courrier d’OVHcloud. Votre propre prestataire traite aussi les courriels que vous envoyez. Les paramètres d’accès, de conservation des journaux et de sauvegarde des courriels restent à confirmer.',
            'Le site mémorise votre choix EN ou FR dans le stockage local de votre navigateur. Vous pouvez le supprimer en effaçant les données du site. L’application auditée ne dépose pas de cookies et n’intègre aucun code d’analyse d’audience, de publicité ou de suivi. La préversion protégée utilise Cloudflare Access, qui peut déposer des cookies de session et journaliser les tentatives de connexion. Les paramètres des prestataires et la durée de conservation des journaux restent à confirmer.',
          ],
        },
        {
          heading: 'Conservation et suppression',
          paragraphs: ['Une durée de 12 mois après le dernier contact est proposée pour les demandes qui ne débouchent pas sur une relation client, sous réserve de validation et des obligations applicables. Confirmer les procédures de suppression, le délai d’expiration des sauvegardes et les durées propres aux dossiers clients et aux journaux techniques avant publication.'],
        },
        {
          heading: 'Traitements hors du Sénégal',
          paragraphs: ['Cloudflare et les prestataires de messagerie, dont OVHcloud, peuvent traiter des données hors du Sénégal. Confirmer auprès de la CDP si le traitement doit faire l’objet d’une déclaration ou d’une autorisation. Les pays concernés, les prestataires et les garanties doivent être confirmés, ainsi que les formalités de notification ou d’autorisation auprès de la Commission de Protection des Données Personnelles (CDP).'],
        },
        {
          heading: 'Vos droits',
          paragraphs: ['La loi sénégalaise n° 2008-12 prévoit des droits d’accès et de rectification, d’opposition pour des motifs légitimes et de suppression dans les conditions prévues par la loi. Adressez vos demandes au courriel ci-dessous. Une vérification de votre identité peut être nécessaire. Vous pouvez également contacter la CDP.'],
        },
      ],
    },
  },
}
