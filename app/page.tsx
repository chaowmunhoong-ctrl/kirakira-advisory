import Link from 'next/link'
import PostCard from './components/PostCard'
import { L, WaLink, WA_SHOW } from './components/Lang'
import ShowWork from './components/ShowWork'
import { ServiceCards, Pillars, Quote, FinalCta } from './components/Sections'
import { getPosts } from './blog/posts'

export const revalidate = 300

// Website v3 Option A (Jeffrey chose it 6 Dec 2026): real photos + "Show our work" tech section.
// Design source: claude-workspace/kirakira/website-v3-a-photo/. Photos are CC0, see public/images/CREDITS.txt.

const faqs = [
  { en: { q: 'Will the AI post wrong entries into my books?', a: 'No entry is posted until a person checks it on the review page and presses Approve. Doubtful items are marked for a closer look.' },
    zh: { q: 'AI 会不会把错的分录做进我的账？', a: '每一笔都要有人在检查页面看过、按 Approve，才会进账。有疑问的会标出来，让你仔细看。' } },
  { en: { q: 'Do I need to change my accounting software?', a: 'No. We work with AutoCount, SQL Account, Bukku and Xero, and your current Google Drive.' },
    zh: { q: '我需要换会计软件吗？', a: '不用。我们连接 AutoCount、SQL Account、Bukku 和 Xero，还有你现在用的 Google Drive。' } },
  { en: { q: 'Is Kirakira a software I must subscribe to?', a: 'No. Kirakira is a service. We build the automation in your own accounts, and you own it.' },
    zh: { q: 'Kirakira 是要订阅的软件吗？', a: '不是。Kirakira 是一项服务。我们在你自己的帐户里打造自动化，做好了就是你的。' } },
  { en: { q: 'Who looks after it after setup?', a: 'Your own admin, using the step-by-step guides we set up in your workspace. Every setup includes 1 month of free email support after go live. After that, each fix, change or enquiry is charged per job, with a quote before we start.' },
    zh: { q: '设置好之后由谁管理？', a: '由你自己的 admin 管理，照着我们在工作区里准备好的一步一步指南操作。每个设置都包括上线后 1 个月免费 email 支援。之后每次修改、调整或询问按次收费，开始前先报价。' } },
  { en: { q: 'Can I see it before I pay?', a: 'Yes. Watch the intro video and the sample result. When you are ready, we can start with one job first.' },
    zh: { q: '付钱之前可以先看看吗？', a: '可以。先看介绍视频和示范成果。准备好了，我们可以先从一项工作开始。' } },
  { en: { q: 'Do you work outside the Klang Valley?', a: 'Yes. Everything is set up online, anywhere in Malaysia. Support is by email.' },
    zh: { q: '巴生谷以外的地方也可以吗？', a: '可以。全部在线设置，全马来西亚都可以。支援通过 email。' } },
]

