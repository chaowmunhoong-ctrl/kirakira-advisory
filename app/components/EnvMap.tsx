'use client'
// The Kira story (Jeffrey, 7 Dec 2026): "I'm building this environment. I'm not building a tool."
// A moving picture of the office: Director, Senior and staff all work in one shared Claude environment,
// which is connected to the apps. Each scene is one real job from the setup running at an accounting firm
// (processing the books, Work Hub status, senior review and remarks, management report, e-Stamping, request to IT).
// Only what is built; no client names (ABC Trading is made up).
import { useEffect, useRef, useState } from 'react'
import { L } from './Lang'

type T = { zh: string; en: string }
type Pt = { x: number; y: number }

// Positions in % of the map box
const P: Record<string, Pt> = {
  dir: { x: 10, y: 14 }, sen: { x: 10, y: 38 }, sa: { x: 10, y: 62 }, sb: { x: 10, y: 86 },
  core: { x: 50, y: 22 },
  review: { x: 41, y: 50 }, hub: { x: 59, y: 50 }, reports: { x: 41, y: 76 }, remarks: { x: 59, y: 76 },
  drive: { x: 90, y: 14 }, books: { x: 90, y: 38 }, stamps: { x: 90, y: 62 }, it: { x: 90, y: 86 },
}
const people: { id: string; ini: string; t: T; s: T }[] = [
  { id: 'dir', ini: 'D', t: { en: 'Director', zh: '董事' }, s: { en: 'reports, decisions', zh: '报表、决定' } },
  { id: 'sen', ini: 'S', t: { en: 'Senior', zh: '主管' }, s: { en: 'checks, remarks', zh: '审核、备注' } },
  { id: 'sa', ini: 'A', t: { en: 'Staff A', zh: '同事 A' }, s: { en: 'does the work', zh: '做账' } },
  { id: 'sb', ini: 'B', t: { en: 'Staff B', zh: '同事 B' }, s: { en: 'does the work', zh: '做账' } },
]
const apps: { id: string; t: T; s: T }[] = [
  { id: 'drive', t: { en: 'Google Drive', zh: 'Google Drive' }, s: { en: 'client documents', zh: '客户单据' } },
  { id: 'books', t: { en: 'Accounting software', zh: '会计软件' }, s: { en: 'Bukku · AutoCount · SQL · Xero', zh: 'Bukku · AutoCount · SQL · Xero' } },
  { id: 'stamps', t: { en: 'LHDN STAMPS', zh: 'LHDN STAMPS' }, s: { en: 'e-Stamping XML', zh: 'e-Stamping XML' } },
  { id: 'it', t: { en: 'IT support', zh: 'IT 支援' }, s: { en: 'changes, fixes', zh: '修改、修复' } },
]
const chips: { id: string; t: T }[] = [
  { id: 'review', t: { en: 'Review pages', zh: '检查页面' } },
  { id: 'hub', t: { en: 'Work Hub', zh: 'Work Hub' } },
  { id: 'reports', t: { en: 'Reports', zh: '报表' } },
  { id: 'remarks', t: { en: 'Remarks & history', zh: '备注和记录' } },
]
const envIds = new Set(['core', 'review', 'hub', 'reports', 'remarks'])

