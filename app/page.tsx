import Link from 'next/link'
import PostCard from './components/PostCard'
import Follow, { LAOZHOU_FB } from './components/Follow'
import { getPosts } from './blog/posts'

export const revalidate = 300

const WA = 'https://wa.me/60173384916?text=' + encodeURIComponent('Hi, I saw the Kirakira website. I would like to know how AI can help our accounts work.')

const who = [
  { e: '🏢', h: 'Accounting firms', p: 'Keep up with every client’s books at month end, without hiring more staff.' },
  { e: '🧮', h: 'Accountants', p: 'Freelance or in practice: spend your time checking and advising, not typing.' },
  { e: '🏭', h: 'Company accounts teams', p: 'The accounts department of a normal company: bills, claims, bank and reports done faster.' },
]

const pains = [
  { img: '/laozhou/pain-1.webp', n: 'Month end', h: 'Still keying invoices one by one?', p: 'Piles of bills, receipts and bank statements, typed in line by line while the deadline gets closer.' },
  { img: '/laozhou/pain-2.webp', n: 'Two systems', h: 'Stuck between AI and your accounting software?', p: 'Your staff copy from one screen and paste into the other. AI can do the keying, if it is connected.' },
  { img: '/laozhou/pain-3.webp', n: 'No time', h: 'Short of staff in peak season?', p: 'Good accounts staff are hard to find. Let them check and decide, not type.' },
]

const steps = [
  { h: 'Drop in the documents', p: 'Invoices, bills, receipts and bank statements go into a Google Drive folder, as PDF or phone photo.', icon: 'doc' },
  { h: 'Claude keys them in', p: 'Claude reads each document and prepares the entries for AutoCount, SQL Account, Bukku or Xero.', icon: 'spark' },
  { h: 'Your staff press Approve', p: 'A simple review page shows every entry next to its document. Your staff check, fix if needed, then Approve.', icon: 'tick' },
]

