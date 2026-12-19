import { useState } from 'react'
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
  ['Residents and neighborhood leaders','Suggest a street and tell us who collects waste there, how often and what goes wrong.'],
  ['Waste operators and recyclers','Help verify collection routes, acceptable materials, costs and backup options for a missed pickup.'],
  ['Universities','Review the study design, pair student teams with local mentors and help evaluate the findings.'],
  ['Senegalese diaspora','Contribute a short video you own or introduce a researcher, trainer or operator.'],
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
  ['Habitants et responsables de quartier','Proposez une rue et indiquez qui y collecte les déchets, à quelle fréquence et avec quelles difficultés.'],
  ['Opérateurs et récupérateurs','Vérifiez les circuits, les matières acceptées, les coûts et les solutions de secours si une collecte est manquée.'],
  ['Universités','Examinez le protocole, associez les étudiants à des encadrants locaux et contribuez à l’évaluation.'],
  ['Diaspora sénégalaise','Proposez une courte vidéo dont vous détenez les droits ou présentez un chercheur, un formateur ou un opérateur.'],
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

const examples=[
['Ghana','Ghana','Collecting_Plastic_Pollution_in_Ghana.jpg','Fquasie','CC BY-SA 4.0','One small stretch of street','Un petit bout de rue','At Ghana’s Regional Maritime University, volunteers collect plastic litter by hand. A small group can start with one familiar spot.','À la Regional Maritime University au Ghana, des bénévoles ramassent les plastiques à la main. Un petit groupe peut commencer par un lieu familier.','In Keur Guilaye, ask three neighbors to choose one stretch outside their homes. Confirm where the bags will go, then spend 15 minutes together each week. Check the same spot after a month.','À Keur Guilaye, trois voisins pourraient choisir un bout de rue devant chez eux. Après avoir vérifié où déposer les sacs, ils y consacreraient 15 minutes par semaine. Au bout d’un mois, la rue reste-t-elle propre ?'],
['Indonesia','Indonésie','Bank_Sampah_Induk_Kebumen.jpg','DARMAS BS 9','CC BY-SA 4.0','One shop, one sack','Une boutique, un sac','At Indonesian waste banks, neighbors bring sorted recyclables to be weighed and recorded. This is the entrance to the waste bank in Kebumen.','Dans les banques de déchets indonésiennes, les habitants apportent des matières triées. Chaque dépôt est pesé et enregistré. Voici l’entrée de celle de Kebumen.','Ask a local recycler which bottles they accept and when they can collect one sack. Once agreed, one willing shopkeeper and five families could try a single pickup before collecting more.','Demander à un récupérateur quelles bouteilles il accepte et quand il peut enlever un sac. Une fois d’accord, un boutiquier volontaire et cinq familles pourraient tester un premier enlèvement avant de recommencer.'],
['Rwanda','Rwanda','Nyandungu_Entry.jpg','Fikiri-jenly','CC0','A wetland becomes a park','Un marais devient un parc','In Kigali, residents joined community work at Nyandungu in 2017. The restored wetland now welcomes walkers and cyclists.','En 2017, des habitants de Kigali ont participé aux travaux communautaires à Nyandungu. Le marais restauré accueille aujourd’hui promeneurs et cyclistes.','Which space in Keur Guilaye could become a garden? Who could maintain it year-round?','Quel espace à Keur Guilaye pourrait devenir un jardin ? Qui pourrait l’entretenir toute l’année ?'],
['Japan','Japon','Kamikatsucho-zero-waste-center.jpeg','Wikimedia Commons','CC0','A second life for everyday objects','Une seconde vie pour nos objets','At Kamikatsu’s Zero Waste Center, residents can give useful items another home through the Kurukuru reuse shop.','Au centre zéro déchet de Kamikatsu, les habitants peuvent donner une seconde vie à leurs objets grâce à la boutique de réemploi Kurukuru.','Could a neighborhood cooperative run a weekly exchange for tools, books and household goods?','Une coopérative de quartier pourrait-elle organiser chaque semaine une bourse aux outils, livres et articles ménagers ?'],
['Germany','Allemagne','Pfandautomat-edeka-bottle-return-machine.jpg','Nicolas Bouliane','CC BY-SA 4.0','A reason to bring bottles back','Une bonne raison de rapporter ses bouteilles','At participating stores, shoppers return eligible containers to a machine and get their deposit back.','Dans les magasins participants, les clients rapportent les emballages consignés à un automate pour récupérer leur consigne.','Could local shops test a simple bottle return with a beverage supplier, starting with a hand count?','Des boutiques pourraient-elles tester la consigne avec un fournisseur de boissons, en commençant par un comptage manuel ?']];

