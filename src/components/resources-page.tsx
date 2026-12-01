import { useSite } from '@/components/site-layout'
import { resources } from '@/resource-content'
import type { Resource } from '@/resource-content'

export function ResourcesPage() {
  const { language } = useSite()
  const t = resources[language]

  return (
    <main className="shell resources-page" id="main" tabIndex={-1}>
      <header className="expertise-intro">
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </header>

      <div className="editorial-article">
        <section className="editorial-article-row" aria-labelledby="learning-title">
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
      <h3>{entry.name}</h3>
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
