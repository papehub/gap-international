import { useSite } from '@/components/site-layout'
import { copy } from '@/content'
import { about, impact } from '@/institutional-content'

export function EditorialPage({ page }: { page: 'about' | 'impact' }) {
  const { language } = useSite()
  const content = (page === 'about' ? about : impact)[language]
  const philosophy = copy[language]

  return (
    <main className="shell" id="main" tabIndex={-1}>
      <header className="expertise-intro">
        {page === 'about' && <p className="kicker editorial-descriptor">{about[language].descriptor}</p>}
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
      </header>
      <div className="editorial-article">
        {content.sections.map(({ heading, text }, index) => (
          <section className="editorial-article-row" key={heading} aria-labelledby={`editorial-section-${index}`}>
            <h2 id={`editorial-section-${index}`}>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        <section className="editorial-article-row editorial-philosophy" aria-labelledby="editorial-philosophy">
          <h2 id="editorial-philosophy">{philosophy.missionTitle}</h2>
          <p>{philosophy.mission}</p>
        </section>
      </div>
    </main>
  )
}
