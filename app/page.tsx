import Link from 'next/link'
import PostCard from './components/PostCard'
import Follow, { LAOZHOU_FB } from './components/Follow'
import { L, WaLink } from './components/Lang'
import { getPosts } from './blog/posts'

export const revalidate = 300

// Copy is written from the accountant's side, in 老周's voice (Jeffrey, 2026-11-29). 中文 first, EN second.

const who = [
  { e: '🏢', zh: { h: '会计行', p: '每个客户的账月底都要交，人手却永远不够。' },
    en: { h: 'Accounting firms', p: 'Every client wants their books by month end, and there are never enough hands.' } },
  { e: '🧮', zh: { h: '会计师', p: '自己接案也好，在事务所也好，你的时间应该花在检查和给意见，不是打字。' },
    en: { h: 'Accountants', p: 'On your own or in a practice, your time should go into checking and advising, not typing.' } },
  { e: '🏭', zh: { h: '公司会计部', p: 'bill、claim、银行对账、每月报表，一个人做几个人的工作。' },
    en: { h: 'Company accounts teams', p: 'Bills, claims, bank recs and monthly reports, with one person doing the work of three.' } },
]

const pains = [
  { img: '/laozhou/pain-1.webp',
    zh: { n: '月底', h: '晚上 11 点，还在一张张 key invoice？', p: '单据一大叠，key 一张、看一张，眼睛花了，还怕打错一个数字。' },
    en: { n: 'Month end', h: '11pm, still keying invoices one by one?', p: 'A pile of documents, one line at a time, eyes tired, and still worried about one wrong digit.' } },
  { img: '/laozhou/pain-2.webp',
    zh: { n: '两个系统', h: 'AI 和会计软件中间，靠你 copy paste？', p: 'ChatGPT 看得懂单据，可是不会帮你 key 进 AutoCount。来来回回 copy paste，最累的还是你。' },
    en: { n: 'Two systems', h: 'Copy and paste between AI and your accounting software?', p: 'ChatGPT can read the document, but it will not key it into AutoCount for you. You end up copying back and forth.' } },
  { img: '/laozhou/pain-3.webp',
    zh: { n: '人手', h: '旺季到了，请不到人？', p: '好的会计人员难请又难留。留下来的人，每个都在做两个人的工作。' },
    en: { n: 'Short staffed', h: 'Peak season, and nobody to hire?', p: 'Good accounts staff are hard to find and harder to keep. Everyone left is doing two jobs.' } },
]

const steps = [
  { icon: 'doc',
    zh: { h: '单据放进 Google Drive', p: 'invoice、bill、收据、银行月结单，PDF 或手机拍照都可以。' },
    en: { h: 'Drop the documents in Google Drive', p: 'Invoices, bills, receipts and bank statements, as PDF or phone photos.' } },
  { icon: 'spark',
    zh: { h: 'Claude 帮你 key', p: 'Claude 一张张读，在 AutoCount、SQL Account、Bukku 或 Xero 准备好分录。' },
    en: { h: 'Claude does the keying', p: 'Claude reads each one and prepares the entries in AutoCount, SQL Account, Bukku or Xero.' } },
  { icon: 'tick',
    zh: { h: '你检查，按 Approve', p: '每一笔分录旁边就是原本的单据。看一看、改一改，你按 Approve 才会进账。' },
    en: { h: 'You check and press Approve', p: 'Every entry sits next to its document. Check it, fix it if needed. Nothing goes in until you press Approve.' } },
]

