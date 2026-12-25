import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import type { Language } from '@/content'

type Turnstile = {
  render: (element: HTMLElement, options: {
    sitekey: string; action: string; callback: (token: string) => void;
    'expired-callback': () => void; 'error-callback': (code: string) => void; theme: 'light';
  }) => string
  reset: (id: string) => void
  remove: (id: string) => void
}
const turnstile = () => (window as Window & { turnstile?: Turnstile }).turnstile
let scriptPromise: Promise<Turnstile> | undefined
function loadTurnstile() {
  const existing = turnstile()
  if (existing) return Promise.resolve(existing)
  if (!scriptPromise) {
    scriptPromise = new Promise<Turnstile>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.onload = () => {
        const api = turnstile()
        if (api) resolve(api)
        else { script.remove(); reject(new Error('verification')) }
      }
      script.onerror = () => { script.remove(); reject(new Error('verification')) }
      document.head.append(script)
    }).catch(error => { scriptPromise = undefined; throw error })
  }
  return scriptPromise
}
const words = {
  fr: {
    title: 'Une question ? Demandez à Anta.',
    intro: 'Anta est notre assistante virtuelle. Découvrez nos services, nos ateliers et nos initiatives en français ou en anglais.',
    start: 'Discuter avec Anta', label: 'Votre question', placeholder: 'Par exemple, quels ateliers proposez-vous ?',
    send: 'Envoyer', waiting: 'Anta vous répond…', privacy: 'Anta utilise une IA. Vos questions sont transmises à OpenAI pour obtenir une réponse. Ne communiquez aucune donnée personnelle ou confidentielle.',
    note: 'Chaque question est traitée séparément. Anta peut se tromper.',
    verify: 'Vérification de sécurité requise.', failure: 'Anta est momentanément indisponible. Réessayez ou écrivez à contact@gapinter.org.',
    privacyLink: 'Confidentialité', limit: 'Cette session est terminée. Vous pouvez nous écrire à contact@gapinter.org.',
    retry: 'Relancer la vérification', you: 'Vous', 
  },
  en: {
    title: 'Have a question? Ask Anta.',
    intro: 'Anta is our virtual guide. Explore our services, workshops and initiatives in English or French.',
    start: 'Chat with Anta', label: 'Your question', placeholder: 'For example, what workshops do you offer?',
    send: 'Send', waiting: 'Anta is replying…', privacy: 'Anta uses AI. Your questions are sent to OpenAI to generate a response. Please do not share personal or confidential information.',
    note: 'Each question is handled separately. Anta may make mistakes.',
    verify: 'Security verification required.', failure: 'Anta is temporarily unavailable. Try again or email contact@gapinter.org.',
    privacyLink: 'Privacy policy', limit: 'This session has ended. You can email us at contact@gapinter.org.',
    retry: 'Retry verification', you: 'You',
  },
}
type Exchange = { question: string; answer: string }
const siteKey = (import.meta.env.VITE_ANTA_TURNSTILE_SITE_KEY as string | undefined)?.trim()
export const antaVisible = import.meta.env.VITE_ANTA_ENABLED === 'enabled' && Boolean(siteKey)

