'use client'
// The Kira story (Jeffrey, 7 Dec 2026): "I'm building this environment. I'm not building a tool."
// One shared Claude workspace for the whole team, with every piece of software, file, review page and request
// connected to it. Only what is built (modelled on the setup running at an accounting firm; no client names).
import { L } from './Lang'

type T = { zh: string; en: string }
type Node = { id: string; x: number; y: number; h: T; s: T; team?: boolean }

// Positions in % of the map box (centre 50/50)
const nodes: Node[] = [
  { id: 'team', x: 50, y: 9, team: true, h: { en: 'Your whole team', zh: '你的整个团队' }, s: { en: 'Staff · Senior · Director · Admin', zh: '同事 · Senior · Director · Admin' } },
  { id: 'books', x: 86, y: 25, h: { en: 'Accounting software', zh: '会计软件' }, s: { en: 'AutoCount · SQL · Bukku · Xero', zh: 'AutoCount · SQL · Bukku · Xero' } },
  { id: 'drive', x: 91, y: 55, h: { en: 'Your files', zh: '你的文件' }, s: { en: 'Google Drive, phone photos', zh: 'Google Drive、手机照片' } },
  { id: 'review', x: 78, y: 85, h: { en: 'Review pages', zh: '检查页面' }, s: { en: 'Check, then Approve', zh: '核对后按 Approve' } },
  { id: 'estamp', x: 50, y: 93, h: { en: 'e-Stamping', zh: 'e-Stamping' }, s: { en: 'LHDN STAMPS XML', zh: 'LHDN STAMPS XML' } },
  { id: 'hub', x: 22, y: 85, h: { en: 'Work Hub', zh: 'Work Hub' }, s: { en: 'Every job and deadline', zh: '每项工作和截止日期' } },
  { id: 'reports', x: 9, y: 55, h: { en: 'Reports', zh: '报表' }, s: { en: 'Management reports, answers', zh: '管理报表、直接问账' } },
  { id: 'requests', x: 14, y: 25, h: { en: 'Requests to IT', zh: '向 IT 提要求' }, s: { en: 'Feedback, changes, status', zh: '反馈、修改、进度' } },
]

export function EnvMap() {
  return (
    <div className="envmap" role="img" aria-label="Claude at the centre, connected to your team, accounting software, files, review pages, e-Stamping, Work Hub, reports and IT requests">
      <svg className="envlines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {nodes.map((n, i) => (
          <line key={n.id} x1="50" y1="50" x2={n.x} y2={n.y} className={n.team ? 'team' : ''} style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
      </svg>
      <div className="envcore">
        <span className="spark" aria-hidden="true">✳</span>
        <b>Claude</b>
        <small><L zh="团队共用的工作区" en="one shared team workspace" /></small>
      </div>
      {nodes.map(n => (
        <div key={n.id} className={'envnode' + (n.team ? ' team' : '')} style={{ left: `${n.x}%`, top: `${n.y}%` }}>
          <b><L zh={n.h.zh} en={n.h.en} /></b>
          <small><L zh={n.s.zh} en={n.s.en} /></small>
        </div>
      ))}
    </div>
  )
}

// "What your team does in it": real things the built setup does, as short chats
const chats: { tag: T; q: T; a: T }[] = [
  { tag: { en: 'Process your invoices', zh: '帮你处理单据' },
    q: { en: 'Process the November invoices and bills in the Drive folder into Bukku.', zh: '把 Drive 文件夹里十一月的 invoice 和 bill 处理进 Bukku。' },
    a: { en: 'Read 24 documents: 22 ready, 2 to check. The review page is ready. Press Approve and I post them into Bukku.', zh: '读好 24 份单据：22 份没问题，2 份要核对。检查页面准备好了，你按 Approve，我就进账到 Bukku。' } },
  { tag: { en: 'Job status · Work Hub', zh: '工作进度 · Work Hub' },
    q: { en: "What's the status of ABC Trading's November books?", zh: 'ABC Trading 十一月的账做到哪里了？' },
    a: { en: 'Bills keyed and approved. Bank statement: 3 lines still to check. Management report not made yet.', zh: 'Bill 已经 key 好并批准。银行月结单还有 3 行要核对。管理报表还没做。' } },
  { tag: { en: 'Feedback on your work', zh: '你的工作反馈' },
    q: { en: 'Any notes on my entries?', zh: '我做的分录有没有备注？' },
    a: { en: 'Two are marked for a closer look: a new supplier, and a bill with no SST number. One remark from your senior.', zh: '有 2 笔要再看：一个新供应商，一张没有 SST 号码的 bill。Senior 留了 1 条备注。' } },
  { tag: { en: 'Work in one place', zh: '工作集中在一个地方' },
    q: { en: 'Stamp the 18 purchase orders in the Drive folder.', zh: '帮我把 Drive 文件夹里的 18 张 PO 盖印花税。' },
    a: { en: 'Read 18 POs. The review page is ready, 2 need your attention. After approval I make the STAMPS XML.', zh: '18 张 PO 读好了。检查页面准备好，有 2 张要你注意。批准后我做 STAMPS XML。' } },
  { tag: { en: 'Answers from the source', zh: '从官方来源回答' },
    q: { en: 'Is this tenancy agreement stampable, and how much?', zh: '这份租约要盖印花税吗？要多少？' },
    a: { en: 'Answered from the Stamp Act and orders, with the section quoted. The amount is worked out in code, not guessed.', zh: '从 Stamp Act 和相关法令找答案，附上条文。金额由程式计算，不是猜的。' } },
  { tag: { en: 'Requests to IT', zh: '向 IT 提要求' },
    q: { en: "Request: add a 'project code' column to the review page.", zh: '要求：检查页面加一栏 project code。' },
    a: { en: 'Sent to IT. You and your team can follow it on the requests page until it is live.', zh: '已经发给 IT。你和团队可以在 requests 页面看进度，直到上线。' } },
]

export function TeamChats() {
  return (
    <div className="chats">
      {chats.map(c => (
        <div className="chat" key={c.q.en}>
          <span className="tag"><L zh={c.tag.zh} en={c.tag.en} /></span>
          <p className="you"><L zh={c.q.zh} en={c.q.en} /></p>
          <p className="ai"><span className="who">Claude</span><L zh={c.a.zh} en={c.a.en} /></p>
        </div>
      ))}
    </div>
  )
}
