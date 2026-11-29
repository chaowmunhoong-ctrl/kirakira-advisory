'use client'
// The whole workflow as a moving flow chart (Jeffrey, 2026-11-29):
// you talk to Claude -> Claude works in your apps -> the apps send results back -> Claude reports to you.
// Lines move in the direction of the current step. Visitors pick an example task.
import { useEffect, useState, type ReactElement } from 'react'
import { L, useLang } from './Lang'

/* ---------- app icons ---------- */
function Gmail() {
  return <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><path d="M6 12h36v26H6z" fill="#fff" stroke="#161616" strokeWidth="2" /><path d="M6 12l18 14 18-14" fill="none" stroke="#EA4335" strokeWidth="4" strokeLinejoin="round" /><path d="M6 14v24h6V20zM42 14v24h-6V20z" fill="#4285F4" /></svg>
}
function Drive() {
  return <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><path d="M17 6h14l14 24h-14z" fill="#FBBC04" /><path d="M17 6L3 30l7 12 14-24z" fill="#0F9D58" /><path d="M10 42h28l7-12H17z" fill="#4285F4" /></svg>
}
function Sheets() {
  return <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><path d="M10 4h20l10 10v30H10z" fill="#0F9D58" /><path d="M30 4v10h10" fill="#87CEAC" /><path d="M16 22h18v14H16z" fill="#fff" /><path d="M16 29h18M25 22v14" stroke="#0F9D58" strokeWidth="2" /></svg>
}
function WhatsApp() {
  return <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><circle cx="24" cy="23" r="17" fill="#25D366" /><path d="M10 40l3-9" stroke="#25D366" strokeWidth="6" strokeLinecap="round" /><path d="M18 16c-1 2 0 6 4 10s8 5 10 4l1-3-4-2-2 2c-2-1-4-3-5-5l2-2-2-4z" fill="#fff" /></svg>
}
function More() {
  return <svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#ffd23f" stroke="#161616" strokeWidth="2" /><path d="M24 15v18M15 24h18" stroke="#161616" strokeWidth="3.5" strokeLinecap="round" /></svg>
}

type App = { key: string; name: { zh: string; en: string }; img?: string; Svg?: () => ReactElement }
const apps: App[] = [
  { key: 'autocount', name: { zh: 'AutoCount', en: 'AutoCount' }, img: '/laozhou/logo-autocount.png' },
  { key: 'sql', name: { zh: 'SQL Account', en: 'SQL Account' }, img: '/laozhou/logo-sql.png' },
  { key: 'bukku', name: { zh: 'Bukku', en: 'Bukku' }, img: '/laozhou/logo-bukku.png' },
  { key: 'xero', name: { zh: 'Xero', en: 'Xero' }, img: '/laozhou/logo-xero.png' },
  { key: 'gmail', name: { zh: 'Gmail', en: 'Gmail' }, Svg: Gmail },
  { key: 'drive', name: { zh: 'Google Drive', en: 'Google Drive' }, Svg: Drive },
  { key: 'sheets', name: { zh: 'Google Sheets', en: 'Google Sheets' }, Svg: Sheets },
  { key: 'excel', name: { zh: 'Excel', en: 'Excel' }, img: '/laozhou/logo-excel.png' },
  { key: 'whatsapp', name: { zh: 'WhatsApp', en: 'WhatsApp' }, Svg: WhatsApp },
  { key: 'more', name: { zh: '还有更多', en: 'and more' }, Svg: More },
]

/* ---------- example tasks ---------- */
const tasks = [
  { key: 'key', apps: ['drive', 'autocount'],
    label: { zh: 'Key 单据', en: 'Key in bills' },
    ask: { zh: '帮我把 Drive 里这个月的单据 key 进 AutoCount', en: 'Key this month’s bills in Drive into AutoCount' },
    reply: { zh: '✓ 12 张单据已准备好，等你按 Approve', en: '✓ 12 bills prepared. Waiting for your Approve' } },
  { key: 'owe', apps: ['bukku', 'gmail'],
    label: { zh: '谁还欠钱', en: 'Who owes us' },
    ask: { zh: '这个月哪些客户还没付钱？', en: 'Which customers have not paid this month?' },
    reply: { zh: '3 个客户还没付。要我写 email 提醒他们吗？', en: '3 customers have not paid. Shall I draft reminder emails?' } },
  { key: 'report', apps: ['sql', 'excel', 'gmail'],
    label: { zh: '月报表', en: 'Monthly report' },
    ask: { zh: '做这个月的管理报表', en: 'Make this month’s management report' },
    reply: { zh: '✓ 报表做好了，PDF 已放进你的 Gmail 草稿', en: '✓ Report done. The PDF is in your Gmail drafts' } },
]

