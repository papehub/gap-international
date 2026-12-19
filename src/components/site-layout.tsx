import { siteUrl } from '@/page-head'
import { useRouterState } from '@tanstack/react-router'
import { ArrowRight, Mail, Menu, X } from 'lucide-react'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { FormEvent, MouseEvent, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import wordmark from '../assets/gap-wordmark.webp'
import { contactEmail, copy } from '../content'
import type { Language } from '../content'

const SiteContext = createContext<{
  language: Language
  consult: (event: MouseEvent<HTMLButtonElement>, subject?: string, topic?: number) => void
} | null>(null)

export function useSite() {
  const site = useContext(SiteContext)
  if (!site) throw new Error('Site layout is missing')
  return site
}

const navigationTargets = [
  { anchor: 'expertise' },
  { anchor: 'approach' },
  { path: '/initiatives/clean-senegal' },
  { path: '/impact' },
  { path: '/resources' },
  { path: '/about' },
  { anchor: 'footer-contact' },
] as const
type Inquiry = { type: 'inquiry'; subject: string; topic: number } | { type: 'legal'; index: number }

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname })
  const onHome = pathname === '/'
  const homePath = onHome ? '' : '/'
  const [language, setLanguage] = useState<Language>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [dialog, setDialog] = useState<Inquiry | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const menuDestination = useRef<string | null>(null)
  const t = copy[language]

  useEffect(() => {
    if (localStorage.getItem('gap-language') === 'fr') setLanguage('fr')
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    if (!menuOpen) return
    const desktop = window.matchMedia('(min-width: 1401px)')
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

  function currentPage(path: string) {
    return { 'aria-current': (pathname.replace(/\/$/, '') || '/') === path ? 'page' as const : undefined }
  }

  function homeLink(mobile = false) {
    return <a href="/" {...currentPage('/')} onClick={mobile ? () => setMenuOpen(false) : undefined}>
      {t.home}{mobile && <ArrowRight size={18} aria-hidden="true" />}
    </a>
  }

  function navigation(mobile = false) {
    return navigationTargets.map((target, index) => {
      if ('path' in target) {
        return <a key={target.path} href={target.path} {...currentPage(target.path)}>
          {t.nav[index]}{mobile && <ArrowRight size={18} aria-hidden="true" />}
        </a>
      }

      return <a key={target.anchor} href={homePath + '#' + target.anchor}
        onClick={mobile && onHome ? (event) => selectMenuSection(event, target.anchor) : undefined}>
        {t.nav[index]}{mobile && <ArrowRight size={18} aria-hidden="true" />}
      </a>
    })
  }

  return (
    <SiteContext.Provider value={{ language, consult }}>
      <a className="skip" href="#main">{t.skip}</a>
      <header className="site-header" id="top">
        <div className="shell header-row">
          <Brand href={homePath || "#top"} />
          <nav aria-label={t.menu} className="desktop-nav">{homeLink()}{navigation()}</nav>
          <div className="header-actions">
            <div className="languages" role="group" aria-label="English / Français">
              <Button type="button" variant="ghost" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => chooseLanguage('en')}>EN</Button>
              <span aria-hidden="true">/</span>
              <Button type="button" variant="ghost" lang="fr" aria-label="Français" aria-pressed={language === 'fr'} onClick={() => chooseLanguage('fr')}>FR</Button>
            </div>
            <Drawer direction="right" open={menuOpen} onOpenChange={setMenuOpen} autoFocus>
              <DrawerTrigger asChild>
                <Button type="button" variant="ghost" className="mobile-trigger" aria-label={t.menu}>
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
                  {homeLink(true)}{navigation(true)}
                </nav>
              </DrawerContent>
            </Drawer>
          </div>
        </div>
      </header>

      {children}

      <footer className="footer">
        <div className="shell">
          <div className="footer-main">
            <Brand href={homePath || "#top"} />
            <nav aria-label={t.footerNav}>{navigation()}</nav>
            <div className="footer-contact-links">
              <a className="footer-email" href={'mailto:' + contactEmail}><Mail aria-hidden="true" />{contactEmail}</a>
              <a className="footer-site" href={siteUrl}>www.gapinter.org</a>
            </div>
          </div>
          <p className="footer-visual-disclosure">{t.visualDisclosure}</p>
          <div className="footer-bottom">
            <p>{t.copyright}</p>
            <div>
              <Button type="button" variant="link" onClick={(event) => consult(event, t.deck, 3)}>{t.deck}</Button>
              <Button type="button" variant="link" onClick={(event) => consult(event, t.partnerInquiry, 3)}>{t.partnerInquiry}</Button>
              <a className="footer-policy" href="/legal" {...currentPage('/legal')}>{t.legalNotice}</a>
              <a className="footer-policy" href="/privacy" {...currentPage('/privacy')}>{t.privacyPolicy}</a>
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
    </SiteContext.Provider>
  )
}

function Brand({ href }: { href: string }) {
  return <a className="brand" href={href}><img src={wordmark} alt="GAP International" width={440} height={108} /></a>
}

