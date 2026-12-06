import Link from 'next/link'
import PostCard from './components/PostCard'
import { L, WaLink, WA_SHOW } from './components/Lang'
import ShowWork from './components/ShowWork'
import { ServiceCards, Pillars, Quote, FinalCta } from './components/Sections'
import { EnvMap, TeamChats } from './components/EnvMap'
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
            <div className="eyebrow"><L zh="会计团队的 AI 工作环境 · 马来西亚" en="An AI work environment for accounting teams · Malaysia" /></div>
            <h1><L zh={<>我们不是做一个工具，<em>是为你的整个团队搭建一个环境。</em></>} en={<>Not a tool. <em>A shared environment</em> for your whole accounts team.</>} /></h1>
            <p className="lede"><L zh="会计软件、文件、检查页面和报表全部连接到 Claude，成为团队共用的工作区，e-Stamping 的 XML 文件也在这里准备。同事在里面问工作进度、看反馈、留备注、向 IT 提要求，Claude 准备好的工作由你的团队检查、按 Approve。"
              en="Your accounting software, files, review pages and reports, all connected to Claude as one workspace your team shares, where e-stamping XML files are prepared too. Staff ask for job status, see feedback, leave notes and send requests to IT, all inside it. Claude prepares the work; your team checks it and presses Approve." /></p>
            <div className="ctas">
              <WaLink className="btn3 y">WhatsApp <L zh="我们" en="us" />: {WA_SHOW}</WaLink>
              <a className="btn3 line" href="#environment"><L zh="看看怎样连接" en="See how it connects" /></a>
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

      {/* THE ENVIRONMENT (Jeffrey 7 Dec 2026: "I'm building this environment. I'm not building a tool.") */}
      <section id="environment" className="env">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow"><L zh="一个环境，不是一个工具" en="One environment, not a tool" /></div>
            <h2><L zh="整个团队在同一个环境里工作。" en="Your whole team works in one environment." /></h2>
            <p><L zh="这是我们为一家会计行搭建、团队每天在用的环境。同事打字请 Claude 做工作，自己检查、按 Approve；主管看进度、审核、留备注；董事拿报表。全部在同一个地方，连接到他们的软件。"
                  en="This is the environment we built for an accounting firm, used by its team every day. Staff ask Claude to do the work, then check it and press Approve. Seniors see the status, review and leave remarks. Directors get their reports. All in one place, connected to their software." /></p>
          </div>
          <EnvMap />
          <div className="head chatshead">
            <div className="eyebrow"><L zh="团队在里面做什么" en="What your team does in it" /></div>
            <h3><L zh="会计团队最常请 Claude 做的 6 件事。" en="The six things accounts teams ask Claude for most." /></h3>
          </div>
          <TeamChats />
          <p className="envnote"><L zh="对话为示例，客户名称为虚构。每一笔进账仍然要有人检查、按 Approve。" en="Example chats with a made-up client name. Every entry is still checked by a person and approved before it is posted." /></p>
        </div>
      </section>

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
            <p><L zh="我们为会计行和一般公司的会计部搭建一个自动化环境：记账、e-Stamping、报表和团队的 Claude 设置都在里面一起运作。另外，我们也为各行各业的企业做网站和社交媒体，还有 Google Sheets 工具。"
                  en="We build one automation environment for accounting firms and the accounts departments of other companies: bookkeeping, e-stamping, reports and your team's Claude setup all work together in it. We also build websites and social media for businesses in any industry, and Google Sheets tools." /></p>
          </div>
          <ServiceCards />
        </div>
      </section>

      {/* HOW WE WORK */}
      <section id="how">
        <div className="wrap">
          <div className="head">
            <div className="eyebrow"><L zh="我们的做法" en="How we work" /></div>
            <h2><L zh="一个环境，围绕你的团队打造。" en="One environment, built around your team." /></h2>
            <p><L zh="不是一堆分开的工具，而是一个整体：Claude、你的文件、会计软件、e-Stamping 和报表一起运作，还有 admin 可以照着做的指南。" en="Not a pile of separate tools: one setup where Claude, your files, your accounting software, e-stamping and reports work together, with guides your admin can follow." /></p>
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
