// Shared blocks of website v3 Option A (Jeffrey chose it 6 Dec 2026): service cards, how we work, pricing, final call.
// Prices follow kirakira/sales-kit/packages.md in the claude-workspace repo (that file wins). No care plan (dropped 6 Dec 2026).
// Only offer what is built: no e-Invoice checking, payroll or tax filing.
import Link from 'next/link'
import { L, WaLink, WA_SHOW } from './Lang'

type T = { zh: string; en: string }

export const services: { id: string; img: string; alt: string; main: boolean; h: T; p: T; pts: T[] }[] = [
  { id: 'bookkeeping', img: 'keying.jpg', alt: 'Laptop and calculator on a desk', main: true,
    h: { en: 'AI bookkeeping into your accounting software', zh: 'AI 帮你把单据 key 进会计软件' },
    p: { en: 'Claude keys bills, invoices, receipts and bank statements into AutoCount, SQL Account, Bukku or Xero. Your staff approve every entry.',
         zh: 'Claude 把 bill、invoice、收据和银行月结单 key 进 AutoCount、SQL Account、Bukku 或 Xero。每一笔都由你的同事按 Approve。' },
    pts: [
      { en: 'Documents from Google Drive, phone photos too', zh: '单据放在 Google Drive，手机拍的也可以' },
      { en: 'Review page: doubtful items are marked', zh: '检查页面：有疑问的会标出来' },
      { en: 'Totals and bank balance checked after posting', zh: '进账后核对总数和银行余额' },
    ] },
  { id: 'reports', img: 'reports.jpg', alt: 'Two people reviewing work at a laptop', main: true,
    h: { en: 'Management reports and answers from your books', zh: '管理报表，直接问你的账' },
    p: { en: 'A monthly report straight from your accounting software, and plain answers to questions like "who still owes us?"',
         zh: '每个月直接从会计软件做好管理报表；问“谁还欠我们钱？”，马上用简单的话回答你。' },
    pts: [
      { en: 'Profit and loss, cash at bank, who owes you, unpaid bills', zh: '损益、银行余额、谁欠你钱、还没付的 bill' },
      { en: 'As a page and a PDF', zh: '网页和 PDF 都有' },
      { en: 'Asking is read only: it never changes your books', zh: '问问题只读取，不会改你的账' },
    ] },
  { id: 'claude', img: 'team-setup.jpg', alt: 'Two people shaking hands at a meeting table', main: true,
    h: { en: 'Claude AI setup for your team', zh: '为你的团队设置 Claude AI' },
    p: { en: 'One shared Claude workspace, connected to your files and software, with ready-made skills and step-by-step guides your staff and admin can refer to.',
         zh: '一个团队共用的 Claude 工作区，连接你的文件和软件，附现成的 skills 和一步一步的使用指南，同事和 admin 随时可以参考。' },
    pts: [
      { en: 'Connected to Google Drive and your accounting software', zh: '连接 Google Drive 和你的会计软件' },
      { en: 'Skills made for your daily work', zh: '按你日常工作做好的 skills' },
      { en: 'Your admin follows the step-by-step guide to add and remove staff', zh: '你的 admin 照着一步一步的指南自己加减同事' },
    ] },
  { id: 'sheets', img: 'sheets.jpg', alt: 'Top view of a person working on a laptop', main: false,
    h: { en: 'Google Sheets and Apps Script tools', zh: 'Google Sheets 和 Apps Script 工具' },
    p: { en: 'Trackers, checklists and small automations inside Google Sheets, for work that does not need new software.',
         zh: '在 Google Sheets 里做追踪表、清单和小型自动化，不用买新软件。' },
    pts: [
      { en: 'Deadline and job trackers', zh: '截止日期和工作追踪表' },
      { en: 'Reminders and simple reports', zh: '提醒和简单报表' },
    ] },
  { id: 'website', img: 'website.jpg', alt: 'Web designer working on a laptop', main: false,
    h: { en: 'Website design for businesses', zh: '企业网站设计' },
    p: { en: 'For businesses in any industry: a fast, mobile-friendly site in English and Chinese, with WhatsApp, blog, newsletter sign-up and visitor tracking.',
         zh: '各行各业的企业都可以：快速、手机也好看的中英文网站，有 WhatsApp、文章、电子报订阅和访客统计。' },
    pts: [
      { en: 'English and Chinese', zh: '中英文' },
      { en: 'Blog that updates from your Facebook posts', zh: '文章自动从你的 Facebook 帖子更新' },
    ] },
  { id: 'social', img: 'social.jpg', alt: 'Woman using social media on her phone', main: false,
    h: { en: 'Social media management', zh: '社交媒体管理' },
    p: { en: 'For businesses in any industry: posts written for your business, fact-checked, designed in your brand and posted for you on Facebook, LinkedIn and your blog.',
         zh: '各行各业的企业都可以：为你的生意写帖子，先查证内容，再用你的品牌设计，帮你发到 Facebook、LinkedIn 和网站文章。' },
    pts: [
      { en: 'Facts checked before anything is posted', zh: '发布前先查证内容' },
      { en: 'Posts designed in your brand', zh: '用你公司的品牌设计' },
    ] },
]

