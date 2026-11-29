import Link from 'next/link'
import PostCard from './components/PostCard'
import { LAOZHOU_FB } from './components/Follow'
import { L, WaLink } from './components/Lang'
import { IconDrive, IconApprove, IconDocs, IconBank, IconReport, IconAsk, Arrow } from './components/Icons'
import HeroDemo from './components/HeroDemo'
import Hub from './components/Hub'
import BeforeAfter from './components/BeforeAfter'
import PainSlides from './components/PainSlides'
import { getPosts } from './blog/posts'

export const revalidate = 300

// Pictures first, few words, and four interactive moments Jeffrey picked (2026-11-29):
// live demo, pain slides, before/after slider, "connects to everything" hub.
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
      {/* 1. What we do + the live demo */}
      <section className="hero3">
        <div className="wrap hero3-grid">
          <div>
            <h1><L zh={<>让 AI 帮你把单据<br />key 进会计软件</>} en="AI that keys your documents into your accounting software" /></h1>
            <p className="sub"><L zh="Claude 帮你 key，你检查、按 Approve。" en="Claude does the keying. You check and press Approve." /></p>
            <WaLink className="btn wa"><L zh="WhatsApp 老周，看 demo" en="WhatsApp Lao Zhou for a demo" /></WaLink>
          </div>
          <HeroDemo />
        </div>
      </section>

      {/* 2. Their pain, one at a time */}
      <section className="pain">
        <div className="wrap">
          <h2><L zh="月底的你，是不是这样？" en="Is this your month end?" /></h2>
          <PainSlides />
        </div>
      </section>

      {/* 3. Before / after */}
      <section>
        <div className="wrap">
          <h2><L zh="拉一拉，看看差别" en="Drag to see the difference" /></h2>
          <BeforeAfter before="/laozhou/pain-1.webp" after="/laozhou/after-1.webp" />
        </div>
      </section>

      {/* 4. How it works */}
      <section id="how" className="pain">
        <div className="wrap">
          <h2><L zh="3 步就好" en="How it works" /></h2>
          <div className="flow">
            <div className="flow-step"><IconDrive size={96} /><b><L zh="单据放进 Google Drive" en="Put documents in Google Drive" /></b></div>
            <Arrow />
            <div className="flow-step"><img src="/laozhou/logo-claude.png" alt="Claude" width={96} height={96} /><b><L zh="Claude 帮你 key" en="Claude keys them in" /></b></div>
            <Arrow />
            <div className="flow-step"><IconApprove size={96} /><b><L zh="你检查，按 Approve" en="You check and press Approve" /></b></div>
          </div>
        </div>
      </section>

      {/* 5. Connects to everything */}
      <section>
        <div className="wrap hub-wrap">
          <div>
            <h2><L zh="连接你每天在用的工具" en="Connected to the tools you use every day" /></h2>
            <p className="sub"><L zh="会计软件、Gmail、Google Drive、Excel、WhatsApp……不止这些。" en="Accounting software, Gmail, Google Drive, Excel, WhatsApp, and more." /></p>
          </div>
          <Hub />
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
