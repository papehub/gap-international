import { useSite } from '@/components/site-layout'
import { compliance } from '@/compliance-content'
import { contactEmail } from '@/content'
import { siteUrl } from '@/page-head'

export function CompliancePage({ page }: { page: 'legal' | 'privacy' }) {
  const { language } = useSite()
  const t = compliance[language]
  const content = t[page]

  return (
    <main className="shell" id="main" tabIndex={-1}>
      <header className="expertise-intro">
        <p className="kicker editorial-descriptor">{t.draft}</p>
        <h1>{content.title}</h1>
        <p>{content.intro}</p>
      </header>
      <div className="editorial-article">
        {content.sections.map((section, index) => (
          <section className="editorial-article-row" key={section.heading} aria-labelledby={`compliance-${index}`}>
            <h2 id={`compliance-${index}`}>{section.heading}</h2>
            <div className="compliance-copy">
              {section.paragraphs?.map((text) => <p key={text}>{text}</p>)}
              {section.details && (
                <dl className="registration-details">
                  {section.details.map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              )}
            </div>
          </section>
        ))}
        <section className="editorial-article-row" aria-labelledby="compliance-contact">
          <h2 id="compliance-contact">{t.contact}</h2>
          <div>
            <a className="editorial-link" href={'mailto:' + contactEmail}>{contactEmail}</a>
            {page === 'legal' && <p><a className="editorial-link" href={siteUrl}>www.gapinter.org</a></p>}
          </div>
        </section>
      </div>
    </main>
  )
}
