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

const pillars = [
  ['Mass communication', 'A continuous national media campaign across television, radio, social media and community channels.'],
  ['Environmental education', 'Practical environmental habits in schools, families, workplaces and public spaces.'],
  ['Community mobilization', 'Local leadership, citizen participation and long-term accountability in neighborhoods and villages.'],
  ['Circular economy', 'Waste prevention, sorting, safe recovery, composting and viable recycling services.'],
  ['International cooperation', 'Training, technical expertise, equipment, licensed educational media and partnerships.'],
  ['Digital transformation', 'Transparent reporting, hotspot mapping, service coordination and impact measurement.'],
  ['Inclusive employment', 'Safe, paid work and green enterprise opportunities for women and unemployed young adults.'],
] as const

const opportunities = [
  ['Public institutions & municipalities', 'Co-design pilots, coordinate reliable collection and maintenance, and establish local oversight.'],
  ['Media & creative partners', 'Contribute airtime, production, storytelling and sustained audience engagement.'],
  ['Corporate sponsors & funders', 'Support recurring operations, local employment and measurable community improvements.'],
  ['Technical & international partners', 'Share training, technology, equipment, research and practical experience.'],
] as const

function CleanSenegal() {
  const { language, consult } = useSite()
  return (
    <main className="clean-page" id="main" tabIndex={-1} lang="en">
      <section className="clean-hero">
        <div className="shell clean-hero-grid">
          <div>
            <p className="clean-eyebrow">A GAP International initiative · In development</p>
            {language === 'fr' && <p className="clean-language-note" lang="fr">Projet en cours de conception. Cette présentation est actuellement disponible en anglais.</p>}
            <h1>Clean Senegal <span>2032</span></h1>
            <p className="clean-tagline">Clean communities.<br />Empowered people.<br />Sustainable futures.</p>
            <p className="clean-intro">A proposed national movement to change everyday environmental habits, improve public spaces and create lasting economic opportunities across Senegal.</p>
            <div className="clean-actions">
              <Button className="clean-primary" type="button" onClick={(event) => consult(event, 'Clean Senegal 2032 — Partnership inquiry', 3)}>Become a partner <ArrowRight size={18} aria-hidden="true" /></Button>
              <a className="clean-link" href="#clean-strategy">Explore the strategy <ArrowRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="clean-hero-visual">
            <figure className="clean-field-photo">
              <img src="/images/clean-senegal/roadside-dumping.webp" alt="A large accumulation of waste beside a road in Senegal" width={1400} height={654} loading="eager" fetchPriority="high" />
              <figcaption>Roadside waste accumulation, Senegal · Original field photograph, August 2026</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="shell clean-facts" aria-label="Proposed project ambitions">
        <div><strong>5+ years</strong><span>Continuous awareness campaign</span></div>
        <div><strong>14 regions</strong><span>Long-term national ambition</span></div>
        <div><strong>7 pillars</strong><span>One integrated strategy</span></div>
      </section>

      <section className="shell clean-section clean-split" aria-labelledby="clean-mission">
        <div><p className="clean-eyebrow">Our purpose</p><h2 id="clean-mission">Beyond a cleanup campaign</h2></div>
        <div>
          <p className="clean-lead">A clean environment should become a shared habit, not an occasional event.</p>
          <p>We propose a long-term coalition of municipalities, national institutions, residents, community leaders, media and businesses. Positive public messaging must be supported by dependable waste services and sustainable, paid local work.</p>
          <p>Consistency, constancy, continuity and sustainability are the four principles that guide the initiative.</p>
        </div>
      </section>

      <section className="shell clean-section" aria-labelledby="clean-field-title">
        <div className="clean-field-heading">
          <div><p className="clean-eyebrow">On the ground</p><h2 id="clean-field-title">The reality we need to change</h2></div>
          <p>These original photographs document environmental challenges in Senegal. They provide context for the initiative, not evidence of completed project activities.</p>
        </div>
        <div className="clean-field-grid">
          <figure className="clean-field-photo">
            <img src="/images/clean-senegal/public-road.webp" alt="Roadside public space with scattered waste and overgrown vegetation" width={1000} height={467} loading="lazy" decoding="async" />
            <figcaption>Public roadside space and maintenance needs · August 2026</figcaption>
          </figure>
          <figure className="clean-field-photo">
            <img src="/images/clean-senegal/discarded-waste.webp" alt="Discarded plastic containers and bags beside a masonry wall" width={374} height={800} loading="lazy" decoding="async" />
            <figcaption>Discarded household waste · August 2026</figcaption>
          </figure>
        </div>
      </section>

      <section className="shell clean-section" id="clean-strategy" aria-labelledby="clean-pillar-title">
        <p className="clean-eyebrow">The strategy</p>
        <h2 id="clean-pillar-title">Seven ways to make change last</h2>
        <ul className="clean-pillar-grid" role="list">
          {pillars.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ul>
      </section>

      <section className="clean-media" aria-labelledby="clean-media-title">
        <div className="shell clean-section clean-split">
          <div><p className="clean-eyebrow">Flagship campaign</p><h2 id="clean-media-title">Show the future we can build</h2><p className="clean-media-sub">Every day. For at least five years.</p></div>
          <div>
            <p className="clean-lead">Inspire people with the benefits of living in clean, healthy and welcoming communities.</p>
            <p>We plan to build an authorized audiovisual library featuring Senegalese and international examples of responsible waste practices, recycling, beautiful public spaces and community well-being.</p>
            <ul className="clean-cadence" role="list">
              <li><strong>Daily</strong><span>Short television, radio and social media messages</span></li>
              <li><strong>Weekly</strong><span>Local and international community stories</span></li>
              <li><strong>Monthly</strong><span>Green jobs and enterprise profiles</span></li>
              <li><strong>Quarterly</strong><span>Transparent progress reporting</span></li>
            </ul>
            <p className="clean-muted">The media library will be published as content and permissions are secured.</p>
          </div>
        </div>
      </section>

      <section className="shell clean-section clean-split" aria-labelledby="clean-employment">
        <div><p className="clean-eyebrow">Community economic empowerment</p><h2 id="clean-employment">Cleaner streets. More livelihoods.</h2></div>
        <div><p className="clean-lead">Women and young adults should be at the center of the transformation.</p>
          <p>Potential paid opportunities include waste collection and logistics, women-led cooperatives, safe sorting and recycling, composting, tree nurseries, landscaping, equipment maintenance and digital storytelling.</p>
          <p>We will prioritize training, worker safety and recurring funding. Essential services should not depend indefinitely on volunteers.</p>
        </div>
      </section>

      <section className="shell clean-section clean-split" aria-labelledby="clean-pilot">
        <div><p className="clean-eyebrow">From concept to action</p><h2 id="clean-pilot">Start locally. Scale what works.</h2></div>
        <div><p>We propose evaluating Keur Guilaye / Keur Moussa and a complementary urban site in Dakar as potential pilot communities. Site selection, financing and service arrangements are still to be confirmed.</p>
          <ol className="clean-steps">
            <li><strong>Listen and establish a baseline.</strong> Consult local stakeholders and document environmental challenges.</li>
            <li><strong>Test a practical model.</strong> Combine regular services, positive communications and paid local employment.</li>
            <li><strong>Measure and replicate.</strong> Report on collection reliability, dumping hotspots, sustained jobs and participation before expanding.</li>
          </ol>
        </div>
      </section>

      <section className="shell clean-section" id="clean-partners" aria-labelledby="clean-partner-title">
        <p className="clean-eyebrow">A national coalition</p><h2 id="clean-partner-title">Build this with us</h2>
        <p className="clean-partner-intro">We invite dialogue with the City of Dakar, municipalities, SONAGED (the national integrated waste management company), community leaders, media, businesses, funders and international development organizations.</p>
        <ul className="clean-partner-grid" role="list">
          {opportunities.map(([title, description]) => <li key={title}><h3>{title}</h3><p>{description}</p></li>)}
        </ul>
        <div className="clean-resource">
          <LockKeyhole size={26} aria-hidden="true"/>
          <div><h3>Partner & investor resource center</h3><p>Detailed plans, budgets, partnership proposals and research are intended for approved organizations. Secure online access is planned; for now, request a briefing through GAP International. Access is not automatic.</p></div>
          <Button type="button" className="clean-primary" onClick={(event) => consult(event, 'Clean Senegal 2032 — Request a partner briefing', 3)}>Request a briefing <ArrowRight size={18} aria-hidden="true" /></Button>
        </div>
        <p className="clean-muted">This initiative is in development. No funding, official endorsement, confirmed partners or operational results are claimed.</p>
      </section>
    </main>
  )
}