export function ServiceCards({ withPoints = false, link = true }: { withPoints?: boolean; link?: boolean }) {
  return (
    <div className="cards">
      {services.map((s, i) => {
        const inner = (
          <>
            <img src={`/images/${s.img}`} alt={s.alt} loading="lazy" />
            <div>
              <span className="n">0{i + 1} · {s.main ? <L zh="AI 自动化" en="AI automation" /> : <L zh="数码支援" en="Digital support" />}</span>
              <h3><L zh={s.h.zh} en={s.h.en} /></h3>
              <p><L zh={s.p.zh} en={s.p.en} /></p>
              {withPoints && <ul className="pts">{s.pts.map(p => <li key={p.en}><L zh={p.zh} en={p.en} /></li>)}</ul>}
              {link && <span className="more"><L zh="了解更多" en="Read more" /></span>}
            </div>
          </>
        )
        return link
          ? <Link key={s.id} href={`/services#${s.id}`} className={'card' + (s.main ? ' main' : '')}>{inner}</Link>
          : <div key={s.id} id={s.id} className={'card' + (s.main ? ' main' : '')}>{inner}</div>
      })}
    </div>
  )
}

export function Pillars() {
  const items = [
    { c: '01 / approve', h: { en: 'You approve every entry', zh: '每一笔都由你批准' }, p: { en: 'AI prepares, people decide. Nothing goes into your books until your staff press Approve.', zh: 'AI 准备，人来决定。同事没按 Approve，什么都不会进账。' } },
    { c: '02 / your software', h: { en: 'Your own software', zh: '用你自己的软件' }, p: { en: 'We connect to AutoCount, SQL Account, Bukku or Xero. No new accounting system to buy or learn.', zh: '我们连接 AutoCount、SQL Account、Bukku 或 Xero，不用买新的会计系统，也不用重新学。' } },
    { c: '03 / your admin', h: { en: 'Your admin stays in charge', zh: '你的 admin 自己管理' }, p: { en: 'Staff changes, new suppliers and settings are handled by your own admin, without waiting for us.', zh: '同事进出、新供应商和设定，都由你自己的 admin 处理，不用等我们。' } },
    { c: '04 / fixed price', h: { en: 'Fixed price, agreed upfront', zh: '固定价格，事先讲好' }, p: { en: 'You know the full fee before we start. No surprise charges.', zh: '开始之前你就知道全部费用，不会有意外收费。' } },
  ]
  return (
    <div className="pillars">
      {items.map(x => <div className="pillar" key={x.c}><code>{x.c}</code><b><L zh={x.h.zh} en={x.h.en} /></b><p><L zh={x.p.zh} en={x.p.en} /></p></div>)}
    </div>
  )
}

export function Pricing() {
  return (
    <>
      <div className="steps3">
        <div className="step3"><span className="n">STEP 1</span><h3><L zh="先看看" en="See it first" /></h3><div className="price"><L zh="免费" en="Free" /></div>
          <p><L zh="介绍视频、简介手册和一份示范成果，让你清楚看到检查页面和 Approve 怎样运作。" en="Intro video, brochure and a sample result, so you see exactly how the review page and Approve work." /></p></div>
        <div className="step3"><span className="n">STEP 2</span><h3><L zh="入门设置" en="Starter setup" /></h3><div className="price">RM 1,500 <small><L zh="一次过" en="one time" /></small></div>
          <p><L zh="1 位用户、1 间公司、1 个会计软件、1 项工作（例如供应商 bill）。检查页面、Approve、截图指南。开始时付 50%，上线时付 50%。"
                en="1 user, 1 company, 1 accounting software, 1 job (for example supplier bills). Review page, Approve, screenshot guide. 50% at start, 50% at go live." /></p></div>
        <div className="step3 hi"><span className="n">STEP 3</span><h3><L zh="完整设置" en="Full setup" /></h3><div className="price"><L zh="RM 4,800 起" en="from RM 4,800" /> <small><L zh="一次过" en="one time" /></small></div>
          <p><L zh="1 间公司，最多 3 项工作（bill、销售 invoice、银行月结单），每月管理报表，直接问你的账。分 3 期：40%、40%、20%。每多 1 间公司 RM 900。"
                en="1 company, up to 3 jobs (bills, sales invoices, bank statement), monthly management report and answers from your books. Paid 40%, 40%, 20%. Each extra company RM 900." /></p></div>
        <div className="step3"><span className="n"><L zh="上线之后" en="AFTER GO LIVE" /></span><h3><L zh="支援" en="Support" /></h3><div className="price"><L zh="1 个月免费" en="1 month free" /></div>
          <p><L zh="每个设置都包括上线后 1 个月免费 email 支援。之后每次修改、调整或询问按次收费，开始前先报价。没有月费。"
                en="Every setup includes 1 month of free email support after go live. After that, each fix, change or enquiry is charged per job, with a quote first. No monthly fee." /></p></div>
      </div>
      <p className="costs"><L zh="运作费用由你直接付：每位使用者的 Claude 配套、你自己的会计软件订阅和 Google Drive。如果在 3 个月内升级到完整设置，入门设置的费用全数抵扣。支援只通过 email。"
        en="You pay the running costs directly: a Claude plan for each person who uses it, your own accounting software subscription and Google Drive. The Starter fee is fully credited if you move to Full setup within 3 months. Support is by email only." /></p>
    </>
  )
}

export function FinalCta() {
  return (
    <section className="final3" id="contact">
      <div className="bg" />
      <div className="wrap">
        <div className="eyebrow" style={{ color: '#9aa3ad' }}><L zh="联络我们" en="Talk to us" /></div>
        <h2><L zh="看看在你的账里会怎样运作。" en="See how it would work in your books." /></h2>
        <p><L zh="告诉我们你用的会计软件，和最花时间的那一项工作。我们会回复你介绍视频、示范成果和一个计划。"
              en="Tell us your accounting software and the job that takes the most time. We reply with the video, a sample result and a plan." /></p>
        <div className="ctas">
          <WaLink className="btn3 y">WhatsApp <L zh="我们" en="us" />: {WA_SHOW}</WaLink>
          <a className="btn3 line" href="mailto:jeffrey@kirakira.com.my">jeffrey@kirakira.com.my</a>
        </div>
      </div>
    </section>
  )
}
