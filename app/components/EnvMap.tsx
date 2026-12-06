'use client'
// The Kira story (Jeffrey, 7 Dec 2026): "I'm building this environment. I'm not building a tool."
// ONE diagram that plays an example step by step (Jeffrey: "show it like step by step ... in one single diagram ...
// only highlight the line that relates ... put a short note in the diagram"). Calm highlights, no moving ball,
// no "Work Hub" (Jeffrey: "there shouldn't be any work hub"). Only what is built (kirakira/OFFER-FACTS.md).
// e-Stamping: Claude makes the bulk XML; staff upload it to LHDN e-Duti Setem themselves (no connection, dashed).
import { useEffect, useState } from 'react'
import { L } from './Lang'

type T = { zh: string; en: string }
type Box = { id: string; x: number; y: number; h: T; s: T; out?: boolean }

const boxes: Box[] = [
  { id: 'team', x: 50, y: 9, h: { en: 'Your team', zh: '你的团队' }, s: { en: 'Staff · Senior · Director', zh: '同事 · 主管 · 董事' } },
  { id: 'files', x: 13, y: 38, h: { en: 'Your files', zh: '你的文件' }, s: { en: 'Google Drive', zh: 'Google Drive' } },
  { id: 'review', x: 18, y: 80, h: { en: 'Review page', zh: '检查页面' }, s: { en: 'Check, then Approve', zh: '核对后按 Approve' } },
  { id: 'books', x: 87, y: 38, h: { en: 'Accounting software', zh: '会计软件' }, s: { en: 'Bukku · SQL · AutoCount · Xero', zh: 'Bukku · SQL · AutoCount · Xero' } },
  { id: 'reports', x: 82, y: 80, h: { en: 'Reports', zh: '报表' }, s: { en: 'Management reports', zh: '管理报表' } },
  { id: 'xml', x: 50, y: 91, h: { en: 'XML file', zh: 'XML 文件' }, s: { en: 'for e-Stamping', zh: 'e-Stamping 用' } },
  { id: 'eds', x: 13, y: 9, out: true, h: { en: 'LHDN e-Duti Setem', zh: 'LHDN e-Duti Setem' }, s: { en: 'your staff upload it', zh: '由同事自己上传' } },
]
const B = Object.fromEntries(boxes.map(b => [b.id, b]))
// Lines: Claude to each box, plus a dashed team > e-Duti Setem line (staff upload by hand, no connection)
const lines: { id: string; a: string; b: string; dashed?: boolean }[] = [
  ...['team', 'files', 'review', 'books', 'reports', 'xml'].map(id => ({ id, a: 'core', b: id })),
  { id: 'upload', a: 'team', b: 'eds', dashed: true },
]
const P = (id: string) => (id === 'core' ? { x: 50, y: 50 } : B[id])

type Step = { boxes: string[]; lines: string[]; t: T }
const examples: { title: T; steps: Step[] }[] = [
  { title: { en: 'Example 1: process the invoices', zh: '例子 1：处理单据' }, steps: [
    { boxes: ['team'], lines: ['team'], t: { en: 'Staff asks Claude: "Process this month’s invoices."', zh: '同事请 Claude：「处理这个月的单据。」' } },
    { boxes: ['files'], lines: ['files'], t: { en: 'Claude reads the documents in your Google Drive.', zh: 'Claude 读取 Google Drive 里的单据。' } },
    { boxes: ['review', 'team'], lines: ['review'], t: { en: 'Staff check each entry on the review page and press Approve.', zh: '同事在检查页面逐笔核对，按 Approve。' } },
    { boxes: ['books'], lines: ['books'], t: { en: 'Claude keys the approved entries into your accounting software.', zh: 'Claude 把批准的分录 key 进你的会计软件。' } },
    { boxes: ['team', 'reports'], lines: ['team', 'reports'], t: { en: 'The director asks for the monthly report. Claude makes it from the books.', zh: '董事要月报，Claude 从账里做好管理报表。' } },
    { boxes: ['team', 'books'], lines: ['team', 'books'], t: { en: 'Anyone asks a question. Claude answers from the books.', zh: '谁有问题都可以问，Claude 从账里找答案。' } },
  ] },
  { title: { en: 'Example 2: e-Stamping', zh: '例子 2：e-Stamping' }, steps: [
    { boxes: ['team'], lines: ['team'], t: { en: 'Staff asks Claude: "Stamp these purchase orders."', zh: '同事请 Claude：「这些 PO 要盖印花税。」' } },
    { boxes: ['files'], lines: ['files'], t: { en: 'Claude reads the purchase order PDFs.', zh: 'Claude 读取 PO 的 PDF。' } },
    { boxes: ['review', 'team'], lines: ['review'], t: { en: 'Staff check them on the review page and press Approve.', zh: '同事在检查页面核对，按 Approve。' } },
    { boxes: ['xml'], lines: ['xml'], t: { en: 'Claude makes the bulk upload XML file.', zh: 'Claude 做好批量上传的 XML 文件。' } },
    { boxes: ['team', 'eds'], lines: ['upload'], t: { en: 'Staff upload the file to LHDN e-Duti Setem themselves. We do not connect to LHDN.', zh: '同事自己把文件上传到 LHDN e-Duti Setem。我们不直接连接 LHDN。' } },
  ] },
]

