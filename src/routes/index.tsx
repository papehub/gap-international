import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useSite } from '@/components/site-layout'
import { expertisePaths } from '../expertise'
import { copy } from '../content'
import collaboration from '../assets/gap-collaboration.webp'
import collaborationMobile from '../assets/gap-collaboration-mobile.webp'
import { pageHead } from '@/page-head'

export const Route = createFileRoute('/')({
  head: () => pageHead('/', 'GAP International | Strategy, Technology and Education',
    'Strategic advisory, professional development and community learning from Senegal, with an international outlook.'),
  component: Home,
})

function Home() {
  const { language, consult } = useSite()
  const t = copy[language]

  useEffect(() => {
    function resolveLegacyAnchor() {
      if (location.hash === '#pillars' || location.hash === '#programs') {
        history.replaceState(history.state, '', '#expertise')
        document.getElementById('expertise')?.scrollIntoView()
      }
    }

    resolveLegacyAnchor()
    window.addEventListener('hashchange', resolveLegacyAnchor)
    return () => window.removeEventListener('hashchange', resolveLegacyAnchor)
  }, [])

  return (
    <main id="main" tabIndex={-1}>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title"><span>{t.hero}</span><span>{t.heroEmphasis}</span></h1>
          <p>{t.intro}</p>
          <div className="hero-note">
            <p>{t.location}</p>
            <a href="#approach" className="editorial-link">{t.openingLink}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <picture className="hero-photo">
          <source media="(max-width: 900px)" srcSet={collaborationMobile} width={779} height={565} />
          <img src={collaboration} alt={t.heroImage} width={1081} height={565} fetchPriority="high" />
        </picture>
      </section>

      <section className="shell" id="expertise" tabIndex={-1} aria-labelledby="expertise-title">
        <div className="editorial-grid">
          <SectionHeading id="expertise-title" title={t.expertiseTitle} description={t.expertiseIntro} />
          <ol className="editorial-list">
            {t.expertise.map(([title, description, link], index) => (
              <li key={title}>
                <span className="item-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a className="editorial-link" href={expertisePaths[index]}>{link}<ArrowRight size={16} aria-hidden="true" /></a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell" id="approach" tabIndex={-1} aria-labelledby="approach-title">
        <div className="editorial-grid approach">
          <SectionHeading id="approach-title" label={t.approachLabel} title={t.approachTitle} description={t.approachIntro} />
          <ol className="editorial-list">
            {t.phases.map(([title, description], index) => (
              <li key={index}><span className="item-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{description}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell" id="impact" tabIndex={-1} aria-labelledby="impact-title">
        <div className="editorial-grid">
          <SectionHeading id="impact-title" label={t.impactLabel} title={t.impactTitle} description={t.impactIntro} />
          <div className="impact-mission">
            <h3>{t.missionTitle}</h3>
            <p>{t.mission}</p>
            <a className="editorial-link" href="/impact">{t.impactLink}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <section className="contact" id="footer-contact" tabIndex={-1} aria-labelledby="contact-title">
        <div className="shell contact-layout">
          <h2 id="contact-title">{t.contactTitle}</h2>
          <div>
            <p>{t.contactIntro}</p>
            <Button type="button" className="contact-action" onClick={(event) => consult(event)}>
              {t.consult}<ArrowRight aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}

function SectionHeading({ id, label, title, description }: { id: string; label?: string; title: string; description?: string }) {
  return <div className="section-heading">
    {label && <p className="kicker">{label}</p>}<h2 id={id}>{title}</h2>
    {description && <p className="section-intro">{description}</p>}
  </div>
}
