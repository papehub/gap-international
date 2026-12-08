import { EditorialImage } from '@/components/editorial-image'
import { ArrowRight } from 'lucide-react'
import { useSite } from '@/components/site-layout'
import { copy } from '@/content'
import { expertiseCopy, expertiseKeys } from '@/expertise'
import type { Expertise } from '@/expertise'
const expertiseImages = {
  advisory: 'advisory-industrial-planning',
  development: 'professional-coaching',
  community: 'community-daylight-workshop',
} as const

const brochures = {
  advisory: { en: '/gap-advisory-en.png', fr: '/gap-advisory-fr.png' },
  development: { en: '/gap-digital-en.png', fr: '/gap-digital-fr.png' },
}

export function ExpertisePage({ area }: { area: Expertise }) {
  const { language, consult } = useSite()
  const t = expertiseCopy[language]
  const detail = t.details[area]
  const topic = expertiseKeys.indexOf(area)
  const [title] = copy[language].expertise[topic]
  const brochure = area === 'community' ? null : brochures[area][language]

  return (
    <main className="shell expertise-page" id="main" tabIndex={-1}>
      <header className="expertise-intro">
        <a href="/#expertise" className="editorial-link">{t.back}</a>
        <h1>{title}</h1>
        <p>{detail.intro}</p>
      </header>

      <div className="expertise-body">
        <section aria-labelledby="scope-title">
          <h2 id="scope-title">{t.services}</h2>
          <ul className="editorial-list" role="list">
            {detail.services.map(([name, description]) => (
              <li key={name}>
                <div><h3>{name}</h3><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </section>

        <div className="expertise-details">
          <section aria-labelledby="audience-title">
            <h2 id="audience-title">{t.audience}</h2>
            <p>{detail.audience}</p>
          </section>
          <section aria-labelledby="format-title">
            <h2 id="format-title">{t.format}</h2>
            <p>{detail.format}</p>
          </section>
          <EditorialImage image={expertiseImages[area]} language={language} sizes="(max-width: 450px) calc(100vw - 44px), 400px" />
          <section aria-labelledby="deliverables-title">
            <h2 id="deliverables-title">{t.deliverables}</h2>
            <ul>{detail.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          {brochure && (
            <section aria-labelledby="brochure-title">
              <h2 id="brochure-title">{t.resources}</h2>
              <div className="brochure-links">
                <a className="editorial-link" href={brochure}>{t.view}</a>
                <a className="editorial-link" href={brochure} download>{t.download}</a>
              </div>
            </section>
          )}
        </div>
      </div>

      {area === 'community' && (
        <section className="science-feature" aria-labelledby="science-title">
          <div className="section-heading">
            <h2 id="science-title">{language === 'fr' ? 'La curiosité n’a pas d’âge' : 'Curiosity has no age'}</h2>
            <p className="section-intro">{language === 'fr'
              ? 'Des sciences concrètes à la maison, apprendre en faisant'
              : 'Hands-on science at home, learning by doing'}</p>
          </div>
          <div className="science-photos">
            <EditorialImage image="science-01-measuring" language={language}
              sizes="(max-width: 540px) calc((100vw - 72px) / 2), 235px" />
            <EditorialImage image="science-foaming-experiment" language={language}
              sizes="(max-width: 540px) calc((100vw - 72px) / 2), 235px" />
          </div>
        </section>
      )}

      <div className="expertise-contact">
        <button type="button" className="editorial-link" onClick={(event) => consult(event, title, topic)}>
          {detail.contact}<ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </main>
  )
}