export function AntaChat({ language }: { language: Language }) {
  // Anta starts in French independently of the website's initial language.
  const [answerLanguage, setAnswerLanguage] = useState<Language>('fr')
  const t = words[language]
  const ui = words[answerLanguage]
  const [open, setOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [token, setToken] = useState('')
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)
  const [verificationFailed, setVerificationFailed] = useState(false)
  const [verificationCode, setVerificationCode] = useState('')
  const [previewDiagnostics, setPreviewDiagnostics] = useState(false)
  useEffect(() => { setPreviewDiagnostics(window.location.hostname === 'anta-bilingual-qa.gap-international.pages.dev') }, [])
  const [verificationAttempt, setVerificationAttempt] = useState(0)
  const [exchanges, setExchanges] = useState<Exchange[]>([])
  const challenge = useRef<HTMLDivElement>(null)
  const widget = useRef<string | null>(null)
  const inFlight = useRef(false)
  useEffect(() => {
    if (!open || !siteKey || exchanges.length >= 5) return
    const key = siteKey
    let active = true
    setToken('')
    setVerificationFailed(false)
    setVerificationCode('')
    loadTurnstile().then(api => {
      if (!active || !challenge.current) return
      widget.current = api.render(challenge.current, {
        sitekey: key, action: 'anta', theme: 'light',
        callback: value => { if (active) { setToken(value); setVerificationFailed(false) } },
        'expired-callback': () => { if (active) setToken('') },
        'error-callback': code => { if (active) { setToken(''); setVerificationFailed(true); setVerificationCode(/^\d{6}$/.test(String(code)) ? String(code) : 'widget-error') } },
      })
    }).catch(() => { if (active) { setVerificationFailed(true); setVerificationCode('widget-load') } })
    return () => {
      active = false
      if (widget.current !== null) { turnstile()?.remove(widget.current); widget.current = null }
    }
  }, [open, verificationAttempt, exchanges.length >= 5])
  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!token || !question.trim() || inFlight.current || exchanges.length >= 5) return
    inFlight.current = true
    setSending(true)
    setFailed(false)
    const message = question.trim()
    try {
      const response = await fetch('/api/anta', {
        method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: message, language: answerLanguage, token }),
      })
      const result = await response.json()
      if (!response.ok || typeof result.answer !== 'string') throw new Error('unavailable')
      setExchanges(old => [...old, { question: message, answer: result.answer }])
      setQuestion('')
    } catch { setFailed(true) }
    finally {
      setSending(false)
      inFlight.current = false
      setToken('')
      if (widget.current !== null) turnstile()?.reset(widget.current)
    }
  }
  if (!antaVisible) return null
  return (
    <section id="anta" className="editorial-article-row anta-section" aria-labelledby="anta-title">
      <h2 id="anta-title">{t.title}</h2>
      <div className="anta-panel">
        <div className="anta-identity">
          <img className="anta-avatar" src="/images/anta-avatar.webp" alt="" width={56} height={56} loading="lazy" decoding="async" />
          <div className="anta-identity-text">
            <strong>Anta</strong>
            <span>{language === 'fr' ? 'Assistante virtuelle IA' : 'AI Assistant'}</span>
          </div>
        </div>
        <p>{t.intro}</p>
        {!open ? <button type="button" className="anta-primary" onClick={() => setOpen(true)}>{t.start}</button> : (
          <>
            <div className="anta-language" aria-label={language === 'fr' ? 'Langue de discussion' : 'Chat language'}>
              <button type="button" aria-pressed={answerLanguage === 'fr'} onClick={() => setAnswerLanguage('fr')}>Français</button>
              <button type="button" aria-pressed={answerLanguage === 'en'} onClick={() => setAnswerLanguage('en')}>English</button>
            </div>
            <p className="anta-notice">{ui.privacy} <a href="/privacy" className="editorial-link">{ui.privacyLink}</a></p>
            <div className="anta-messages" role="log" aria-live="polite" aria-label="Anta">
              <p className="anta-bubble"><strong>Anta</strong><br />{answerLanguage === 'fr' ? 'Bonjour ! Comment puis-je vous aider ?' : 'Hello! How can I help you?'}</p>
              {exchanges.map((item, i) => (
                <div key={i} className="anta-exchange">
                  <p className="anta-bubble anta-user"><strong>{ui.you}</strong><br />{item.question}</p>
                  <p className="anta-bubble"><strong>Anta</strong><br />{item.answer}</p>
                </div>
              ))}
            </div>
            {exchanges.length >= 5 ? <p role="status">{ui.limit}</p> : (
              <form className="anta-form" onSubmit={ask}>
                <label htmlFor="anta-question">{ui.label}</label>
                <textarea id="anta-question" maxLength={500} rows={3} required value={question} disabled={sending} onChange={event => setQuestion(event.target.value)} placeholder={ui.placeholder} />
                <div ref={challenge} className="anta-verification" />
                {verificationFailed && previewDiagnostics && <p className="anta-notice" role="status">Preview: {verificationCode || 'verification'} · {siteKey?.startsWith('0x4') ? 'site key ending ' + siteKey.slice(-4) + ' (' + siteKey.length + ' chars)' : 'unexpected site key format'}</p>}
                {verificationFailed && <button type="button" className="editorial-link" onClick={() => setVerificationAttempt(n => n + 1)}>{ui.retry}</button>}
                {!token && !verificationFailed && <p className="anta-notice">{ui.verify}</p>}
                <button type="submit" className="anta-primary" disabled={!token || !question.trim() || sending}>{sending ? ui.waiting : ui.send}</button>
                {failed && <p role="alert">{ui.failure}</p>}
              </form>
            )}
            <p className="anta-notice">{ui.note}</p>
          </>
        )}
      </div>
    </section>
  )
}