type Scene = { who: string; title: T; ask: T; reply: T; hops: { to: string; t: T }[] }
export const scenes: Scene[] = [
  { who: 'sa', title: { en: 'Process the books', zh: '处理账目' },
    ask: { en: "Process ABC Trading's November bills and bank statement from Drive into Bukku.", zh: '把 Drive 里 ABC Trading 十一月的 bill 和银行月结单处理进 Bukku。' },
    hops: [
      { to: 'drive', t: { en: 'Claude reads 31 documents in Drive', zh: 'Claude 读取 Drive 里 31 份单据' } },
      { to: 'review', t: { en: 'Review page ready: 28 OK, 3 to check', zh: '检查页面准备好：28 份 OK，3 份要核对' } },
      { to: 'sa', t: { en: 'Staff A checks and presses Approve', zh: '同事 A 核对后按 Approve' } },
      { to: 'books', t: { en: 'Posted into Bukku', zh: '进账到 Bukku' } },
    ],
    reply: { en: 'Done. 31 entries posted after your approval, bank lines matched to the bills.', zh: '完成。你批准后 31 笔已经进账，银行记录也配对好 bill。' } },
  { who: 'sen', title: { en: 'Job status', zh: '工作进度' },
    ask: { en: 'Which jobs are waiting for my review this week?', zh: '这个星期有哪些工作等我 review？' },
    hops: [
      { to: 'hub', t: { en: 'Claude checks the Work Hub', zh: 'Claude 查看 Work Hub' } },
      { to: 'sen', t: { en: 'Answer back to the senior', zh: '回复给主管' } },
    ],
    reply: { en: 'Five: two books reviews, one SST return, one e-Stamp batch and one management report.', zh: '5 项：2 个账目 review、1 个 SST 申报、1 批 e-Stamp、1 份管理报表。' } },
  { who: 'sen', title: { en: 'Review and feedback', zh: '审核和反馈' },
    ask: { en: "Show me Staff A's entries for ABC Trading and mark anything odd.", zh: '给我看同事 A 做的 ABC Trading 分录，有问题的标出来。' },
    hops: [
      { to: 'books', t: { en: 'Claude reads the entries in Bukku', zh: 'Claude 读取 Bukku 里的分录' } },
      { to: 'review', t: { en: '2 marked: a new supplier, a bill with no SST number', zh: '标出 2 笔：新供应商、没有 SST 号码的 bill' } },
      { to: 'remarks', t: { en: 'Senior leaves a remark on the job', zh: '主管在这项工作留下备注' } },
      { to: 'sa', t: { en: 'Staff A sees the feedback and fixes it', zh: '同事 A 看到反馈，马上修改' } },
    ],
    reply: { en: 'Remark saved, with a history of who checked what.', zh: '备注已保存，谁检查了什么都有记录。' } },
  { who: 'dir', title: { en: 'Management report', zh: '管理报表' },
    ask: { en: "Prepare ABC Trading's November management report.", zh: '帮我准备 ABC Trading 十一月的管理报表。' },
    hops: [
      { to: 'books', t: { en: 'Claude reads the figures from the accounting software', zh: 'Claude 从会计软件读取数字' } },
      { to: 'reports', t: { en: 'Report made: this month vs last month, points to look at', zh: '报表做好：本月对比上月、要注意的地方' } },
      { to: 'dir', t: { en: 'Director gets the PDF', zh: '董事拿到 PDF' } },
    ],
    reply: { en: 'Ready as a PDF, with this month against last month and the points to look at.', zh: 'PDF 做好了，有本月对比上月，以及要注意的地方。' } },
  { who: 'sb', title: { en: 'e-Stamping', zh: 'e-Stamping' },
    ask: { en: 'Stamp the 18 purchase orders in the Drive folder.', zh: '帮我把 Drive 里 18 张 PO 盖印花税。' },
    hops: [
      { to: 'drive', t: { en: 'Claude reads 18 POs', zh: 'Claude 读取 18 张 PO' } },
      { to: 'review', t: { en: 'Review page: 2 need attention', zh: '检查页面：2 张要注意' } },
      { to: 'sb', t: { en: 'Staff B checks and presses Approve', zh: '同事 B 核对后按 Approve' } },
      { to: 'stamps', t: { en: 'STAMPS XML ready for LHDN', zh: 'LHDN STAMPS XML 准备好' } },
    ],
    reply: { en: 'The XML is ready to upload to LHDN STAMPS.', zh: 'XML 准备好，可以上传到 LHDN STAMPS。' } },
  { who: 'sb', title: { en: 'Request to IT', zh: '向 IT 提要求' },
    ask: { en: 'Request: let me edit the description before I press Approve.', zh: '要求：按 Approve 之前让我可以改 description。' },
    hops: [
      { to: 'it', t: { en: 'Sent to IT support as a request', zh: '作为要求发给 IT 支援' } },
      { to: 'sb', t: { en: 'Status on the requests page until it is live', zh: '在 requests 页面看进度，直到上线' } },
    ],
    reply: { en: 'Sent. You can follow it on the requests page.', zh: '已发出。你可以在 requests 页面看进度。' } },
]

// Path for a scene: start at the person, go through Claude between people and apps
function pathOf(s: Scene): { pts: Pt[]; stepAt: number[] } {
  const pts: Pt[] = [P[s.who]]
  const stepAt: number[] = []
  let cur = s.who
  for (const h of s.hops) {
    if (!envIds.has(cur) && !envIds.has(h.to)) pts.push(P.core)
    else if (!envIds.has(cur) && envIds.has(h.to)) pts.push(P.core)
    pts.push(P[h.to]); stepAt.push(pts.length - 1); cur = h.to
  }
  return { pts, stepAt }
}

const ASK = 1200, SEG = 850, HOLD = 3200

