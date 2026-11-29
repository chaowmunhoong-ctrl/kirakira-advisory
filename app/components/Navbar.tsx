'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'What we build' },
  { href: '/blog', label: 'Blog' },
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
          <span><b>Kira<span>kira</span></b><small>AI for accounting firms</small></span>
        </Link>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? 'Close' : 'Menu'}</button>
        <nav className={'nav' + (open ? ' open' : '')}>
          {links.map(l => (
            <Link key={l.href} href={l.href} className={on(l.href) ? 'on' : ''} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a className="btn wa small" href="https://wa.me/60173384916" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
        </nav>
      </div>
    </header>
  )
}