function Icon({ k }: { k: string }) {
  const s = { width: 54, height: 54, fill: 'none', stroke: '#161616', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  if (k === 'doc') return <svg viewBox="0 0 54 54" {...s}><path d="M14 6h18l10 10v32H14z" fill="#fff" /><path d="M32 6v10h10M20 26h16M20 33h16M20 40h10" /></svg>
  if (k === 'spark') return <svg viewBox="0 0 54 54" {...s}><path d="M27 5v44M5 27h44M11 11l32 32M43 11L11 43" stroke="#d97757" strokeWidth={4} /></svg>
  return <svg viewBox="0 0 54 54" {...s}><circle cx="27" cy="27" r="21" fill="#ffd23f" /><path d="M17 28l7 7 13-15" strokeWidth={4} /></svg>
}

const builds = [
  { h: 'Documents into your accounting software', p: 'Sales invoices, supplier bills, receipts and claims keyed in by Claude, checked by your staff.', e: '🧾' },
  { h: 'Bank statements into the cash book', p: 'Each month’s statement turned into cash book entries and matched against open invoices.', e: '🏦' },
  { h: 'Management reports in minutes', p: 'Monthly P&L, cash at bank, who owes you and unpaid bills, straight from your books.', e: '📊' },
  { h: 'Ask your books a question', p: '“Which customers have not paid?” Claude answers from the live data in plain words.', e: '💬' },
]

const faqs = [
  { q: 'Do my staff need to learn a new app?', a: 'No. We connect Claude to the accounting software you already use. Your staff see a simple review page and press Approve.' },
  { q: 'Which accounting software do you work with?', a: 'AutoCount, SQL Account, Bukku and Xero today. Google Sheets is also used where it helps, as an extra tool.' },
  { q: 'Does AI post entries without anyone checking?', a: 'No. Nothing goes into your books until a person has checked it and pressed Approve.' },
  { q: 'How do we start?', a: 'WhatsApp us. We look at one piece of your month end work, show you a demo on it, then build it for your firm or company.' },
]

export default async function Home() {
  const posts = await getPosts()
  return (
    <>
      {/* HERO: what we do and who it is for, in five seconds */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-grid">
            <div className="rv">
              <div className="q">Still keying invoices one by one?</div>
              <h1>Let <span className="claude">Claude</span> key them in. <span className="hl">You just approve.</span></h1>
              <p className="lede">Kirakira builds AI automation for accounting firms, accountants and company accounts departments. Claude connects to your accounting software, keys in your documents, makes your reports and answers your questions. Your staff stay in control.</p>
              <div className="hero-cta">
                <a className="btn wa" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp us for a demo</a>
                <a className="btn ghost" href="#how">See how it works</a>
              </div>
              <div className="hero-note">Free first chat · We show it on your own kind of documents</div>
            </div>
            <div className="hero-art rv">
              <div className="frame"><img src="/laozhou/hero.webp" alt="An accounts clerk buried in paper while 老周 holds a laptop with every entry ticked" /></div>
              <div className="bubble b1">Month end, done before lunch.</div>
              <div className="bubble b2">Approve ✓</div>
            </div>
          </div>
          <div className="works rv">
            <small>Works with</small>
            <span className="chip" style={{ color: '#e53935' }}>AutoCount</span>
            <span className="chip" style={{ color: '#7b2b8f' }}>SQL Account</span>
            <span className="chip" style={{ color: '#0e7c86' }}>Bukku</span>
            <span className="chip" style={{ color: '#13b5ea' }}>Xero</span>
            <span className="chip" style={{ color: '#d97757' }}>Claude AI</span>
          </div>
          <div className="who rv">
            {who.map(w => (
              <div key={w.h}><span>{w.e}</span><div><b>{w.h}</b><p>{w.p}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      {/* PAIN: comic panels */}
      <section className="pain">
        <div className="wrap">
          <div className="kicker"><span>The problem</span><span>Sound familiar?</span></div>
          <h2 className="rv">Month end should not mean <span className="hl">late nights</span>.</h2>
          <div className="panels">
            {pains.map(x => (
              <div className="panel rv" key={x.h}>
                <img src={x.img} alt="" loading="lazy" />
                <div className="t"><div className="n">{x.n}</div><h3>{x.h}</h3><p>{x.p}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how">
        <div className="wrap">
          <div className="kicker"><span>How it works</span><span>3 steps</span></div>
          <h2 className="rv">AI does the typing. <span className="hl">People do the checking.</span></h2>
          <div className="steps rv">
            {steps.map((s, i) => (
              <div className="step" key={s.h}>
                <div className="big">{i + 1}</div>
                <Icon k={s.icon} />
                <h3>{s.h}</h3>
                <p>{s.p}</p>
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
            <blockquote>“Most accountants only use AI to chat. The real saving comes when it is <em>connected to your books</em> and does the keying for you.”</blockquote>
            <div className="by">老周, <a href={LAOZHOU_FB} target="_blank" rel="noopener noreferrer" style={{ color: '#ffd23f', fontWeight: 800 }}>老周讲AI on Facebook →</a></div>
            <div className="points"><span>Built for your team</span><span>Staff approve every entry</span><span>Works with your current software</span></div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section>
        <div className="wrap">
          <div className="kicker"><span>What we build</span><span>Custom for each team</span></div>
          <h2 className="rv">Claude at the centre of your <span className="hl">office</span>.</h2>
          <div className="build">
            {builds.map(b => (
              <div className="bcard rv" key={b.h}>
                <div className="ic" style={{ fontSize: 26 }}>{b.e}</div>
                <div><h3>{b.h}</h3><p>{b.p}</p></div>
              </div>
            ))}
          </div>
          <p className="also rv">Also: Google Sheets automations, social media and websites for accountants. <Link href="/services">See everything we build →</Link></p>
        </div>
      </section>

      {/* BLOG */}
      {posts.length > 0 && (
        <section className="pain">
          <div className="wrap">
            <div className="kicker"><span>老周讲AI</span><span>From our Facebook page</span></div>
            <div className="more">
              <h2 className="rv">Latest from 老周</h2>
              <Link className="btn ghost small" href="/blog">All posts →</Link>
            </div>
            <div className="posts">
              {posts.slice(0, 3).map(p => <div className="rv" key={p.id} style={{ display: 'flex' }}><PostCard p={p} /></div>)}
            </div>
            <div className="rv" style={{ marginTop: 30, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <b>Follow 老周 for a new AI tip every week:</b>
              <Follow small />
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section>
        <div className="wrap">
          <div className="kicker"><span>Questions</span><span>Short answers</span></div>
          <h2 className="rv" style={{ textAlign: 'center' }}>Before you ask</h2>
          <div className="faq">
            {faqs.map(f => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="box rv">
            <img src="/laozhou/wave.webp" alt="老周 waving with a WhatsApp chat on his phone" />
            <h2>Want to see it on your own documents?</h2>
            <p>Send us a WhatsApp. We will show you a short demo on the kind of work your team does every month.</p>
            <a className="btn wa" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp +60 17-338 4916</a>
            <p style={{ margin: "18px auto 0", fontSize: 16 }}>or email <a href="mailto:jeffrey@kirakira.com.my" style={{ fontWeight: 800 }}>jeffrey@kirakira.com.my</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
