import Link from 'next/link'
import PostCard from './components/PostCard'
import { LAOZHOU_FB } from './components/Follow'
import { L, WaLink } from './components/Lang'
import { getPosts } from './blog/posts'

export const revalidate = 300

// Simple on purpose (Jeffrey, 2026-11-29): one message per section, no tags or labels, little text.
// Copy from the accountant's side, in 老周's voice. English default, 中文 on the switch.

const pains = [
  { img: '/laozhou/pain-1.webp',
    zh: { h: '晚上 11 点，还在一张张 key invoice？', p: '眼睛花了，还怕打错一个数字。' },
    en: { h: '11pm, still keying invoices one by one?', p: 'Tired eyes, and still worried about one wrong digit.' } },
  { img: '/laozhou/pain-2.webp',
    zh: { h: 'AI 和会计软件中间，靠你 copy paste？', p: 'ChatGPT 看得懂单据，可是不会帮你 key 进去。' },
    en: { h: 'Copy and paste between AI and your software?', p: 'ChatGPT can read the document, but it will not key it in for you.' } },
  { img: '/laozhou/pain-3.webp',
    zh: { h: '旺季到了，请不到人？', p: '留下来的人，每个都在做两个人的工作。' },
    en: { h: 'Peak season, and nobody to hire?', p: 'Everyone left is doing two jobs.' } },
]

const steps = [
  { zh: { h: '单据放进 Google Drive', p: 'invoice、bill、收据、银行月结单，PDF 或手机拍照都可以。' },
    en: { h: 'Put the documents in Google Drive', p: 'Invoices, bills, receipts and bank statements, as PDF or phone photos.' } },
  { zh: { h: 'Claude 帮你 key', p: 'Claude 一张张读，在你的会计软件准备好分录。' },
    en: { h: 'Claude keys them in', p: 'Claude reads each one and prepares the entries in your accounting software.' } },
  { zh: { h: '你检查，按 Approve', p: '每一笔旁边就是原本的单据。你按 Approve 才会进账。' },
    en: { h: 'You check and press Approve', p: 'Every entry sits next to its document. Nothing goes in until you approve.' } },
]

const builds = [
  { zh: { h: '单据 key 进会计软件', p: 'invoice、bill、收据、员工 claim。' },
    en: { h: 'Documents into your accounting software', p: 'Invoices, bills, receipts and staff claims.' } },
  { zh: { h: '银行月结单变成 cash book', p: '再配对还没收、还没付的单。' },
    en: { h: 'Bank statements into the cash book', p: 'Matched to open invoices and bills.' } },
  { zh: { h: '管理报表', p: '损益、银行余额、谁还欠你钱，几分钟做好。' },
    en: { h: 'Management reports', p: 'P&L, cash at bank and who owes you, in minutes.' } },
  { zh: { h: '直接问你的账', p: '“哪个客户还没付钱？”Claude 直接回答你。' },
    en: { h: 'Ask your books', p: '“Which customers have not paid?” Claude answers.' } },
]

const faqs = [
  { zh: { q: '同事需要学新软件吗？', a: '不用。我们把 Claude 连接到你现在用的会计软件，同事只要检查、按 Approve。' },
    en: { q: 'Does my team need to learn new software?', a: 'No. We connect Claude to the accounting software you already use. Your team checks and presses Approve.' } },
  { zh: { q: '支持哪些会计软件？', a: 'AutoCount、SQL Account、Bukku 和 Xero。' },
    en: { q: 'Which accounting software do you work with?', a: 'AutoCount, SQL Account, Bukku and Xero.' } },
  { zh: { q: 'AI 会不会自己把账做进去？', a: '不会。每一笔都要有人检查、按 Approve，才会进账。' },
    en: { q: 'Will AI post entries on its own?', a: 'No. Every entry needs a person to check it and press Approve first.' } },
  { zh: { q: '要怎样开始？', a: 'WhatsApp 老周。我们用你月底最花时间的一件工作，示范给你看。' },
    en: { q: 'How do we start?', a: 'WhatsApp Lao Zhou. We show you a demo on the month end job that takes you longest.' } },
]

