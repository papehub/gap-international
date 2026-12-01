import { createFileRoute } from '@tanstack/react-router'
import { ArrowRight, Mail, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import collaboration from '../assets/gap-collaboration.webp'
import collaborationMobile from '../assets/gap-collaboration-mobile.webp'
import wordmark from '../assets/gap-wordmark.webp'
import workshop from '../assets/gap-workshop.webp'
import { contactEmail, copy } from '../content'
import type { Language } from '../content'

export const Route = createFileRoute('/')({ component: Home })

const anchors = ['expertise', 'approach', 'impact', 'footer-contact']
type Inquiry = { type: 'inquiry'; subject: string; topic: number } | { type: 'legal'; index: number }

function Home() {
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [dialog, setDialog] = useState<Inquiry | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const menuTrigger = useRef<HTMLButtonElement>(null)
  const menuDestination = useRef<string | null>(null)
  const t = copy[language]

  useEffect(() => {
    if (localStorage.getItem('gap-language') === 'fr') setLanguage('fr')
  }, [])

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

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 1131px)')
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false) }
    closeOnDesktop()
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [menuOpen])

  function chooseLanguage(next: Language) {
    setLanguage(next)
    localStorage.setItem('gap-language', next)
  }

  function show(event: MouseEvent<HTMLButtonElement>, next: Inquiry) {
    opener.current = event.currentTarget
    setDialog(next)
  }

  function consult(event: MouseEvent<HTMLButtonElement>, subject = t.consult, topic = 0) {
    show(event, { type: 'inquiry', subject, topic })
  }

  function selectMenuSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return
    event.preventDefault()
    menuDestination.current = id
    setMenuOpen(false)
  }

  function afterMenuClose(event: Event) {
    const destination = menuDestination.current
    menuDestination.current = null

    if (destination) {
      event.preventDefault()
      const section = document.getElementById(destination)
      section?.focus({ preventScroll: true })
      if (location.hash === '#' + destination) section?.scrollIntoView()
      else location.hash = destination
    }
  }

  const navigation = t.nav.map((label, index) => (
    <a key={anchors[index]} href={'#' + anchors[index]}>{label}</a>
  ))

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="site-header" id="top">
        <div className="shell header-row">
          <Brand />
          <nav aria-label={t.menu} className="desktop-nav">{navigation}</nav>
          <div className="header-actions">
            <div className="languages" role="group" aria-label="English / Français">
              <Button type="button" variant="ghost" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => chooseLanguage('en')}>EN</Button>
              <span aria-hidden="true">/</span>
              <Button type="button" variant="ghost" lang="fr" aria-label="Français" aria-pressed={language === 'fr'} onClick={() => chooseLanguage('fr')}>FR</Button>
            </div>
            <Drawer direction="right" open={menuOpen} onOpenChange={setMenuOpen} autoFocus>
              <DrawerTrigger asChild>
                <Button ref={menuTrigger} type="button" variant="ghost" className="mobile-trigger" aria-label={t.menu}>
                  <Menu size={22} aria-hidden="true" />
                </Button>
              </DrawerTrigger>
              <DrawerContent className="mobile-drawer" overlayClassName="mobile-drawer-overlay" onCloseAutoFocus={afterMenuClose}>
                <DrawerHeader className="mobile-drawer-header">
                  <DrawerTitle>{t.menu}</DrawerTitle>
                  <DrawerDescription className="sr-only">{t.mobileMenuDescription}</DrawerDescription>
                  <DrawerClose asChild>
                    <Button type="button" variant="ghost" size="icon" className="mobile-drawer-close" aria-label={t.close}>
                      <X size={22} aria-hidden="true" />
                    </Button>
                  </DrawerClose>
                </DrawerHeader>
                <nav className="mobile-drawer-links" aria-label={t.menu}>
                  {t.nav.map((label, index) => (
                    <a key={anchors[index]} href={'#' + anchors[index]} onClick={(event) => selectMenuSection(event, anchors[index])}>
                      {label}<ArrowRight size={18} aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </header>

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
              {t.expertise.map(([title, description], index) => (
                <li key={title}>
                  <span className="item-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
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
              <img src={workshop} alt={t.workshopImage} width={378} height={232} loading="lazy" />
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

      <footer className="footer">
        <div className="shell">
          <div className="footer-main">
            <Brand />
            <nav aria-label={t.footerNav}>{navigation}</nav>
            <a className="footer-email" href={'mailto:' + contactEmail}><Mail aria-hidden="true" />{contactEmail}</a>
          </div>
          <div className="footer-bottom">
            <p>{t.copyright}</p>
            <div>
              <Button type="button" variant="link" onClick={(event) => consult(event, t.deck, 3)}>{t.deck}</Button>
              <Button type="button" variant="link" onClick={(event) => consult(event, t.partnerInquiry, 3)}>{t.partnerInquiry}</Button>
              {t.legal.map((label, index) => <Button key={label} type="button" variant="link"
                onClick={(event) => show(event, { type: 'legal', index })}>{label}</Button>)}
            </div>
          </div>
        </div>
      </footer>

      <Dialog open={dialog !== null} onOpenChange={(open) => { if (!open) setDialog(null) }}>
        {dialog && <DialogContent className="gap-modal" overlayClassName="gap-overlay" showCloseButton={false} onCloseAutoFocus={(event) => { event.preventDefault(); opener.current?.focus() }}>
          <DialogClose asChild><Button type="button" variant="ghost" size="icon" className="modal-close" aria-label={t.close}><X /></Button></DialogClose>
          {dialog.type === 'inquiry' && <InquiryForm key={dialog.subject} language={language} subject={dialog.subject} initialTopic={dialog.topic} />}
          {dialog.type === 'legal' && <div className="modal-header"><DialogTitle>{t.legal[dialog.index]}</DialogTitle><DialogDescription>{t.legalMessages[dialog.index]}</DialogDescription></div>}
        </DialogContent>}
      </Dialog>
    </>
  )
}

function Brand() {
  return <a className="brand" href="#top"><img src={wordmark} alt="GAP International" width={440} height={108} /></a>
}

function SectionHeading({ id, label, title, description }: { id: string; label?: string; title: string; description?: string }) {
  return <div className="section-heading">
    {label && <p className="kicker">{label}</p>}<h2 id={id}>{title}</h2>
    {description && <p className="section-intro">{description}</p>}
  </div>
}

function InquiryForm({ language, subject, initialTopic }: { language: Language; subject: string; initialTopic: number }) {
  const t = copy[language]
  const [draft, setDraft] = useState('')
  const [copyFeedback, setCopyFeedback] = useState('')
  const emailLink = useRef<HTMLAnchorElement>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const body = [
      t.topic + ': ' + values.get('topic'),
      t.name + ': ' + values.get('name'),
      t.email + ': ' + values.get('email'),
      t.organization + ': ' + values.get('organization'),
      '',
      String(values.get('message')),
    ].join('\r\n')
    setDraft(body)
    setCopyFeedback('')
    if (emailLink.current) {
      emailLink.current.href = 'mailto:' + contactEmail + '?subject=' + encodeURIComponent('GAP International | ' + subject) + '&body=' + encodeURIComponent(body)
      emailLink.current.click()
    }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setCopyFeedback(t.copied)
    } catch {
      setCopyFeedback(t.copyFailed)
    }
  }

  return <>
    <div className="modal-header">
      <p className="kicker">{t.desk}</p>
      <DialogTitle>{t.inquiry}</DialogTitle>
      <DialogDescription>{t.formIntro}</DialogDescription>
    </div>
    <form className="modal-body inquiry-form" onSubmit={submit}>
      <label>{t.name}<Input autoComplete="name" name="name" required maxLength={120} placeholder={t.placeholders[0]} /></label>
      <label>{t.email}<Input autoComplete="email" name="email" type="email" required maxLength={200} placeholder={t.placeholders[1]} /></label>
      <label>{t.organization}<Input autoComplete="organization" name="organization" required maxLength={160} placeholder={t.placeholders[2]} /></label>
      <div className="form-field">
        <label htmlFor="inquiry-topic">{t.topic}</label>
        <Select name="topic" defaultValue={t.topics[initialTopic]} required>
          <SelectTrigger id="inquiry-topic" className="inquiry-select"><SelectValue /></SelectTrigger>
          <SelectContent position="popper" className="inquiry-options">{t.topics.map((topic) => <SelectItem key={topic} value={topic}>{topic}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <label className="wide">{t.message}<Textarea name="message" rows={4} required maxLength={1200} placeholder={t.placeholders[3]} /></label>
      <Button className="wide inquiry-submit" type="submit">{t.draft}</Button>
      <a ref={emailLink} hidden tabIndex={-1} />
      {draft && <div className="draft wide">
        <p role="status">{t.draftStatus}</p>
        <Textarea aria-label={t.draft} readOnly rows={4} value={draft} />
        <Button type="button" variant="link" onClick={copyDraft}>{t.copy}</Button><span role="status">{copyFeedback}</span>
      </div>}
    </form>
  </>
}
