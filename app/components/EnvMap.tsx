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

// No moving ball (Jeffrey, 7 Dec 2026: he does not want the yellow ball travelling); the running job shows as calm highlights.
// Radial layout (Jeffrey preferred it, 7 Dec 2026): Claude in the centre, the team and every app around it.
// Positions in % of the map box (centre 50/50)
type Node = { id: string; x: number; y: number; h: T; s: T }
const nodes: Node[] = [
  { id: 'team', x: 50, y: 10, h: { en: 'Your whole team', zh: '你的整个团队' }, s: { en: '', zh: '' } },
  { id: 'books', x: 86, y: 25, h: { en: 'Accounting software', zh: '会计软件' }, s: { en: 'AutoCount · SQL · Bukku · Xero', zh: 'AutoCount · SQL · Bukku · Xero' } },
  { id: 'drive', x: 91, y: 55, h: { en: 'Your files', zh: '你的文件' }, s: { en: 'Google Drive, phone photos', zh: 'Google Drive、手机照片' } },
  { id: 'review', x: 78, y: 85, h: { en: 'Review pages', zh: '检查页面' }, s: { en: 'Check, remarks, Approve', zh: '核对、备注、Approve' } },
  { id: 'estamp', x: 50, y: 93, h: { en: 'e-Stamping file', zh: 'e-Stamping 文件' }, s: { en: 'XML file, you upload to STAMPS', zh: 'XML 文件，由你上传到 STAMPS' } },
  { id: 'hub', x: 22, y: 85, h: { en: 'Work Hub', zh: 'Work Hub' }, s: { en: 'Every job and deadline', zh: '每项工作和截止日期' } },
  { id: 'reports', x: 9, y: 55, h: { en: 'Reports', zh: '报表' }, s: { en: 'Management reports, answers', zh: '管理报表、直接问账' } },
  { id: 'requests', x: 14, y: 25, h: { en: 'Requests to IT', zh: '向 IT 提要求' }, s: { en: 'Feedback, changes, status', zh: '反馈、修改、进度' } },
]
const NP: Record<string, Pt> = Object.fromEntries(nodes.map(n => [n.id, { x: n.x, y: n.y }]))
const CORE: Pt = { x: 50, y: 50 }
const people: { id: string; t: T }[] = [
  { id: 'dir', t: { en: 'Director', zh: '董事' } },
  { id: 'sen', t: { en: 'Senior', zh: '主管' } },
  { id: 'sa', t: { en: 'Staff A', zh: '同事 A' } },
  { id: 'sb', t: { en: 'Staff B', zh: '同事 B' } },
]
// Scene points to diagram nodes
const MAP: Record<string, string> = { dir: 'team', sen: 'team', sa: 'team', sb: 'team', drive: 'drive', books: 'books', review: 'review', remarks: 'review',
  hub: 'hub', reports: 'reports', stamps: 'estamp', it: 'requests' }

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
      { to: 'stamps', t: { en: 'XML file prepared, Staff B uploads it to LHDN STAMPS', zh: 'XML 文件准备好，同事 B 自己上传到 LHDN STAMPS' } },
    ],
    reply: { en: 'The XML file is ready for you to upload to LHDN STAMPS.', zh: 'XML 文件准备好了，你可以自己上传到 LHDN STAMPS。' } },
  { who: 'sb', title: { en: 'Request to IT', zh: '向 IT 提要求' },
    ask: { en: 'Request: let me edit the description before I press Approve.', zh: '要求：按 Approve 之前让我可以改 description。' },
    hops: [
      { to: 'it', t: { en: 'Sent to IT support as a request', zh: '作为要求发给 IT 支援' } },
      { to: 'sb', t: { en: 'Status on the requests page until it is live', zh: '在 requests 页面看进度，直到上线' } },
    ],
    reply: { en: 'Sent. You can follow it on the requests page.', zh: '已发出。你可以在 requests 页面看进度。' } },
]

// Path for a scene: every hop goes through Claude in the centre
function pathOf(s: Scene): { pts: Pt[]; stepAt: number[] } {
  const pts: Pt[] = [NP[MAP[s.who]]]
  const stepAt: number[] = []
  for (const h of s.hops) { pts.push(CORE); pts.push(NP[MAP[h.to]]); stepAt.push(pts.length - 1) }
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

  const lit = new Set<string>(['team'])
  scene.hops.forEach((h, n) => { if (n <= step) lit.add(MAP[h.to]) })
  const curHop = step >= 0 && step < scene.hops.length ? scene.hops[step].to : step === -1 ? scene.who : ''
  const active = curHop ? MAP[curHop] : ''
  const person = people.find(p => p.id === curHop)?.id || (step === -1 || step >= scene.hops.length ? scene.who : '')
  const used = new Set<string>(['team', ...scene.hops.map(h => MAP[h.to])])

  return (
    <div className="envwrap">
      <div className="envmap" aria-label="Claude at the centre, connected to your team, accounting software, files, review pages, Work Hub, reports and IT requests, and preparing e-Stamping XML files">
       <div className="envin">
        <svg className="envlines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {nodes.filter(n => n.id !== 'estamp').map(n => <line key={n.id} x1={n.x} y1={n.y} x2="50" y2="50" className={(n.id === 'team' ? 'team ' : '') + (used.has(n.id) ? 'on' : '')} />)}
        </svg>
        <div className="envcore">
          <span className="spark" aria-hidden="true">✳</span>
          <b>Claude</b>
          <small><L zh="团队共用的环境" en="your team's shared environment" /></small>
        </div>
        {nodes.map(n => (
          <div key={n.id} className={'envnode' + (n.id === 'team' ? ' team' : '') + (n.id === 'estamp' ? ' out' : '') + (lit.has(n.id) ? ' lit' : '') + (active === n.id ? ' now' : '')} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            <b><L zh={n.h.zh} en={n.h.en} /></b>
            {n.id === 'team'
              ? <span className="roles">{people.map(p => <i key={p.id} className={p.id === person ? 'on' : ''}><L zh={p.t.zh} en={p.t.en} /></i>)}</span>
              : <small><L zh={n.s.zh} en={n.s.en} /></small>}
          </div>
        ))}
       </div>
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
