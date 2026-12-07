'use client'
// Website v3 Option A (Jeffrey chose it 6 Dec 2026): white bar, Kira K logo, dark WhatsApp button.
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { L, LangSwitch, WaLink } from './Lang'

const links = [
  { href: '/services', zh: '服务', en: 'Services' },
  { href: '/#work', zh: '我们的作品', en: 'Our work' },
  { href: '/#pricing', zh: '报价', en: 'Get a quote' },
  { href: '/#faq', zh: '常见问题', en: 'FAQ' },
  { href: '/blog', zh: '文章', en: 'Blog' },
]

export default function Navbar({ blog = false }: { blog?: boolean }) {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const on = (h: string) => !h.includes('#') && path.startsWith(h)
  return (
    <header className="nav3">
      <div className="wrap nav3-in">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <img src="/images/kirakira-logo.svg" alt="Kirakira logo" width={32} height={32} />
          <span>Kirakira <small>Advisory</small></span>
        </Link>
        <nav className={'menu' + (open ? ' open' : '')}>
          {links.filter(l => blog || l.href !== '/blog').map(l => (
            <Link key={l.href} href={l.href} className={on(l.href) ? 'on' : ''} onClick={() => setOpen(false)}><L zh={l.zh} en={l.en} /></Link>
          ))}
          <WaLink className="btn3 dark menu-wa"><L zh="WhatsApp 我们" en="WhatsApp us" /></WaLink>
        </nav>
        <LangSwitch />
        <WaLink className="btn3 dark nav-wa"><L zh="WhatsApp 我们" en="WhatsApp us" /></WaLink>
        <button className="burger3" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><i /><i /><i /></button>
      </div>
    </header>
  )
}