/* ---------- layout (SVG units, the box is 1000 x 640) ----------
   Apps sit on an arc around Claude so no line crosses another app. */
const W = 1000, H = 640
const YOU = { x: 130, y: 320 }, CLAUDE = { x: 470, y: 320 }
// one tidy column on the right; the lines fan out from Claude, so none cross
const appPos = apps.map((_, i) => ({ x: 820, y: 52 + i * 59.5 }))
const pct = (p: { x: number; y: number }) => ({ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` })
const curve = (a: { x: number; y: number }, b: { x: number; y: number }) =>
  `M${a.x} ${a.y} C${a.x + 120} ${a.y}, ${b.x - 140} ${b.y}, ${b.x} ${b.y}`

const steps = [
  { zh: '你跟 Claude 说', en: 'You tell Claude' },
  { zh: 'Claude 去你的 apps 做事', en: 'Claude works in your apps' },
  { zh: 'Apps 把结果交回 Claude', en: 'Your apps send results back' },
  { zh: 'Claude 回报给你', en: 'Claude reports back to you' },
]

export default function FlowChart() {
  const { lang } = useLang()
  const [t, setT] = useState(0)
  const [step, setStep] = useState(0)
  const [still, setStill] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); setStep(3); return }
    const id = setInterval(() => setStep(s => (s + 1) % 4), 1900)
    return () => clearInterval(id)
  }, [])

  const task = tasks[t]
  const active = new Set(task.apps)
  const pick = (i: number) => { setT(i); if (!still) setStep(0) }

  return (
    <div className="fc">
      <div className="fc-tabs" role="group" aria-label="Example task">
        <span><L zh="试试看：" en="Try it:" /></span>
        {tasks.map((x, i) => (
          <button key={x.key} className={i === t ? 'on' : ''} onClick={() => pick(i)}><L zh={x.label.zh} en={x.label.en} /></button>
        ))}
      </div>

      <div className="fc-board">
        <svg className="fc-lines" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {/* you <-> claude */}
          <path d={`M${YOU.x + 70} ${YOU.y} L${CLAUDE.x - 80} ${CLAUDE.y}`} className="base" />
          <path d={`M${YOU.x + 70} ${YOU.y} L${CLAUDE.x - 80} ${CLAUDE.y}`}
            className={'live ' + (step === 0 ? 'go' : step === 3 ? 'back green' : 'off')} />
          {/* claude <-> apps */}
          {apps.map((a, i) => {
            const d = curve({ x: CLAUDE.x + 84, y: CLAUDE.y }, { x: appPos[i].x - 30, y: appPos[i].y })
            const on = active.has(a.key)
            return (
              <g key={a.key}>
                <path d={d} className="base" />
                <path d={d} className={'live ' + (on && step === 1 ? 'go' : on && step === 2 ? 'back green' : 'off')} />
              </g>
            )
          })}
        </svg>

        {/* You */}
        <div className="fc-you" style={pct(YOU)}>
          <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#ffd23f" stroke="#161616" strokeWidth="3" /><circle cx="32" cy="25" r="9" fill="#fff" stroke="#161616" strokeWidth="3" /><path d="M15 52c3-10 10-14 17-14s14 4 17 14" fill="#fff" stroke="#161616" strokeWidth="3" strokeLinecap="round" /></svg>
          <b><L zh="你" en="You" /></b>
        </div>
        <div className={'fc-bubble ask' + (step === 0 || still ? ' show' : '')} style={pct({ x: YOU.x + 10, y: 120 })}>
          {lang === 'zh' ? task.ask.zh : task.ask.en}
        </div>
        <div className={'fc-bubble reply' + (step === 3 ? ' show' : '')} style={pct({ x: YOU.x + 10, y: 530 })}>
          {lang === 'zh' ? task.reply.zh : task.reply.en}
        </div>

        {/* Claude */}
        <div className={'fc-claude' + (step === 1 || step === 2 ? ' busy' : '')} style={pct(CLAUDE)}>
          <img src="/laozhou/logo-claude.png" alt="Claude" />
          <b>Claude</b>
        </div>

        {/* Apps */}
        {apps.map((a, i) => (
          <div key={a.key} className={'fc-app' + (active.has(a.key) ? ' on' : '') + (active.has(a.key) && (step === 1 || step === 2) ? ' busy' : '')} style={pct(appPos[i])}>
            <span>{a.img ? <img src={a.img} alt="" /> : a.Svg ? <a.Svg /> : null}</span>
            <small><L zh={a.name.zh} en={a.name.en} /></small>
          </div>
        ))}
      </div>

      <ol className="fc-steps">
        {steps.map((s, i) => (
          <li key={s.en} className={i === step ? 'on' : ''}><b>{i + 1}</b><L zh={s.zh} en={s.en} /></li>
        ))}
      </ol>
    </div>
  )
}
