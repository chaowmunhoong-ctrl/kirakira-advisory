import Link from 'next/link'
import PostCard from './components/PostCard'
import { LAOZHOU_FB } from './components/Follow'
import { L, WaLink } from './components/Lang'
import { IconDocs, IconBank, IconReport, IconAsk } from './components/Icons'
import HeroDemo from './components/HeroDemo'
import FlowChart from './components/FlowChart'
import PainRows from './components/PainRows'
import { getPosts } from './blog/posts'

export const revalidate = 300

// Pictures first, few words, and four interactive moments Jeffrey picked (2026-11-29):
// live demo, small pain -> fix rows, "connects to everything" hub (slides and slider removed at his request).
// Guided by Anthropic's frontend-design skill and Impeccable (animate, delight).

const builds = [
  { Icon: IconDocs, zh: '单据 key 进会计软件', en: 'Documents into your accounting software' },
  { Icon: IconBank, zh: '银行月结单变成 cash book', en: 'Bank statements into the cash book' },
  { Icon: IconReport, zh: '管理报表，几分钟做好', en: 'Management reports in minutes' },
  { Icon: IconAsk, zh: '直接问你的账', en: 'Ask your books a question' },
]

const faqs = [
  { zh: { q: '同事需要学新软件吗？', a: '不用。Claude 连接你现在用的软件，同事只要检查、按 Approve。' },
    en: { q: 'Does my team need to learn new software?', a: 'No. Claude connects to the software you already use. Your team checks and presses Approve.' } },
  { zh: { q: 'AI 会不会自己把账做进去？', a: '不会。每一笔都要有人按 Approve，才会进账。' },
    en: { q: 'Will AI post entries on its own?', a: 'No. Nothing goes into your books until a person presses Approve.' } },
  { zh: { q: '要怎样开始？', a: 'WhatsApp 老周，我们用你月底最花时间的一件工作示范给你看。' },
    en: { q: 'How do we start?', a: 'WhatsApp Lao Zhou. We show you a demo on your slowest month end job.' } },
]

