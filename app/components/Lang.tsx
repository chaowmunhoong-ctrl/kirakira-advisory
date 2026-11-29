'use client'
// English / 中文 switch (Jeffrey, 2026-11-29). English is the default; 中文 is 老周's voice.
// The choice is remembered in the browser; ?lang=en or ?lang=zh in a link also sets it.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Lang = 'zh' | 'en'
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'en', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')
  useEffect(() => {
    const q = new URLSearchParams(location.search).get('lang')
    const saved = (q === 'en' || q === 'zh') ? q : localStorage.getItem('lang')
    if (saved === 'en' || saved === 'zh') setLangState(saved)
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en'
  }, [lang])
  const setLang = (l: Lang) => { setLangState(l); localStorage.setItem('lang', l) }
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)

// <L zh="中文" en="English" />
export function L({ zh, en }: { zh: ReactNode; en: ReactNode }) {
  const { lang } = useLang()
  return <>{lang === 'zh' ? zh : en}</>
}

export function LangSwitch() {
  const { lang, setLang } = useLang()
  return (
    <div className="langsw" role="group" aria-label="Language">
      <button className={lang === 'zh' ? 'on' : ''} onClick={() => setLang('zh')}>中文</button>
      <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
    </div>
  )
}

const WA_NUM = '60173384916'
const WA_MSG = {
  zh: '你好老周，我在 Kirakira 网站看到，想了解 AI 可以怎样帮我的会计工作。',
  en: 'Hi Lao Zhou, I saw the Kirakira website and would like to know how AI can help with our accounts work.',
}

// WhatsApp button / link with a ready message in the visitor's language
export function WaLink({ className, children, plain }: { className?: string; children: ReactNode; plain?: boolean }) {
  const { lang } = useLang()
  const href = plain ? `https://wa.me/${WA_NUM}` : `https://wa.me/${WA_NUM}?text=${encodeURIComponent(WA_MSG[lang])}`
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}
