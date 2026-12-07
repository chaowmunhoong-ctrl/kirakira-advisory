import type { Metadata } from 'next'
import Link from 'next/link'
import { L } from '../components/Lang'
import { ServiceCards, Pillars, FinalCta } from '../components/Sections'

export const metadata: Metadata = {
  title: 'Services | Kirakira Advisory',
  description: 'Kirakira builds an AI automation environment for accounting firms and company accounts departments: documents keyed into AutoCount, SQL Account, Bukku or Xero with review and Approve, e-stamping bulk upload files that meet LHDN requirements, uploaded by your staff to the LHDN e-Stamping portal, management reports, answers from your books, Claude setup with step-by-step guides and Google Sheets tools, plus websites and social media for businesses in any industry.',
}

// Website v3 Option A (6 Dec 2026): photo cards with a few points each. Only what is built.
export default function Services() {
  return (
    <>
      <div className="pagehead3">
        <div className="wrap">
          <div className="eyebrow"><L zh="服务" en="Services" /></div>
          <h1><L zh="我们为你打造的" en="What we build for you" /></h1>
          <p className="lede"><L zh="Kirakira 是一项服务，不是要订阅的软件。我们围绕你的团队搭建一个自动化环境：Claude AI 连接你现在用的会计软件和文件，也帮你准备 e-Stamping 文件，每一笔还是由你的团队把关。"
            en="Kirakira is a service, not a software you subscribe to. We build an automation environment around your team: Claude AI connected to the accounting software and files you already use, and preparing your e-stamping files, and your team still approves every entry." /></p>
          <div className="ctas">
            <Link className="btn3 y" href="/#work"><L zh="看看我们的作品" en="See our work" /></Link>
            <Link className="btn3 line" href="/#pricing"><L zh="报价" en="Get a quote" /></Link>
          </div>
        </div>
      </div>

      <section className="soft">
        <div className="wrap">
          <ServiceCards withPoints link={false} />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="head">
            <div className="eyebrow"><L zh="我们的做法" en="How we work" /></div>
            <h2><L zh="一个环境，围绕你的团队打造。" en="One environment, built around your team." /></h2>
            <p><L zh="不是一堆分开的工具，而是一个整体：Claude、你的文件、会计软件、e-Stamping 和报表一起运作，还有 admin 可以照着做的指南。" en="Not a pile of separate tools: one setup where Claude, your files, your accounting software, e-stamping and reports work together, with guides your admin can follow." /></p>
          </div>
          <Pillars />
        </div>
      </section>

      <FinalCta />
    </>
  )
}
