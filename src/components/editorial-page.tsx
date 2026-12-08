import { EditorialImage } from '@/components/editorial-image'
import { useSite } from '@/components/site-layout'
import { copy } from '@/content'
import { about, impact } from '@/institutional-content'

export function EditorialPage({ page }: { page: 'about' | 'impact' }) {
  const { language } = useSite()
  const content = (page === 'about' ? about : impact)[language]
  const philosophy = copy[language]
  const activityNote = page === 'impact' ? impact[language].activityNote : undefined

  return (
    <main className={page === 'impact' ? 'shell impact-page' : 'shell'} id="main" tabIndex={-1}>
      <header className={page === 'about' ? 'expertise-intro concept-backdrop concept-bridge' : 'expertise-intro'}>
        {page === 'about' && <p className="kicker editorial-descriptor">{about[language].descriptor}</p>}
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
      </header>
      {activityNote && (
        <section className="impact-feature" aria-labelledby="lab-title">
          <div className="section-heading">
            <h2 id="lab-title">{language === 'fr' ? 'Apprendre ensemble' : 'Learning together'}</h2>
          </div>
          <EditorialImage image="impact-shared-learning" language={language}
            sizes="(max-width: 700px) calc(100vw - 44px), 680px" />
        </section>
      )}
      <div className="editorial-article">
        {page === 'about' && (
          <EditorialImage image="about-community-dialogue" language={language}
            sizes="(max-width: 700px) calc(100vw - 44px), 680px" />
        )}
        {content.sections.map(({ heading, text, emphasis }, index) => (
          <section className={'editorial-article-row' + (emphasis ? ' editorial-emphasis' : '')} key={heading} aria-labelledby={`editorial-section-${index}`}>
            <h2 id={`editorial-section-${index}`}>{heading}</h2>
            <p>{text}</p>
          </section>
        ))}
        {activityNote && (
          <section className="editorial-article-row impact-record" aria-labelledby="impact-record">
            <h2 id="impact-record">{activityNote.heading}</h2>
            <p>{activityNote.text}</p>
          </section>
        )}
        <section className="editorial-article-row editorial-philosophy" aria-labelledby="editorial-philosophy">
          <h2 id="editorial-philosophy">{philosophy.missionTitle}</h2>
          <p>{philosophy.mission}</p>
        </section>
        {page === 'impact' && (
          <section className="editorial-article-row" aria-labelledby="impact-vision">
            <h2 id="impact-vision">{language === 'fr' ? 'Notre vision' : 'Our vision'}</h2>
            <p>{language === 'fr'
              ? 'Nous aspirons à des communautés plus saines et plus durables, où chacun peut apprendre, agir et contribuer aux solutions locales.'
              : 'We envision healthier, more sustainable communities where everyone can learn, take part and contribute to local solutions.'}</p>
          </section>
        )}
        {page === 'impact' && (
          <p className="visual-note">{language === 'fr'
            ? 'Nos contenus visuels associent des photographies d’activités documentées à des images d’illustration. Certaines photographies sont recadrées ou retouchées afin de préserver la vie privée. Les images d’illustration ne représentent pas des clients, des installations ou des projets réalisés spécifiques.'
            : 'Our visual content combines photographs of documented activities with illustrative imagery. Some photographs are cropped or edited to protect privacy. Illustrative images do not represent specific clients, facilities or completed projects.'}</p>
        )}
      </div>
    </main>
  )
}
