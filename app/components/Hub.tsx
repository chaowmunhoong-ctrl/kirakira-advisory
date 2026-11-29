// "Connects to everything": Claude in the middle, the tools around it, lines that pulse inwards.
// Motion here explains a relationship (what connects to what), per Impeccable's animate guide.
import type { ReactElement } from 'react'
import { L } from './Lang'

function Gmail() {
  return <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><path d="M6 12h36v26H6z" fill="#fff" stroke="#161616" strokeWidth="2" /><path d="M6 12l18 14 18-14" fill="none" stroke="#EA4335" strokeWidth="4" strokeLinejoin="round" /><path d="M6 14v24h6V20zM42 14v24h-6V20z" fill="#4285F4" /></svg>
}
function Drive() {
  return <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><path d="M17 6h14l14 24h-14z" fill="#FBBC04" /><path d="M17 6L3 30l7 12 14-24z" fill="#0F9D58" /><path d="M10 42h28l7-12H17z" fill="#4285F4" /></svg>
}
function Sheets() {
  return <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><path d="M10 4h20l10 10v30H10z" fill="#0F9D58" /><path d="M30 4v10h10" fill="#87CEAC" /><path d="M16 22h18v14H16z" fill="#fff" /><path d="M16 29h18M25 22v14" stroke="#0F9D58" strokeWidth="2" /></svg>
}
function WhatsApp() {
  return <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><circle cx="24" cy="23" r="17" fill="#25D366" /><path d="M10 40l3-9" stroke="#25D366" strokeWidth="6" strokeLinecap="round" /><path d="M18 16c-1 2 0 6 4 10s8 5 10 4l1-3-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z" fill="#fff" /></svg>
}
function More() {
  return <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#ffd23f" stroke="#161616" strokeWidth="2" /><path d="M24 15v18M15 24h18" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" /></svg>
}

type Node = { key: string; label: { zh: string; en: string }; img?: string; Svg?: () => ReactElement }
const nodes: Node[] = [
  { key: 'autocount', label: { zh: 'AutoCount', en: 'AutoCount' }, img: '/laozhou/logo-autocount.png' },
  { key: 'gmail', label: { zh: 'Gmail', en: 'Gmail' }, Svg: Gmail },
  { key: 'sql', label: { zh: 'SQL Account', en: 'SQL Account' }, img: '/laozhou/logo-sql.png' },
  { key: 'drive', label: { zh: 'Google Drive', en: 'Google Drive' }, Svg: Drive },
  { key: 'bukku', label: { zh: 'Bukku', en: 'Bukku' }, img: '/laozhou/logo-bukku.png' },
  { key: 'sheets', label: { zh: 'Google Sheets', en: 'Google Sheets' }, Svg: Sheets },
  { key: 'xero', label: { zh: 'Xero', en: 'Xero' }, img: '/laozhou/logo-xero.png' },
  { key: 'excel', label: { zh: 'Excel', en: 'Excel' }, img: '/laozhou/logo-excel.png' },
  { key: 'whatsapp', label: { zh: 'WhatsApp', en: 'WhatsApp' }, Svg: WhatsApp },
  { key: 'more', label: { zh: '还有更多', en: 'and more' }, Svg: More },
]

export default function Hub() {
  const n = nodes.length
  const R = 42 // percent of the box
  return (
    <div className="hub">
      <svg className="hub-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map((_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2
          const x = 50 + R * Math.cos(a), y = 50 + R * Math.sin(a)
          return <line key={i} x1={x} y1={y} x2="50" y2="50" style={{ animationDelay: `${(i % 5) * 0.35}s` }} />
        })}
      </svg>
      <div className="hub-core"><img src="/laozhou/logo-claude.png" alt="Claude" /><b>Claude</b></div>
      {nodes.map((node, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2
        const style = { left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` }
        return (
          <div className="hub-node" key={node.key} style={style}>
            <span className="hub-icon">{node.img ? <img src={node.img} alt="" /> : node.Svg ? <node.Svg /> : null}</span>
            <small><L zh={node.label.zh} en={node.label.en} /></small>
          </div>
        )
      })}
    </div>
  )
}
