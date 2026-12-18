import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, LockKeyhole } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useSite } from '@/components/site-layout'
import { pageHead } from '@/page-head'
import './clean-senegal.css'

const path = '/initiatives/clean-senegal'
export const Route = createFileRoute('/initiatives/clean-senegal')({
  head: () => pageHead(path, 'Clean Senegal 2032 | GAP International',
    'A proposed nationwide initiative to improve the living environment, build environmental citizenship and create sustainable local employment.'),
  component: CleanSenegal,
})

const pillarsEn = [
  ['Mass communication', 'A continuous national media campaign across television, radio, social media and community channels.'],
  ['Environmental education', 'Practical environmental habits in schools, families, workplaces and public spaces.'],
  ['Community mobilization', 'Local leadership, citizen participation and long-term accountability in neighborhoods and villages.'],
  ['Circular economy', 'Waste prevention, sorting, safe recovery, composting and viable recycling services.'],
  ['International cooperation', 'Training, technical expertise, equipment, licensed educational media and partnerships.'],
  ['Digital transformation', 'Transparent reporting, hotspot mapping, service coordination and impact measurement.'],
  ['Inclusive employment', 'Safe, paid work and green enterprise opportunities for women and unemployed young adults.'],
] as const

const opportunitiesEn = [
  ['Public institutions & municipalities', 'Co-design pilots, coordinate reliable collection and maintenance, and establish local oversight.'],
  ['Media & creative partners', 'Contribute airtime, production, storytelling and sustained audience engagement.'],
  ['Corporate sponsors & funders', 'Support recurring operations, local employment and measurable community improvements.'],
  ['Technical & international partners', 'Share training, technology, equipment, research and practical experience.'],
] as const

const pillarsFr = [
  [
    "Communication de masse",
    "Une campagne nationale permanente à la télévision, à la radio, sur les réseaux sociaux et dans les communautés."
  ],
  [
    "Éducation environnementale",
    "Des gestes écoresponsables au quotidien dans les écoles, les familles, les lieux de travail et les espaces publics."
  ],
  [
    "Mobilisation communautaire",
    "Leadership local, participation citoyenne et responsabilisation durable dans les quartiers et villages."
  ],
  [
    "Économie circulaire",
    "Prévention des déchets, tri, valorisation sécurisée, compostage et filières de recyclage viables."
  ],
  [
    "Coopération internationale",
    "Formation, expertise technique, équipements, contenus éducatifs autorisés et partenariats."
  ],
  [
    "Transformation numérique",
    "Suivi transparent, cartographie des dépôts sauvages, coordination des services et mesure de l’impact."
  ],
  [
    "Emploi inclusif",
    "Des emplois rémunérés et sûrs et des opportunités d’entrepreneuriat vert pour les femmes et les jeunes adultes sans emploi."
  ]
] as const

const opportunitiesFr = [
  [
    "Institutions publiques et collectivités",
    "Concevoir ensemble les projets pilotes, organiser des services de collecte et d’entretien fiables et assurer un suivi local."
  ],
  [
    "Médias et acteurs de la création",
    "Contribuer par du temps d’antenne, la production de contenus, le partage d’expériences et la mobilisation durable du public."
  ],
  [
    "Entreprises, sponsors et bailleurs",
    "Soutenir les opérations récurrentes, l’emploi local et des améliorations communautaires mesurables."
  ],
  [
    "Partenaires techniques et internationaux",
    "Partager formations, technologies, équipements, recherche et expériences pratiques."
  ]
] as const