export default async function Home() {
  const posts = await getPosts()
  return (
    <>
      {/* 1. Hero = a chat app window (Jeffrey 2026-11-30, idea from excel.style: the hero IS the tool).
          The accountant asks, Claude prepares the entries, the visitor presses Approve. */}
      <section className="hero-chat">
        <div className="wrap">
          <div className="chatwin">
            <aside className="chat-side" aria-hidden="true">
              <div className="chat-new">＋ <L zh="新对话" en="New chat" /></div>
              <div className="chat-lbl"><L zh="连接的软件" en="Connected" /></div>
              {[['autocount','AutoCount'],['sql','SQL Account'],['bukku','Bukku'],['xero','Xero'],['excel','Excel']].map(([k,n]) => (
                <div key={k} className={'chat-item' + (k === 'autocount' ? ' on' : '')}><img src={`/laozhou/logo-${k}.png`} alt="" />{n}</div>
              ))}
              <div className="chat-item more">＋ Gmail, Drive…</div>
              <div className="chat-me"><img src="/laozhou/profile.png" alt="" /><L zh="老周" en="Lao Zhou" /></div>
            </aside>
            <div className="chat-main">
              <h1 className="chat-h1"><svg className="spark" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#D97757" strokeWidth="4.5" strokeLinecap="round"><line x1="20" y1="4" x2="20" y2="36"/><line x1="4" y1="20" x2="36" y2="20"/><line x1="8.7" y1="8.7" x2="31.3" y2="31.3"/><line x1="31.3" y1="8.7" x2="8.7" y2="31.3"/></g></svg>
                <L zh={<>让 AI 帮你把单据 key 进会计软件</>} en="AI that keys your documents into your accounting software" /></h1>
              <div className="msg-user">
                <L zh="帮我把这个月的单据 key 进 AutoCount" en="Key this month's bills into AutoCount for me" />
                <span className="att">📎 <L zh="4 张单据.pdf" en="4 bills.pdf" /></span>
              </div>
              <div className="msg-ai">
                <p><L zh="好了，4 笔已经准备好。你检查一下，按 Approve 就进账。" en="Done. 4 entries are ready. Check them and press Approve to post." /></p>
                <HeroDemo bare />
              </div>
              <div className="chat-input">
                <span className="ph"><L zh="想知道你的会计行可以怎样开始？" en="Want to see it on your own month end?" /></span>
                <WaLink className="btn wa"><L zh="WhatsApp 老周" en="WhatsApp Lao Zhou" /></WaLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Their pain and the fix, small and simple */}
      <section className="pain pain-small">
        <div className="wrap">
          <PainRows />
        </div>
      </section>

      {/* 3. How it works = the whole workflow, moving (How it works + tools merged, Jeffrey 2026-11-29) */}
      <section id="how">
        <div className="wrap">
          <h2><L zh="怎么做？你跟 Claude 说，Claude 帮你跟所有 apps 沟通" en="How it works: you talk to Claude, Claude talks to all your apps" /></h2>
          <p className="sub" style={{ margin: '10px 0 0', fontWeight: 600 }}><L zh="会计软件、Gmail、Google Drive、Excel……不止这些。" en="Accounting software, Gmail, Google Drive, Excel, and more." /></p>
          <FlowChart />
        </div>
      </section>

      {/* 6. 老周 */}
      <section className="say">
        <div className="wrap say-grid">
          <img src="/laozhou/profile.png" alt="老周" />
          <div>
            <blockquote><L zh="“很多会计只拿 AI 来聊天。让它连接你的账、帮你 key，才真正省时间。”"
              en="“Most accountants only use AI to chat. The real time saving is when it is connected to your books and does the keying.”" /></blockquote>
            <div className="by"><L zh="老周" en="Lao Zhou" />, <a href={LAOZHOU_FB} target="_blank" rel="noopener noreferrer">老周讲AI</a></div>
          </div>
        </div>
      </section>

      {/* 7. What we build */}
      <section>
        <div className="wrap">
          <h2><L zh="我们帮你做的" en="What we build" /></h2>
          <div className="tiles">
            {builds.map(({ Icon, zh, en }) => (
              <Link href="/services" className="tile" key={en}><Icon size={92} /><b><L zh={zh} en={en} /></b></Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Blog */}
      {posts.length > 0 && (
        <section className="pain">
          <div className="wrap">
            <div className="more">
              <h2><L zh="老周讲AI" en="From Lao Zhou" /></h2>
              <Link href="/blog" className="textlink"><L zh="全部文章" en="All posts" /></Link>
            </div>
            <div className="posts">
              {posts.slice(0, 3).map(p => <div key={p.id} style={{ display: 'flex' }}><PostCard p={p} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* 9. Questions */}
      <section>
        <div className="wrap">
          <h2 style={{ textAlign: 'center' }}><L zh="常见问题" en="Questions" /></h2>
          <div className="faq">
            {faqs.map(f => (
              <details key={f.en.q}><summary><L zh={f.zh.q} en={f.en.q} /></summary><p><L zh={f.zh.a} en={f.en.a} /></p></details>
            ))}
          </div>
        </div>
      </section>

      {/* 10. One action */}
      <section className="final" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="box">
            <img src="/laozhou/wave.webp" alt="老周 waving with a WhatsApp chat on his phone" />
            <h2><L zh="想用你自己的单据试试看？" en="Want to see it on your own documents?" /></h2>
            <WaLink className="btn wa"><L zh="WhatsApp 老周：017-338 4916" en="WhatsApp Lao Zhou: 017-338 4916" /></WaLink>
            <p style={{ margin: '18px auto 0', fontSize: 16 }}><L zh="或 email" en="or email" /> <a href="mailto:jeffrey@kirakira.com.my" style={{ fontWeight: 800 }}>jeffrey@kirakira.com.my</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