function Icon({ k }: { k: string }) {
  const s = { width: 54, height: 54, fill: 'none', stroke: '#161616', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (k === 'doc') return <svg viewBox="0 0 54 54" {...s}><path d="M14 6h18l10 10v32H14z" fill="#fff" /><path d="M32 6v10h10M20 26h16M20 33h16M20 40h10" /></svg>
  if (k === 'spark') return <svg viewBox="0 0 54 54" {...s}><path d="M27 5v44M5 27h44M11 11l32 32M43 11L11 43" stroke="#d97757" strokeWidth={4} /></svg>
  return <svg viewBox="0 0 54 54" {...s}><circle cx="27" cy="27" r="21" fill="#ffd23f" /><path d="M17 28l7 7 13-15" strokeWidth={4} /></svg>
}

const builds = [
  { e: '🧾', zh: { h: '单据 key 进会计软件', p: '销售 invoice、供应商 bill、收据、员工 claim，Claude key，你检查。' },
    en: { h: 'Documents into your accounting software', p: 'Sales invoices, supplier bills, receipts and staff claims. Claude keys them, you check.' } },
  { e: '🏦', zh: { h: '银行月结单变成 cash book', p: '每个月的银行月结单，整理成 cash book，再配对还没收、还没付的单。' },
    en: { h: 'Bank statements into the cash book', p: 'Each month’s statement turned into cash book entries and matched to open invoices and bills.' } },
  { e: '📊', zh: { h: '管理报表，几分钟就好', p: '每月损益、银行余额、谁还欠你钱、还没付的 bill，直接从账里出来。' },
    en: { h: 'Management reports in minutes', p: 'Monthly P&L, cash at bank, who still owes you and unpaid bills, straight from the books.' } },
  { e: '💬', zh: { h: '直接问你的账', p: '“哪个客户还没付钱？”用平常的话问，Claude 从账里直接回答你。' },
    en: { h: 'Ask your books a question', p: '“Which customers have not paid?” Ask in plain words, Claude answers from the books.' } },
]

const faqs = [
  { zh: { q: '同事需要学新软件吗？', a: '不用。我们把 Claude 连接到你现在用的会计软件，同事只要看检查页面，按 Approve。' },
    en: { q: 'Does my team need to learn new software?', a: 'No. We connect Claude to the accounting software you already use. Your team looks at a review page and presses Approve.' } },
  { zh: { q: '支持哪些会计软件？', a: '目前是 AutoCount、SQL Account、Bukku 和 Xero。需要的时候，也会用 Google Sheets 帮忙。' },
    en: { q: 'Which accounting software do you work with?', a: 'AutoCount, SQL Account, Bukku and Xero today. Google Sheets helps too where it fits.' } },
  { zh: { q: 'AI 会不会自己把账做进去？', a: '不会。每一笔都要有人检查、按 Approve，才会进你的账。' },
    en: { q: 'Will AI post entries on its own?', a: 'No. Every entry needs a person to check it and press Approve before it goes into your books.' } },
  { zh: { q: '要怎样开始？', a: 'WhatsApp 老周。先挑一件你月底最花时间的工作，用它示范给你看，再为你定制。' },
    en: { q: 'How do we start?', a: 'WhatsApp Lao Zhou. We pick the month end job that takes you longest, show you a demo on it, then build it for you.' } },
]

export default async function Home() {
  const posts = await getPosts()
  return (
    <>
      {/* HERO: the accountant's own situation first */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="rv">
              <div className="q"><L zh="又到月底，单据还没 key 完？" en="Month end again, and the pile is still there?" /></div>
              <h1><L zh={<>单据交给 <span style={{ whiteSpace: 'nowrap' }}><span className="claude">Claude</span> key，</span><br /><span className="hl">你只要按 Approve。</span></>}
                     en={<>Let <span className="claude">Claude</span> key them in. <span className="hl">You just approve.</span></>} /></h1>
              <p className="lede"><L
                zh="老周知道月底那几天有多难熬：invoice、bill、银行月结单一张张 key，做到半夜还怕打错。现在 Claude 可以连接你的 AutoCount、SQL Account、Bukku 或 Xero，帮你把单据 key 进去。你检查、按 Approve 就好。"
                en="Lao Zhou knows how month end feels: invoices, bills and bank statements keyed in one by one, late into the night, still afraid of a typo. Claude can now connect to your AutoCount, SQL Account, Bukku or Xero and key the documents in for you. You check and press Approve." /></p>
              <div className="hero-cta">
                <WaLink className="btn wa"><L zh="WhatsApp 老周，看 demo" en="WhatsApp Lao Zhou for a demo" /></WaLink>
                <a className="btn ghost" href="#how"><L zh="看看怎么做" en="See how it works" /></a>
              </div>
              <div className="hero-note"><L zh="用你平时处理的单据，示范给你看" en="We show it on the kind of documents you handle every month" /></div>
            </div>
            <div className="hero-art rv">
              <div className="frame"><img src="/laozhou/hero.webp" alt="An accounts clerk buried in paper while 老周 holds a laptop with every entry ticked" /></div>
              <div className="bubble b1"><L zh="月底，午饭前搞定。" en="Month end, done before lunch." /></div>
              <div className="bubble b2">Approve ✓</div>
            </div>
          </div>
          <div className="works rv">
            <small><L zh="可以连接" en="Works with" /></small>
            <span className="chip" style={{ color: '#e53935' }}>AutoCount</span>
            <span className="chip" style={{ color: '#7b2b8f' }}>SQL Account</span>
            <span className="chip" style={{ color: '#0e7c86' }}>Bukku</span>
            <span className="chip" style={{ color: '#13b5ea' }}>Xero</span>
            <span className="chip" style={{ color: '#d97757' }}>Claude AI</span>
          </div>
          <div className="who rv">
            {who.map(w => (
              <div key={w.en.h}><span>{w.e}</span><div><b><L zh={w.zh.h} en={w.en.h} /></b><p><L zh={w.zh.p} en={w.en.p} /></p></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN: comic panels */}
      <section className="pain">
        <div className="wrap">
          <div className="kicker"><span><L zh="你的日常" en="The problem" /></span><span><L zh="是不是很熟悉？" en="Sound familiar?" /></span></div>
          <h2 className="rv"><L zh={<>月底，不应该等于<span className="hl">加班到半夜</span>。</>} en={<>Month end should not mean <span className="hl">late nights</span>.</>} /></h2>
          <div className="panels">
            {pains.map(x => (
              <div className="panel rv" key={x.img}>
                <img src={x.img} alt="" loading="lazy" />
                <div className="t"><div className="n"><L zh={x.zh.n} en={x.en.n} /></div><h3><L zh={x.zh.h} en={x.en.h} /></h3><p><L zh={x.zh.p} en={x.en.p} /></p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how">
        <div className="wrap">
          <div className="kicker"><span><L zh="怎么做" en="How it works" /></span><span><L zh="3 个步骤" en="3 steps" /></span></div>
          <h2 className="rv"><L zh={<>3 步，月底的单据<span className="hl">就 key 好了</span>。</>} en={<>3 steps, and month end <span className="hl">is keyed in</span>.</>} /></h2>
          <div className="steps rv">
            {steps.map((s, i) => (
              <div className="step" key={s.icon}>
                <div className="big">{i + 1}</div>
                <Icon k={s.icon} />
                <h3><L zh={s.zh.h} en={s.en.h} /></h3>
                <p><L zh={s.zh.p} en={s.en.p} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 老周 SAYS */}
      <section className="say">
        <div className="wrap say-grid">
          <img src="/laozhou/profile.png" alt="老周" className="rv" />
          <div className="rv">
            <blockquote><L zh={<>“很多会计只拿 AI 来聊天。真正帮你省时间的，是让它<em>连接你的账</em>，帮你 key。”</>}
              en={<>“Most accountants only use AI to chat. The real time saving comes when it is <em>connected to your books</em> and does the keying for you.”</>} /></blockquote>
            <div className="by"><L zh="老周" en="Lao Zhou" />, <a href={LAOZHOU_FB} target="_blank" rel="noopener noreferrer" style={{ color: '#ffd23f', fontWeight: 800 }}><L zh="Facebook 关注老周讲AI →" en="老周讲AI on Facebook →" /></a></div>
            <div className="points">
              <span><L zh="按你的工作定制" en="Built around your work" /></span>
              <span><L zh="每一笔都由你 Approve" en="You approve every entry" /></span>
              <span><L zh="用你现在的软件" en="Uses the software you already have" /></span>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section>
        <div className="wrap">
          <div className="kicker"><span><L zh="我们帮你做什么" en="What we build" /></span><span><L zh="按你的工作定制" en="Custom for each team" /></span></div>
          <h2 className="rv"><L zh={<>把最花时间的工作，<span className="hl">交给 Claude</span>。</>} en={<>Hand the slowest jobs <span className="hl">to Claude</span>.</>} /></h2>
          <div className="build">
            {builds.map(b => (
              <div className="bcard rv" key={b.e}>
                <div className="ic" style={{ fontSize: 26 }}>{b.e}</div>
                <div><h3><L zh={b.zh.h} en={b.en.h} /></h3><p><L zh={b.zh.p} en={b.en.p} /></p></div>
              </div>
            ))}
          </div>
          <p className="also rv"><L zh="另外也做：Google Sheets 自动化、社交媒体、网站设计。" en="Also: Google Sheets automations, social media and websites for accountants." /> <Link href="/services"><L zh="看全部 →" en="See everything →" /></Link></p>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="pain">
          <div className="wrap">
            <div className="kicker"><span>老周讲AI</span><span><L zh="来自我们的 Facebook" en="From our Facebook page" /></span></div>
            <div className="more">
              <h2 className="rv"><L zh="老周最新分享" en="Latest from Lao Zhou" /></h2>
              <Link className="btn ghost small" href="/blog"><L zh="全部文章 →" en="All posts →" /></Link>
            </div>
            <div className="posts">
              {posts.slice(0, 3).map(p => <div className="rv" key={p.id} style={{ display: 'flex' }}><PostCard p={p} /></div>)}
            </div>
            <div className="rv" style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <b><L zh="关注老周，每个星期学一个 AI 小技巧：" en="Follow Lao Zhou for a new AI tip every week (in Mandarin):" /></b>
              <Follow small />
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section>
        <div className="wrap">
          <div className="kicker"><span><L zh="常见问题" en="Questions" /></span><span><L zh="简单回答" en="Short answers" /></span></div>
          <h2 className="rv" style={{ textAlign: 'center' }}><L zh="你可能会问" en="Before you ask" /></h2>
          <div className="faq">
            {faqs.map(f => (
              <details key={f.en.q}><summary><L zh={f.zh.q} en={f.en.q} /></summary><p><L zh={f.zh.a} en={f.en.a} /></p></details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="box rv">
            <img src="/laozhou/wave.webp" alt="老周 waving with a WhatsApp chat on his phone" />
            <h2><L zh="想用你自己的单据试试看？" en="Want to see it on your own documents?" /></h2>
            <p><L zh="WhatsApp 老周，用你平时处理的单据，给你看一个简短的 demo。" en="WhatsApp Lao Zhou. We will show you a short demo on the kind of work your team does every month." /></p>
            <WaLink className="btn wa"><L zh="WhatsApp 老周：017-338 4916" en="WhatsApp Lao Zhou: 017-338 4916" /></WaLink>
            <p style={{ margin: '18px auto 0', fontSize: 16 }}><L zh="或 email" en="or email" /> <a href="mailto:jeffrey@kirakira.com.my" style={{ fontWeight: 800 }}>jeffrey@kirakira.com.my</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