export default async function Home() {
  const posts = await getPosts()
  return (
    <>
      {/* 1. What we do, in one look */}
      <section className="hero2">
        <div className="hero2-bg" role="img" aria-label="An accounts clerk buried in paper while 老周 holds a laptop with every entry ticked" />
        <div className="wrap hero2-in">
          <div className="hero2-text">
            <h1><L zh={<>让 AI 帮你把单据<br /><span className="hl">key 进会计软件</span></>}
                   en={<>AI that keys your documents into your <span className="hl">accounting software</span></>} /></h1>
            <p className="sub"><L zh="Claude 帮你 key，你检查、按 Approve。" en="Claude does the keying. You check and press Approve." /></p>
            <div className="hero-cta">
              <WaLink className="btn wa"><L zh="WhatsApp 老周，看 demo" en="WhatsApp Lao Zhou for a demo" /></WaLink>
            </div>
            <p className="fine-note"><L zh="适合会计行、会计师和公司会计部 · AutoCount、SQL Account、Bukku、Xero"
                                         en="For accounting firms, accountants and company accounts teams · AutoCount, SQL Account, Bukku, Xero" /></p>
          </div>
        </div>
      </section>

      {/* 2. Their pain */}
      <section className="pain">
        <div className="wrap">
          <h2 className="rv"><L zh="月底，不应该等于加班到半夜。" en="Month end should not mean late nights." /></h2>
          <div className="panels">
            {pains.map(x => (
              <div className="panel rv" key={x.img}>
                <img src={x.img} alt="" loading="lazy" />
                <div className="t"><h3><L zh={x.zh.h} en={x.en.h} /></h3><p><L zh={x.zh.p} en={x.en.p} /></p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How it works (a real sequence, so the numbers stay) */}
      <section id="how">
        <div className="wrap">
          <h2 className="rv"><L zh="3 个步骤" en="How it works" /></h2>
          <div className="steps2 rv">
            {steps.map((s, i) => (
              <div key={s.en.h}>
                <div className="num">{i + 1}</div>
                <h3><L zh={s.zh.h} en={s.en.h} /></h3>
                <p><L zh={s.zh.p} en={s.en.p} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 老周 */}
      <section className="say">
        <div className="wrap say-grid">
          <img src="/laozhou/profile.png" alt="老周" className="rv" />
          <div className="rv">
            <blockquote><L zh="“很多会计只拿 AI 来聊天。真正帮你省时间的，是让它连接你的账，帮你 key。”"
              en="“Most accountants only use AI to chat. The real time saving comes when it is connected to your books and does the keying for you.”" /></blockquote>
            <div className="by"><L zh="老周" en="Lao Zhou" /> · <a href={LAOZHOU_FB} target="_blank" rel="noopener noreferrer">老周讲AI</a></div>
          </div>
        </div>
      </section>

      {/* 5. What we build */}
      <section>
        <div className="wrap">
          <h2 className="rv"><L zh="我们帮你做的" en="What we build" /></h2>
          <div className="list2 rv">
            {builds.map(b => (
              <div key={b.en.h}><h3><L zh={b.zh.h} en={b.en.h} /></h3><p><L zh={b.zh.p} en={b.en.p} /></p></div>
            ))}
          </div>
          <p className="also rv"><Link href="/services"><L zh="看全部 →" en="See everything →" /></Link></p>
        </div>
      </section>

      {/* 6. Blog */}
      {posts.length > 0 && (
        <section className="pain">
          <div className="wrap">
            <div className="more">
              <h2 className="rv"><L zh="老周讲AI" en="From Lao Zhou" /></h2>
              <Link href="/blog" style={{ fontWeight: 800 }}><L zh="全部文章 →" en="All posts →" /></Link>
            </div>
            <div className="posts">
              {posts.slice(0, 3).map(p => <div className="rv" key={p.id} style={{ display: 'flex' }}><PostCard p={p} /></div>)}
            </div>
          </div>
        </section>
      )}

      {/* 7. Questions */}
      <section>
        <div className="wrap">
          <h2 className="rv" style={{ textAlign: 'center' }}><L zh="常见问题" en="Questions" /></h2>
          <div className="faq">
            {faqs.map(f => (
              <details key={f.en.q}><summary><L zh={f.zh.q} en={f.en.q} /></summary><p><L zh={f.zh.a} en={f.en.a} /></p></details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. One action */}
      <section className="final" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="box rv">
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