const directories: Record<string,string> = {
  "Collecting_Plastic_Pollution_in_Ghana.jpg": "7/7a/",
  "Pfandautomat-edeka-bottle-return-machine.jpg": "f/fc/",
  "Launch_of_the_Environment_Week_2017-_Umuganda_at_Nyandungu_Wetland_-_34574217880.jpg": "1/10/",
  "Bank_Sampah_Induk_Kebumen.jpg": "6/64/",
  "Kamikatsucho-zero-waste-center.jpeg": "6/63/",
  "Nyandungu_Entry.jpg": "3/38/"
}
const photoUrl = (file:string) => 'https://upload.wikimedia.org/wikipedia/commons/'+directories[file]+file
const license = (name:string) => 'https://creativecommons.org/'+(name==='CC0'?'publicdomain/zero/1.0/':'licenses/by-sa/4.0/')

function CleanSenegal() {
  const [selected, setSelected] = useState(0)
  const example = examples[selected]
  const { language, consult } = useSite()
  const tr = (en: string, fr: string) => language === 'fr' ? fr : en
  const lang = language === "fr" ? 1 : 0
  const pillars = language === 'fr' ? pillarsFr : pillarsEn
  const opportunities = language === 'fr' ? opportunitiesFr : opportunitiesEn
  return (
    <main className="clean-page" id="main" tabIndex={-1} lang={language}>
      <section className="clean-hero">
        <div className="shell clean-hero-grid">
          <div>
            <p className="clean-eyebrow">{tr("A GAP International initiative · In development", "Une initiative de GAP International · En cours de conception")}</p>
            <h1>{tr("Clean Senegal ", "Sénégal Propre ")}<span>2032</span></h1>
            <p className="clean-tagline">{tr('What happens the day after a cleanup?', 'Et le lendemain du nettoyage ?')}</p>
            <p className="clean-intro">{tr('Our proposal brings residents, researchers and waste operators together to keep streets clean year-round, create paid local work and share what works across Senegal.', 'Notre projet réunit habitants, chercheurs et professionnels des déchets pour garder les rues propres toute l’année, créer des emplois locaux et partager les solutions efficaces à travers le Sénégal.')}</p>
            <div className="clean-actions">
              <a className="clean-link" href="#ideas">{tr("Five ideas from abroad","Cinq idées venues d’ailleurs")} ↓</a>
              <Button className="clean-primary" type="button" onClick={(event) => consult(event, tr('Clean Senegal 2032 — Partnership inquiry', 'Sénégal Propre 2032 — Demande de partenariat'), 3)}>{tr("Become a partner ", "Devenir partenaire ")}<ArrowRight size={18} aria-hidden="true" /></Button>
              <a className="clean-link" href="#research">{tr("Explore the field study ", "Découvrir l’étude ")}<ArrowRight size={16} aria-hidden="true" /></a>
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

      <section className="shell clean-section clean-split" id="research">
        <div><p className="clean-eyebrow">{tr('An invitation to universities','Un appel aux universités')}</p>
        <h2>{tr('A year after cleanup day, what keeps a street clean?', 'Un an après le nettoyage, comment garder une rue propre ?')}</h2></div>
        <div><p className="clean-lead">{tr('We invite Senegalese and international researchers to design a field study with residents and waste workers.', 'Nous invitons les chercheurs sénégalais et internationaux à concevoir une étude de terrain avec les habitants et les professionnels des déchets.')}</p>
        <p>{tr('We propose two settings to assess first, Keur Guilaye in the commune of Keur Moussa and an urban neighborhood in Dakar. Residents would select observation points and record conditions before work begins, then after 7, 30, 90 and 365 days.', 'Nous proposons d’étudier deux terrains, Keur Guilaye dans la commune de Keur Moussa et un quartier urbain de Dakar. Les habitants choisiraient les lieux à observer avant le début des activités, puis à 7, 30, 90 et 365 jours.')}</p>
        <p>{tr('Can a weekly Wolof radio reminder tied to a confirmed pickup reduce dumping? Compare similar streets, log missed collections and costs, and share findings with residents first. A missed truck calls for a different response than a missed message.', 'Un rappel hebdomadaire en wolof à la radio, lié à une collecte confirmée, peut-il réduire les dépôts sauvages ? Comparons des rues similaires, relevons les collectes manquées et les coûts, puis présentons les résultats aux habitants en premier. Si le camion ne passe pas, un rappel de plus ne suffit pas.')}</p>
        <button type="button" className="clean-link" onClick={e=>consult(e,tr('Clean Senegal 2032 — Research collaboration','Sénégal Propre 2032 — Collaboration scientifique'),3)}>{tr('Propose a research collaboration','Proposer une collaboration scientifique')} ↗</button></div>
      </section>
      <section className="shell clean-section clean-gallery" id="ideas">
        <p className="clean-eyebrow">{tr('From around the world','Regards sur le monde')}</p>
        <h2>{tr('What could work on your street?','Et dans votre quartier ?')}</h2>
        <div className="clean-tabs">{examples.map((item,i)=><button type="button" key={item[0]} aria-pressed={i===selected} onClick={()=>setSelected(i)}>{item[lang]}</button>)}</div>
        <div className="clean-split" aria-live="polite">
          <figure><a href={photoUrl(example[2])} target="_blank" rel="noreferrer"><img loading="lazy" src={"/images/clean-senegal/"+example[2]+".webp"} alt={example[5+lang]}/></a>
          <figcaption><a href={'https://commons.wikimedia.org/wiki/File:'+example[2]}>{example[3]}</a> · <a href={license(example[4])}>{example[4]}</a> · {tr("Resized for web","Format web réduit")}</figcaption></figure>
          <div><h3>{example[5+lang]}</h3><p>{example[7+lang]}</p><aside><strong>{tr('A small test in Senegal','Un essai au Sénégal')}</strong>{example[9+lang]}</aside>
          {selected===2 && <a className="clean-link" href="https://commons.wikimedia.org/wiki/File:Launch_of_the_Environment_Week_2017-_Umuganda_at_Nyandungu_Wetland_-_34574217880.jpg">{tr('See community work in 2017','Voir les travaux communautaires en 2017')} ↗</a>}</div>
        </div>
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

      <section className="shell clean-section clean-split" id="continuity">
        <div><p className="clean-eyebrow">{tr('Independent and nonpartisan','Indépendance et neutralité politique')}</p><h2>{tr('Who keeps it going?', 'Qui prend le relais ?')}</h2></div>
        <div><p className="clean-lead">{tr('Each pilot would name a local lead and a backup, agree on a collection route and secure funds for paid work before launch.', 'Avant le lancement, chaque site désignerait un responsable local et son suppléant, conviendrait d’un circuit de collecte et garantirait le financement des emplois prévus.')}</p>
        <p>{tr('We would check existing plans with the commune, SONAGED, PROMOGED and local collectors. We would build on SETAL SUNU GOX by following the same locations between mobilization days.', 'Nous vérifierions les dispositifs existants avec la commune, la SONAGED, le PROMOGED et les collecteurs locaux. Pour prolonger la démarche de SETAL SUNU GOX, nous suivrions les mêmes lieux entre les journées de mobilisation.')}</p>
        <p>{tr('Community representatives would review costs and missed pickups quarterly. Independent financial review, multiple sponsors and written handover plans would help work continue through leadership changes.', 'Chaque trimestre, des représentants des habitants examineraient les coûts et les collectes manquées. Un contrôle financier indépendant, plusieurs financeurs et des consignes de passation écrites favoriseraient la continuité en cas de changement de direction.')}</p>
        <p>{tr('Once results hold and costs are understood, a participating community could mentor a neighboring one for six months.', 'Une fois les résultats durables et les coûts connus, une communauté pourrait accompagner une localité voisine pendant six mois.')}</p></div>
      </section>
      <section className="shell clean-section" id="clean-partners" aria-labelledby="clean-partner-title">
        <p className="clean-eyebrow">{tr("A national coalition", "Une coalition nationale")}</p><h2 id="clean-partner-title">{tr("Build this with us", "Construisons ensemble")}</h2>
        <p className="clean-partner-intro">{tr("We invite dialogue with the City of Dakar, municipalities, SONAGED (the national integrated waste management company), community leaders, media, businesses, funders and international development organizations.", "Nous invitons la Ville de Dakar, les communes, la Société nationale de gestion intégrée des déchets (SONAGED), les responsables communautaires, les médias, les entreprises, les bailleurs et les organismes internationaux de développement à engager le dialogue.")}</p>
        <ul className="clean-partner-grid" role="list">
          {opportunities.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p><button type="button" className="clean-link" onClick={e=>consult(e,tr('Clean Senegal 2032','Sénégal Propre 2032')+' — '+title,3)}>{tr('Start a conversation','Prendre contact')} ↗</button></li>)}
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
