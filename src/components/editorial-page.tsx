import { useSite } from '@/components/site-layout'
import { copy } from '@/content'
import { about, impact } from '@/institutional-content'

export function EditorialPage({ page }: { page: 'about' | 'impact' }) {
  const { language } = useSite()
  const content = (page === 'about' ? about : impact)[language]
  const philosophy = copy[language]
  const activityNote = page === 'impact' ? impact[language].activityNote : undefined

  return (
    <main className="shell" id="main" tabIndex={-1}>
      <header className="expertise-intro">
        {page === 'about' && <p className="kicker editorial-descriptor">{about[language].descriptor}</p>}
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
      </header>
      <div className="editorial-article">
        {content.sections.map(({ heading, text, emphasis }, index) => (
          <section className={'editorial-article-row' + (emphasis ? ' editorial-emphasis' : '')} key={heading} aria-labelledby={`editorial-section-${index}`}>
            <h2 id={`editorial-section-${index}`}>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        {activityNote && (
          <section className="editorial-article-row impact-record" aria-labelledby="impact-record">
            <h2 id="impact-record">{activityNote.heading}</h2>
            <div><p>{activityNote.text}</p></div>
          </section>
        )}
        <section className="editorial-article-row editorial-philosophy" aria-labelledby="editorial-philosophy">
          <h2 id="editorial-philosophy">{philosophy.missionTitle}</h2>
          <p>{philosophy.mission}</p>
        </section>
      </div>
    </main>
  )
}