function InquiryForm({ language, subject, initialTopic }: { language: Language; subject: string; initialTopic: number }) {
  const t = copy[language]
  const [draft, setDraft] = useState('')
  const [copyFeedback, setCopyFeedback] = useState('')
  const [state, setState] = useState<'ready' | 'sending' | 'accepted' | 'failed'>('ready')
  const attempt = useRef({ payload: '', id: '' })
  const busy = useRef(false)
  const fr = language === 'fr'

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current || state === 'accepted') return
    busy.current = true
    const values = new FormData(event.currentTarget)
    const field = (name: string) => String(values.get(name) ?? '').trim()
    const data = { subject, name: field('name'), email: field('email'),
      organization: field('organization'), topic: field('topic'),
      message: field('message'), website: field('website') }
    const payload = JSON.stringify(data)
    setDraft([subject, data.topic, data.name, data.email, data.organization, '', data.message].join('\n'))
    setCopyFeedback('')
    setState('sending')
    try {
      if (attempt.current.payload !== payload) {
        attempt.current = { payload, id: crypto.randomUUID() }
      }
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, id: attempt.current.id }),
        signal: AbortSignal.timeout(15000),
      })
      if (response.status !== 202 || (await response.json()).accepted !== true) throw Error()
      setState('accepted')
    } catch {
      setState('failed')
    } finally {
      busy.current = false
    }
  }

  async function copyDraft(value = draft) {
    try {
      await navigator.clipboard.writeText(value)
      setCopyFeedback(t.copied)
    } catch {
      setCopyFeedback(t.copyFailed)
    }
  }

  if (import.meta.env.VITE_DIRECT_INQUIRIES !== 'enabled') {
    return <>
      <div className="modal-header">
        <p className="kicker">{t.desk}</p>
        <DialogTitle>{subject}</DialogTitle>
        <DialogDescription>{fr
          ? 'Écrivez-nous depuis votre messagerie. Indiquez votre nom et ce que vous souhaitez proposer.'
          : 'Email us from your preferred account. Include your name and how you would like to get involved.'}</DialogDescription>
      </div>
      <div className="modal-body">
        <p style={{fontSize:'1.15rem', userSelect:'all'}}>{contactEmail}</p>
        <Button type="button" variant="link" onClick={() => copyDraft(contactEmail)}>
          {fr ? 'Copier l’adresse e-mail' : 'Copy email address'}
        </Button>
        <p role="status">{copyFeedback === t.copyFailed
          ? (fr ? 'Sélectionnez et copiez l’adresse ci-dessus.' : 'Select and copy the address above.')
          : copyFeedback}</p>
        <a className="editorial-link inquiry-policy" href={'mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject)}>
          {fr ? 'Ouvrir ma messagerie' : 'Open my email app'} ↗
        </a>
        <p>{fr ? 'Vérifiez le compte expéditeur et envoyez le message dans votre messagerie.'
          : 'Check your sending account and press Send in your email app.'}</p>
      </div>
    </>
  }

  return <>
    <div className="modal-header">
      <p className="kicker">{t.desk}</p>
      <DialogTitle>{t.inquiry}</DialogTitle>
      <DialogDescription>{t.formIntro}</DialogDescription>
    </div>
    {state === 'accepted' ? <div className="modal-body" role="status">
      {fr ? 'Votre demande a été acceptée pour envoi à GAP. Merci !' : 'Thank you. Your inquiry was accepted for delivery to GAP.'}
    </div> : <form className="modal-body inquiry-form" onSubmit={submit} aria-busy={state === 'sending'}
      onChange={() => { if (state === 'failed') setState('ready') }}>
      <fieldset disabled={state === 'sending'} style={{display: 'contents'}}>
      <input hidden name="website" autoComplete="off" tabIndex={-1} />
      <p className="wide">{fr ? 'Nous vous répondrons à l’adresse indiquée.' : 'We’ll reply to the email address you enter.'}</p>
      <label>{t.name}<Input autoComplete="name" name="name" required maxLength={120} placeholder={t.placeholders[0]} /></label>
      <label>{t.email}<Input autoComplete="email" name="email" type="email" required maxLength={200} placeholder={t.placeholders[1]} /></label>
      <label>{t.organization}<Input autoComplete="organization" name="organization" maxLength={160} placeholder={t.placeholders[2]} /></label>
      <div className="form-field">
        <label htmlFor="inquiry-topic">{t.topic}</label>
        <Select name="topic" defaultValue={t.topics[initialTopic]} required>
          <SelectTrigger id="inquiry-topic" className="inquiry-select"><SelectValue /></SelectTrigger>
          <SelectContent position="popper" className="inquiry-options">{t.topics.map((topic) => <SelectItem key={topic} value={topic}>{topic}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      <label className="wide">{t.message}<Textarea name="message" rows={4} required maxLength={1200} placeholder={t.placeholders[3]} /></label>
      <a className="wide editorial-link inquiry-policy" href="/privacy">{t.privacyPolicy}</a>
      <Button className="wide inquiry-submit" type="submit" disabled={state === 'sending'}>{state === 'sending' ? (fr ? 'Envoi…' : 'Sending…') : t.draft}</Button>

      </fieldset>
      {state === 'failed' && <div className="draft wide">
        <p role="alert">{t.draftStatus} <a href={'mailto:' + contactEmail}>{contactEmail}</a></p>
        <Textarea aria-label={t.copy} readOnly rows={4} value={draft} />
        <Button type="button" variant="link" onClick={() => copyDraft()}>{t.copy}</Button><span role="status">{copyFeedback}</span>
      </div>}
    </form>}
  </>
}