export function EnvMap() {
  const [i, setI] = useState(0)
  const [step, setStep] = useState(-1) // -1 asking, 0..n-1 hops, n = replied
  const dot = useRef<HTMLSpanElement>(null)
  const scene = scenes[i]

  useEffect(() => {
    const { pts, stepAt } = pathOf(scene)
    const segs = pts.length - 1
    const travel = segs * SEG
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const t0 = performance.now()
    setStep(-1)
    const tick = (now: number) => {
      const t = now - t0
      const el = dot.current
      if (t < ASK) {
        if (el) { el.style.opacity = '0'; el.style.left = pts[0].x + '%'; el.style.top = pts[0].y + '%' }
      } else if (t < ASK + travel) {
        const u = (t - ASK) / SEG
        const k = Math.min(Math.floor(u), segs - 1)
        const f = reduce ? 1 : u - k
        const e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2
        const a = pts[k], b = pts[k + 1]
        if (el) { el.style.opacity = '1'; el.style.left = a.x + (b.x - a.x) * e + '%'; el.style.top = a.y + (b.y - a.y) * e + '%' }
        setStep(stepAt.findIndex(p => p >= k + 1))
      } else if (t < ASK + travel + HOLD) {
        if (el) el.style.opacity = '0'
        setStep(scene.hops.length)
      } else {
        setI(v => (v + 1) % scenes.length)
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  const lit = new Set<string>([scene.who])
  scene.hops.forEach((h, n) => { if (n <= step) lit.add(h.to) })
  const active = step >= 0 && step < scene.hops.length ? scene.hops[step].to : step === -1 ? scene.who : ''
  const used = new Set<string>([scene.who, ...scene.hops.map(h => h.to)])

  return (
    <div className="envwrap">
      <div className="envmap2" aria-label="A team of director, senior and staff working in one shared Claude environment connected to Google Drive, accounting software, LHDN STAMPS and IT support">
        <svg className="envlines2" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {people.map(p => <line key={p.id} x1={P[p.id].x + 5} y1={P[p.id].y} x2="31" y2={P[p.id].y} className={used.has(p.id) ? 'on' : ''} />)}
          {apps.map(a => <line key={a.id} x1="69" y1={P[a.id].y} x2={P[a.id].x - 7} y2={P[a.id].y} className={used.has(a.id) ? 'on' : ''} />)}
        </svg>
        <div className="envbox">
          <div className="envhead"><span className="spark" aria-hidden="true">✳</span> <b>Claude</b> <small><L zh="团队共用的环境" en="your team's shared environment" /></small></div>
        </div>
        {chips.map(c => (
          <div key={c.id} className={'envchip' + (lit.has(c.id) ? ' lit' : '') + (active === c.id ? ' now' : '')} style={{ left: P[c.id].x + '%', top: P[c.id].y + '%' }}>
            <L zh={c.t.zh} en={c.t.en} />
          </div>
        ))}
        {people.map(p => (
          <div key={p.id} className={'envperson' + (p.id === scene.who ? ' who' : '') + (lit.has(p.id) ? ' lit' : '') + (active === p.id ? ' now' : '')} style={{ left: P[p.id].x + '%', top: P[p.id].y + '%' }}>
            <span className={'av ' + p.id}>{p.ini}</span>
            <b><L zh={p.t.zh} en={p.t.en} /></b>
            <small><L zh={p.s.zh} en={p.s.en} /></small>
          </div>
        ))}
        {apps.map(a => (
          <div key={a.id} className={'envapp' + (lit.has(a.id) ? ' lit' : '') + (active === a.id ? ' now' : '')} style={{ left: P[a.id].x + '%', top: P[a.id].y + '%' }}>
            <b><L zh={a.t.zh} en={a.t.en} /></b>
            <small><L zh={a.s.zh} en={a.s.en} /></small>
          </div>
        ))}
        <span ref={dot} className="envdot" aria-hidden="true" />
        <div className="envcol l"><L zh="你的团队" en="Your team" /></div>
        <div className="envcol r"><L zh="连接的软件" en="Connected apps" /></div>
      </div>

      <div className="envlive" aria-live="polite">
        <div className="envtabs">
          {scenes.map((s, n) => (
            <button key={n} className={n === i ? 'on' : ''} onClick={() => setI(n)}>{n + 1}. <L zh={s.title.zh} en={s.title.en} /></button>
          ))}
        </div>
        <div className="envtalk">
          <p className="you"><span className="who"><L zh={people.find(p => p.id === scene.who)!.t.zh} en={people.find(p => p.id === scene.who)!.t.en} /></span><L zh={scene.ask.zh} en={scene.ask.en} /></p>
          <ol className="envsteps">
            {scene.hops.map((h, n) => <li key={n} className={n < step ? 'done' : n === step ? 'now' : ''}><L zh={h.t.zh} en={h.t.en} /></li>)}
          </ol>
          <p className={'ai' + (step >= scene.hops.length ? ' show' : '')}><span className="who">Claude</span><L zh={scene.reply.zh} en={scene.reply.en} /></p>
        </div>
      </div>
    </div>
  )
}

// The same six jobs as short chats
export function TeamChats() {
  return (
    <div className="chats">
      {scenes.map(c => (
        <div className="chat" key={c.ask.en}>
          <span className="tag"><L zh={people.find(p => p.id === c.who)!.t.zh} en={people.find(p => p.id === c.who)!.t.en} /> · <L zh={c.title.zh} en={c.title.en} /></span>
          <p className="you"><L zh={c.ask.zh} en={c.ask.en} /></p>
          <p className="ai"><span className="who">Claude</span><L zh={c.reply.zh} en={c.reply.en} /></p>
        </div>
      ))}
    </div>
  )
}