const PACE = 4200

export function EnvMap() {
  const [ex, setEx] = useState(0)
  const [st, setSt] = useState(0)
  const [auto, setAuto] = useState(true)
  const steps = examples[ex].steps
  const step = steps[st]

  useEffect(() => {
    if (!auto) return
    const id = setTimeout(() => {
      if (st < steps.length - 1) setSt(st + 1)
      else { setEx((ex + 1) % examples.length); setSt(0) }
    }, PACE)
    return () => clearTimeout(id)
  }, [auto, ex, st, steps.length])

  const go = (n: number) => { setAuto(false); setSt(Math.max(0, Math.min(steps.length - 1, n))) }
  const pick = (n: number) => { setAuto(false); setEx(n); setSt(0) }
  // Which step number each box first appears in (shown as a small badge)
  const badge: Record<string, number> = {}
  steps.forEach((s, i) => { if (i <= st) s.boxes.forEach(b => { if (badge[b] === undefined) badge[b] = i + 1 }) })
  // Only the boxes and lines this example uses (Jeffrey: fewer boxes)
  const usedB = new Set(steps.flatMap(s => s.boxes))
  const usedL = new Set(steps.flatMap(s => s.lines))
  const on = new Set(step.boxes)
  const lit = new Set(step.lines)

  return (
    <div className="envwrap">
      <div className="envtabs2" role="tablist">
        {examples.map((e, i) => (
          <button key={i} role="tab" aria-selected={i === ex} className={i === ex ? 'on' : ''} onClick={() => pick(i)}><L zh={e.title.zh} en={e.title.en} /></button>
        ))}
      </div>
      <div className="envmap">
        <div className="envin">
          <svg className="envlines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {lines.filter(l => usedL.has(l.id)).map(l => {
              const a = P(l.a), b = P(l.b)
              return <line key={l.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={(l.dashed ? 'dash ' : '') + (lit.has(l.id) ? 'on' : '')} />
            })}
          </svg>
          <div className="envcore">
            <span className="spark" aria-hidden="true">✳</span>
            <b>Claude</b>
            <small><L zh="团队共用的环境" en="your team's shared environment" /></small>
          </div>
          {boxes.filter(b => usedB.has(b.id)).map(b => (
            <div key={b.id} className={'envnode' + (b.out ? ' out' : '') + (on.has(b.id) ? ' now' : '') + (badge[b.id] && !on.has(b.id) ? ' done' : '')} style={{ left: `${b.x}%`, top: `${b.y}%` }}>
              {badge[b.id] !== undefined && <span className="num">{badge[b.id]}</span>}
              <b><L zh={b.h.zh} en={b.h.en} /></b>
              <small><L zh={b.s.zh} en={b.s.en} /></small>
            </div>
          ))}
        </div>
      </div>
      <div className="envstep" aria-live="polite">
        <button className="nav" onClick={() => go(st - 1)} disabled={st === 0} aria-label="Previous step">‹</button>
        <div className="txt">
          <span className="count"><L zh={`第 ${st + 1} 步，共 ${steps.length} 步`} en={`Step ${st + 1} of ${steps.length}`} /></span>
          <p><L zh={step.t.zh} en={step.t.en} /></p>
          <span className="dots">{steps.map((_, i) => <i key={i} className={i === st ? 'on' : i < st ? 'done' : ''} onClick={() => go(i)} />)}</span>
        </div>
        <button className="nav" onClick={() => go(st + 1)} disabled={st === steps.length - 1} aria-label="Next step">›</button>
      </div>
    </div>
  )
}