export default async function Home() {
  const posts = await getPosts()
  return (
    <>
      {/* HERO: photo with a terminal line and a review card on top */}
      <div className="hero3a">
        <div className="wrap">
          <div>
            <div className="eyebrow"><L zh="会计团队的 AI 自动化 · 马来西亚" en="AI automation for accounting teams · Malaysia" /></div>
            <h1><L zh={<>AI 帮你把账 key 好。<em>由你的团队检查和批准。</em></>} en={<>Your books keyed in by AI. <em>Checked and approved</em> by your team.</>} /></h1>
            <p className="lede"><L zh="Kirakira 为你打造自动化，把 Claude AI 连接到你现在用的会计软件。Claude 读取你的 bill、invoice 和银行月结单，准备好分录，等你的同事按 Approve。"
              en="Kirakira builds automation that connects Claude AI to the accounting software you already use. Claude reads your bills, invoices and bank statements, prepares the entries, and waits for your staff to press Approve." /></p>
            <div className="ctas">
              <WaLink className="btn3 y">WhatsApp <L zh="我们" en="us" />: {WA_SHOW}</WaLink>
              <a className="btn3 line" href="#work"><L zh="看看怎样运作" en="See how it works" /></a>
            </div>
            <p className="note"><L zh="先看介绍视频和示范成果，不用注册。" en="See the intro video and a sample result first. No sign up needed." /></p>
          </div>
          <div className="stage">
            <img className="photo" src="/images/hero-laptop.jpg" alt="Person working on a laptop" />
            <div className="term" aria-hidden="true">
              <div><span className="k">$</span> claude read ./drive/nov-bills</div>
              <div>reading 24 documents ...</div>
              <div><span className="ok">✓</span> 22 ready · 2 to check</div>
              <div><span className="ok">✓</span> waiting for Approve</div>
            </div>
            <div className="win review">
              <div className="tb"><i /><i /><i /><span>review page · Nov bills</span></div>
              <div className="bd">
                <div className="t"><L zh="24 张 bill 准备好了" en="24 bills ready" /> <span className="pill">22 OK</span></div>
                <div className="r"><span><L zh="办公室租金，11月" en="Office rental, Nov" /></span><span className="pill">OK</span><b>RM 3,200.00</b></div>
                <div className="r"><span><L zh="TNB 电费" en="TNB electricity" /></span><span className="pill">OK</span><b>RM 412.35</b></div>
                <div className="r"><span><L zh="新供应商" en="New supplier" /></span><span className="pill w">CHECK</span><b>RM 76.40</b></div>
                <div className="go"><span className="a"><L zh="批准并进账" en="Approve and post" /></span><span className="s"><L zh="跳过" en="Skip" /></span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="works">
          <div className="wrap"><span><L zh="// 连接" en="// connects to" /></span><b>AutoCount</b><b>SQL Account</b><b>Bukku</b><b>Xero</b><b>Google Drive</b><b>Google Sheets</b><b>Claude</b></div>
        </div>
      </div>

      {/* PAIN */}
      <section className="pain3">
        <div className="wrap">
          <img src="/images/month-end.jpg" alt="Accountant under pressure at her desk" loading="lazy" />
          <div>
            <div className="eyebrow"><L zh="月底的问题" en="The month end problem" /></div>
            <h2><L zh="好的会计师，花太多时间在 key 资料。" en="Good accountants spend too many hours keying data." /></h2>
            <ul>
              <li><L zh={<><b>每个月一大叠单据。</b>供应商 bill、销售 invoice、收据和手机照片，全部手动 key。</>} en={<><b>Piles of documents every month.</b> Supplier bills, sales invoices, receipts and phone photos, all keyed in by hand.</>} /></li>
              <li><L zh={<><b>银行月结单一行一行对。</b>每一笔付款都要配对到对的 invoice 或 bill。</>} en={<><b>Bank statements line by line.</b> Every payment matched to the right invoice or bill.</>} /></li>
              <li><L zh={<><b>报表来得慢。</b>老板问“生意怎样？”，答案要等好几天。</>} en={<><b>Reports come late.</b> The boss asks &quot;how are we doing?&quot; and the answer takes days.</>} /></li>
              <li><L zh={<><b>新工具让人担心。</b>没有人想要自己乱进账的软件。</>} en={<><b>New tools feel risky.</b> Nobody wants software that posts wrong entries on its own.</>} /></li>
            </ul>
            <p className="after"><L zh="会计师继续掌控，我们帮你省掉打字。" en="We keep the accountant in control and take away the typing." /></p>
          </div>
        </div>
      </section>

      <ShowWork />

      {/* SERVICES */}
      <section className="soft" id="services">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow"><L zh="服务" en="Services" /></div>
            <h2><L zh="我们为你打造的" en="What we build for you" /></h2>
            <p><L zh="我们的主要工作是会计 AI 自动化，服务会计行，也服务一般公司的会计部。另外，我们也为各行各业的企业做网站和社交媒体，还有 Google Sheets 工具。"
                  en="Our main work is AI automation for accounting, for accounting firms and the accounts departments of other companies. We also build websites and social media for businesses in any industry, and Google Sheets tools." /></p>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* HOW WE WORK */}
      <section id="how">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow"><L zh="我们的做法" en="How we work" /></div>
            <h2><L zh="为想要掌控的会计师而做。" en="Built for accountants who want control." /></h2>
          </div>
          <Pillars />
        </div>
      </section>

      {/* QUOTE (no prices on the site, Jeffrey 7 Dec 2026); id stays "pricing" so old links still land here */}
      <section className="soft" id="pricing">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow"><L zh="报价" en="Get a quote" /></div>
            <h2><L zh="联系我们报价。" en="Contact us for a quote." /></h2>
            <p><L zh="每家公司的需要不一样，我们简单谈过后再报价。开始之前你就知道全部费用。"
                  en="Every company is different, so we quote after a short chat. You know the full fee before we start." /></p>
          </div>
          <Quote />
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="wrap">
          <div className="head"><div className="eyebrow"><L zh="问题" en="Questions" /></div><h2><L zh="常见问题" en="Common questions" /></h2></div>
          <div className="faq3">
            {faqs.map(f => <div key={f.en.q}><b><L zh={f.zh.q} en={f.en.q} /></b><p><L zh={f.zh.a} en={f.en.a} /></p></div>)}
          </div>
        </div>
      </section>

      {/* BLOG (synced from Facebook) */}
      {posts.length > 0 && (
        <section className="soft">
          <div className="wrap">
            <div className="more">
              <div><div className="eyebrow"><L zh="文章" en="Blog" /></div><h2><L zh="最新分享" en="Latest posts" /></h2></div>
              <Link href="/blog" className="textlink"><L zh="全部文章 →" en="All posts →" /></Link>
            </div>
            <div className="posts">
              {posts.slice(0, 3).map(p => <div key={p.id} style={{ display: 'flex' }}><PostCard p={p} /></div>)}
            </div>
          </div>
        </section>
      )}

      <FinalCta />
    </>
  )
}