function CleanSenegal() {
  const { language, consult } = useSite()
  const tr = (en: string, fr: string) => language === 'fr' ? fr : en
  const pillars = language === 'fr' ? pillarsFr : pillarsEn
  const opportunities = language === 'fr' ? opportunitiesFr : opportunitiesEn
  return (
    <main className="clean-page" id="main" tabIndex={-1} lang={language}>
      <section className="clean-hero">
        <div className="shell clean-hero-grid">
          <div>
            <p className="clean-eyebrow">{tr("A GAP International initiative · In development", "Une initiative de GAP International · En cours de conception")}</p>
            <h1>{tr("Clean Senegal ", "Sénégal Propre ")}<span>2032</span></h1>
            <p className="clean-tagline">{tr("Clean communities.", "Des communautés propres.")}<br />{tr("Empowered people.", "Des citoyens autonomes.")}<br />{tr("Sustainable futures.", "Un avenir durable.")}</p>
            <p className="clean-intro">{tr("A proposed national movement to change everyday environmental habits, improve public spaces and create lasting economic opportunities across Senegal.", "Un projet de mouvement national pour transformer les habitudes environnementales au quotidien, améliorer les espaces publics et créer des opportunités économiques durables partout au Sénégal.")}</p>
            <div className="clean-actions">
              <Button className="clean-primary" type="button" onClick={(event) => consult(event, tr('Clean Senegal 2032 — Partnership inquiry', 'Sénégal Propre 2032 — Demande de partenariat'), 3)}>{tr("Become a partner ", "Devenir partenaire ")}<ArrowRight size={18} aria-hidden="true" /></Button>
              <a className="clean-link" href="#clean-strategy">{tr("Explore the strategy ", "Découvrir la stratégie ")}<ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="clean-hero-visual">
            <figure className="clean-field-photo">
              <img src="/images/clean-senegal/roadside-dumping.webp" alt={tr("A large accumulation of waste beside a road in Senegal", "Important dépôt de déchets au bord d’une route au Sénégal")} width={1400} height={654} loading="eager" fetchPriority="high" />
              <figcaption>{tr("Roadside waste accumulation, Senegal · Original field photograph, August 2026", "Accumulation de déchets au bord d’une route au Sénégal · Photo originale de terrain, août 2026")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="shell clean-facts" aria-label={tr("Proposed project ambitions", "Ambitions proposées du projet")}>
        <div><strong>{tr("5+ years", "5 ans et plus")}</strong><span>{tr("Continuous awareness campaign", "Campagne permanente de sensibilisation")}</span></div>
        <div><strong>{tr("14 regions", "14 régions")}</strong><span>{tr("Long-term national ambition", "Ambition nationale à long terme")}</span></div>
        <div><strong>{tr("7 pillars", "7 piliers")}</strong><span>{tr("One integrated strategy", "Une stratégie intégrée")}</span></div>
      </section>

      <section className="shell clean-section clean-split" aria-labelledby="clean-mission">
        <div><p className="clean-eyebrow">{tr("Our purpose", "Notre ambition")}</p><h2 id="clean-mission">{tr("Beyond a cleanup campaign", "Au-delà d’une campagne de nettoyage")}</h2></div>
        <div>
          <p className="clean-lead">{tr("A clean environment should become a shared habit, not an occasional event.", "Un environnement propre doit devenir une habitude collective, et non un événement ponctuel.")}</p>
          <p>{tr("We propose a long-term coalition of municipalities, national institutions, residents, community leaders, media and businesses. Positive public messaging must be supported by dependable waste services and sustainable, paid local work.", "Nous proposons une coalition durable réunissant les communes, les institutions nationales, les habitants, les responsables communautaires, les médias et les entreprises. La sensibilisation positive doit s’accompagner de services de gestion des déchets fiables et d’emplois locaux rémunérés et pérennes.")}</p>
          <p>{tr("Consistency, constancy, continuity and sustainability are the four principles that guide the initiative.", "La cohérence, la constance, la continuité et la durabilité sont les quatre principes qui guident cette initiative.")}</p>
        </div>
      </section>

      <section className="shell clean-section" aria-labelledby="clean-field-title">
        <div className="clean-field-heading">
          <div><p className="clean-eyebrow">{tr("On the ground", "Sur le terrain")}</p><h2 id="clean-field-title">{tr("The reality we need to change", "La réalité que nous devons changer")}</h2></div>
          <p>{tr("These original photographs document environmental challenges in Senegal. They provide context for the initiative, not evidence of completed project activities.", "Ces photographies originales documentent les difficultés environnementales au Sénégal. Elles illustrent le contexte du projet et non les résultats d’actions déjà réalisées.")}</p>
        </div>
        <div className="clean-field-grid">
          <figure className="clean-field-photo">
            <img src="/images/clean-senegal/public-road.webp" alt={tr("Roadside public space with scattered waste and overgrown vegetation", "Espace public en bordure de route avec déchets épars et végétation non entretenue")} width={1000} height={467} loading="lazy" decoding="async" />
            <figcaption>{tr("Public roadside space and maintenance needs · August 2026", "Espace public en bordure de route et besoins d’entretien · Août 2026")}</figcaption>
          </figure>
          <figure className="clean-field-photo">
            <img src="/images/clean-senegal/discarded-waste.webp" alt={tr("Discarded plastic containers and bags beside a masonry wall", "Bidons et sacs en plastique abandonnés au pied d’un mur")} width={374} height={800} loading="lazy" decoding="async" />
            <figcaption>{tr("Discarded household waste · August 2026", "Déchets ménagers abandonnés · Août 2026")}</figcaption>
          </figure>
        </div>
      </section>

      <section className="shell clean-section" id="clean-strategy" aria-labelledby="clean-pillar-title">
        <p className="clean-eyebrow">{tr("The strategy", "La stratégie")}</p>
        <h2 id="clean-pillar-title">{tr("Seven ways to make change last", "Sept piliers pour un changement durable")}</h2>
        <ul className="clean-pillar-grid" role="list">
          {pillars.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ul>
      </section>

      <section className="clean-media" aria-labelledby="clean-media-title">
        <div className="shell clean-section clean-split">
          <div><p className="clean-eyebrow">{tr("Flagship campaign", "Campagne phare")}</p><h2 id="clean-media-title">{tr("Show the future we can build", "Montrons l’avenir que nous pouvons construire")}</h2><p className="clean-media-sub">{tr("Every day. For at least five years.", "Chaque jour. Pendant au moins cinq ans.")}</p></div>
          <div>
            <p className="clean-lead">{tr("Inspire people with the benefits of living in clean, healthy and welcoming communities.", "Donnons envie de vivre dans des communautés propres, saines et accueillantes.")}</p>
            <p>{tr("We plan to build an authorized audiovisual library featuring Senegalese and international examples of responsible waste practices, recycling, beautiful public spaces and community well-being.", "Nous prévoyons de constituer une médiathèque audiovisuelle autorisée présentant des exemples sénégalais et internationaux de gestion responsable des déchets, de recyclage, de beaux espaces publics et de bien-être collectif.")}</p>
            <ul className="clean-cadence" role="list">
              <li><strong>{tr("Daily", "Chaque jour")}</strong><span>{tr("Short television, radio and social media messages", "Messages courts à la télévision, à la radio et sur les réseaux sociaux")}</span></li>
              <li><strong>{tr("Weekly", "Chaque semaine")}</strong><span>{tr("Local and international community stories", "Reportages sur les communautés locales et internationales")}</span></li>
              <li><strong>{tr("Monthly", "Chaque mois")}</strong><span>{tr("Green jobs and enterprise profiles", "Portraits de travailleurs et d’entreprises de l’économie verte")}</span></li>
              <li><strong>{tr("Quarterly", "Chaque trimestre")}</strong><span>{tr("Transparent progress reporting", "Publication transparente des progrès")}</span></li>
            </ul>
            <p className="clean-muted">{tr("The media library will be published as content and permissions are secured.", "La médiathèque sera publiée au fur et à mesure de l’acquisition des contenus et des autorisations nécessaires.")}</p>
          </div>
        </div>
      </section>

      <section className="shell clean-section clean-split" aria-labelledby="clean-employment">
        <div><p className="clean-eyebrow">{tr("Community economic empowerment", "Autonomisation économique des communautés")}</p><h2 id="clean-employment">{tr("Cleaner streets. More livelihoods.", "Des rues plus propres. Davantage d’emplois.")}</h2></div>
        <div><p className="clean-lead">{tr("Women and young adults should be at the center of the transformation.", "Les femmes et les jeunes adultes doivent être au cœur de cette transformation.")}</p>
          <p>{tr("Potential paid opportunities include waste collection and logistics, women-led cooperatives, safe sorting and recycling, composting, tree nurseries, landscaping, equipment maintenance and digital storytelling.", "Les perspectives d’emploi rémunéré comprennent la collecte et la logistique des déchets, les coopératives dirigées par des femmes, le tri et le recyclage sécurisés, le compostage, les pépinières, l’entretien des espaces verts, la maintenance des équipements et la création de contenus numériques.")}</p>
          <p>{tr("We will prioritize training, worker safety and recurring funding. Essential services should not depend indefinitely on volunteers.", "Nous privilégierons la formation, la sécurité des travailleurs et les financements récurrents. Les services essentiels ne doivent pas dépendre indéfiniment du bénévolat.")}</p>
        </div>
      </section>

      <section className="shell clean-section clean-split" aria-labelledby="clean-pilot">
        <div><p className="clean-eyebrow">{tr("From concept to action", "De la conception à l’action")}</p><h2 id="clean-pilot">{tr("Start locally. Scale what works.", "Agir localement. Étendre ce qui fonctionne.")}</h2></div>
        <div><p>{tr("We propose evaluating Keur Guilaye / Keur Moussa and a complementary urban site in Dakar as potential pilot communities. Site selection, financing and service arrangements are still to be confirmed.", "Nous proposons d’étudier Keur Guilaye / Keur Moussa ainsi qu’un site urbain complémentaire à Dakar pour accueillir les projets pilotes. Le choix des sites, le financement et l’organisation des services restent à confirmer.")}</p>
          <ol className="clean-steps">
            <li><strong>{tr("Listen and establish a baseline.", "Écouter et établir un état des lieux.")}</strong>{tr(" Consult local stakeholders and document environmental challenges.", " Consulter les acteurs locaux et documenter les problèmes environnementaux.")}</li>
            <li><strong>{tr("Test a practical model.", "Expérimenter un modèle concret.")}</strong>{tr(" Combine regular services, positive communications and paid local employment.", " Associer des services réguliers, une communication positive et des emplois locaux rémunérés.")}</li>
            <li><strong>{tr("Measure and replicate.", "Évaluer et reproduire.")}</strong>{tr(" Report on collection reliability, dumping hotspots, sustained jobs and participation before expanding.", " Rendre compte de la régularité de la collecte, des dépôts sauvages, des emplois pérennes et de la participation avant d’étendre le programme.")}</li>
          </ol>
        </div>
      </section>

      <section className="shell clean-section" id="clean-partners" aria-labelledby="clean-partner-title">
        <p className="clean-eyebrow">{tr("A national coalition", "Une coalition nationale")}</p><h2 id="clean-partner-title">{tr("Build this with us", "Construisons ensemble")}</h2>
        <p className="clean-partner-intro">{tr("We invite dialogue with the City of Dakar, municipalities, SONAGED (the national integrated waste management company), community leaders, media, businesses, funders and international development organizations.", "Nous invitons la Ville de Dakar, les communes, la Société nationale de gestion intégrée des déchets (SONAGED), les responsables communautaires, les médias, les entreprises, les bailleurs et les organismes internationaux de développement à engager le dialogue.")}</p>
        <ul className="clean-partner-grid" role="list">
          {opportunities.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ul>
        <div className="clean-resource">
          <LockKeyhole size={26} aria-hidden="true"/>
          <div><h3>{tr("Partner & investor resource center", "Espace partenaires et investisseurs")}</h3><p>{tr("Detailed plans, budgets, partnership proposals and research are reserved for approved organizations. The restricted resource folder requires individual authorization. Request a briefing through GAP International if you would like to discuss access.", "Les plans détaillés, les budgets, les propositions de partenariat et les études sont réservés aux organisations approuvées. L’espace documentaire nécessite une autorisation individuelle. Contactez GAP International pour demander une présentation et discuter des modalités d’accès.")}</p><a className="clean-link" href="https://drive.google.com/drive/folders/1F1O3gKAEkPKHGboneD6DJoa-prSAr1wZ" target="_blank" rel="noopener noreferrer">{tr("Open restricted partner resources", "Accéder aux ressources réservées aux partenaires")} <ArrowRight size={16} aria-hidden="true" /></a></div>
          <Button type="button" className="clean-primary" onClick={(event) => consult(event, tr('Clean Senegal 2032 — Request a partner briefing', 'Sénégal Propre 2032 — Demande de présentation partenaire'), 3)}>{tr("Request a briefing ", "Demander une présentation ")}<ArrowRight size={18} aria-hidden="true" /></Button>
        </div>
        <p className="clean-muted">{tr("This initiative is in development. No funding, official endorsement, confirmed partners or operational results are claimed.", "Cette initiative est en cours de conception. Aucun financement, soutien institutionnel officiel, partenariat confirmé ou résultat opérationnel n’est revendiqué.")}</p>
      </section>
    </main>
  )
}
