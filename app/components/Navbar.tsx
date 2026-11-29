'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { L, LangSwitch, WaLink } from './Lang'

const links = [
  { href: '/', zh: '首页', en: 'Home' },
  { href: '/services', zh: '我们帮你做什么', en: 'What we build' },
  { href: '/blog', zh: '老周讲AI 文章', en: 'Blog' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const path = usePathname()
  const on = (h: string) => (h === '/' ? path === '/' : path.startsWith(h))
  return (
    <header className="mast">
      <div className="wrap mast-in">
        <Link href="/" className="logo" onClick={() => setOpen(false)}>
          <img src="/laozhou/profile.png" alt="" />
          <span><b>Kira<span>kira</span></b><small><L zh="会计师的 AI 帮手" en="AI for accountants" /></small></span>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <nav className={'nav' + (open ? ' open' : '')}>
            {links.map(l => (
              <Link key={l.href} href={l.href} className={on(l.href) ? 'on' : ''} onClick={() => setOpen(false)}><L zh={l.zh} en={l.en} /></Link>
            ))}
            <WaLink className="btn wa small"><L zh="WhatsApp 老周" en="WhatsApp Lao Zhou" /></WaLink>
          </nav>
          <LangSwitch />
          <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <L zh="关闭" en="Close" /> : <L zh="菜单" en="Menu" />}</button>
        </div>
      </div>
    </header>
  )
}
