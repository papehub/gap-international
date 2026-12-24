import { AntaChat } from '@/components/anta-chat'
import { useSite } from '@/components/site-layout'
import { resources } from '@/resource-content'
import type { Resource } from '@/resource-content'

const workshops = {
  en: {
    title: 'Practical workshops',
    description: 'Tell us which skills you’d like to develop through hands-on learning.',
    topics: ['Practical AI and digital skills', 'Everyday productivity', 'Learning in English and French'],
    action: 'Express interest',
  },
  fr: {
    title: 'Ateliers pratiques',
    description: 'Dites-nous quelles compétences vous souhaitez développer par la pratique.',
    topics: ['IA appliquée et compétences numériques', 'Productivité au quotidien', 'Apprentissage en français et en anglais'],
    action: 'Manifester votre intérêt',
  },
}

export function ResourcesPage() {
  const { language, consult } = useSite()
  const t = resources[language]
  const workshop = workshops[language]

  return (
    <main className="shell resources-page" id="main" tabIndex={-1}>
      <header className="expertise-intro concept-backdrop concept-technology">
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </header>

      <div className="editorial-article">
        <section className="editorial-article-row resource-feature" aria-labelledby="workshop-title">
          <h2 id="workshop-title">{language === 'fr' ? 'Apprendre avec GAP International' : 'Learn with GAP International'}</h2>
          <div className="workshop-summary">
            <h3>{workshop.title}</h3>
            <p>{workshop.description}</p>
            <ul>{workshop.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
            <button type="button" className="editorial-link" onClick={(event) => consult(event, workshop.title, 1)}>{workshop.action}</button>
          </div>
        </section>

        <AntaChat language={language} />

        <section className="editorial-article-row" aria-labelledby="insights-title">
          <h2 id="insights-title">{t.insightsTitle}</h2>
          <div className="resource-list">
            {t.articles.map((article) => (
              <article key={article.title}>
                <h3>{article.title}</h3>
                {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </article>
            ))}
          </div>
        </section>

        <section className="editorial-article-row resource-secondary" aria-labelledby="learning-title">
          <h2 id="learning-title">{t.learningTitle}</h2>
          <ul className="resource-list">
            {t.learning.map((entry) => <li key={entry.name}><ResourceEntry entry={entry} /></li>)}
          </ul>
        </section>

        <section className="editorial-article-row" aria-labelledby="research-title">
          <h2 id="research-title">{t.researchTitle}</h2>
          <div className="resource-research">
            <p>{t.researchIntro}</p>
            <ul className="resource-list">
              {t.research.map((entry) => <li key={entry.name}><ResourceEntry entry={entry} /></li>)}
            </ul>
            <p className="resource-notice">{t.notice}</p>
          </div>
        </section>

        <section className="editorial-article-row editorial-philosophy" aria-labelledby="resource-closing">
          <h2 id="resource-closing">{t.closing.title}</h2>
          <p>{t.closing.text}</p>
        </section>
      </div>
    </main>
  )
}

function ResourceEntry({ entry }: { entry: Resource }) {
  return (
    <>
      <h3 className={entry.mark ? 'resource-name' : undefined}>
        {entry.mark && <img src={`/images/platforms/${entry.mark}.webp`} alt="" width={32} height={32} loading="lazy" />}
        {entry.name}
      </h3>
      <p>{entry.description}</p>
      {entry.access && <p className="resource-access">{entry.access}</p>}
      <ul className="resource-links">
        {entry.links.map((link) => (
          <li key={link.href}>
            <a className="editorial-link" href={link.href} hrefLang={link.language}>{link.label}</a>
          </li>
        ))}
      </ul>
    </>
  )
}
