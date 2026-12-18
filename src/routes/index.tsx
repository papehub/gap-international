import { EditorialImage } from '@/components/editorial-image'
import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { useSite } from '@/components/site-layout'
import { expertisePaths } from '../expertise'
import { copy } from '../content'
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
      <figure>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-media">
            <img className="hero-image"
              src="/images/gap-v4/senegal-river-collaboration-1200.webp"
              srcSet="/images/gap-v4/senegal-river-collaboration-480.webp 480w, /images/gap-v4/senegal-river-collaboration-768.webp 768w, /images/gap-v4/senegal-river-collaboration-960.webp 960w, /images/gap-v4/senegal-river-collaboration-1200.webp 1200w, /images/gap-v4/senegal-river-collaboration-1672.webp 1672w"
              sizes="(max-width: 700px) clamp(427px, 110.2vw, 711px), 100vw"
              width={1672} height={941} alt={t.heroImage} loading="eager" fetchPriority="high" />
          </div>
          <div className="hero-layout shell">
            <div className="hero-copy">
              <h1 id="hero-title"><span>{t.hero}</span><span>{t.heroEmphasis}</span></h1>
              <p>{t.intro}</p>
              <div className="hero-note">
                <p>{t.location}</p>
                <a href="#approach" className="editorial-link">{t.openingLink}<ArrowRight size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </section>
        <figcaption className="hero-caption shell">{t.heroCaption}</figcaption>
      </figure>

      <section className="shell" id="expertise" tabIndex={-1} aria-labelledby="expertise-title">
        <div className="editorial-grid">
          <div className="expertise-heading">
            <SectionHeading id="expertise-title" title={t.expertiseTitle} />
            <img className="expertise-visual" alt="" width={960} height={640} loading="lazy" decoding="async"
              src="/images/concepts/digital-workbench-480.webp"
              srcSet="/images/concepts/digital-workbench-480.webp 480w, /images/concepts/digital-workbench-960.webp 960w"
              sizes="(max-width: 700px) calc(100vw - 44px), 37vw" />
          </div>
          <ul className="editorial-list" role="list">
            {t.expertise.map(([title, description, link], index) => (
              <li key={title}>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a className="editorial-link" href={expertisePaths[index]}>{link}<ArrowRight size={16} aria-hidden="true" /></a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell" id="approach" tabIndex={-1} aria-labelledby="approach-title">
        <div className="editorial-grid approach">
          <div className="approach-intro">
            <SectionHeading id="approach-title" label={t.approachLabel} title={t.approachTitle} description={t.approachIntro} />
            <EditorialImage image="approach-planning-wall" language={language}
              sizes="(max-width: 700px) calc(100vw - 44px), 540px" />
          </div>
          <ol className="editorial-list">
            {t.phases.map(([title, description]) => (
              <li key={title}><div><h3>{title}</h3><p>{description}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell" id="initiatives" aria-labelledby="initiatives-title">
        <div className="editorial-grid">
          <SectionHeading id="initiatives-title" label={language === 'fr' ? 'Initiative phare en préparation' : 'Flagship initiative in development'} title={language === 'fr' ? 'Sénégal Propre 2032' : 'Clean Senegal 2032'} />
          <div className="impact-mission">
            <h3>{language === 'fr' ? 'Des communautés propres, des perspectives durables' : 'Clean communities. Empowered people. Sustainable futures.'}</h3>
            <p>{language === 'fr' ? 'Un projet national en cours de conception pour améliorer le cadre de vie, encourager la responsabilité environnementale et créer des emplois locaux durables.' : 'A proposed national movement for environmental citizenship, continuous awareness and sustainable employment for women and young adults.'}</p>
            <a className="editorial-link" href="/initiatives/clean-senegal">{language === 'fr' ? 'Découvrir le projet' : 'Discover the initiative'}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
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
