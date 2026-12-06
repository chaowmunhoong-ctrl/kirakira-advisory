import type { Metadata } from 'next'
import Link from 'next/link'
import { L } from '../components/Lang'
import { ServiceCards, Pillars, FinalCta } from '../components/Sections'

export const metadata: Metadata = {
  title: 'Services | Kirakira Advisory',
  description: 'Kirakira builds AI automation for accounting firms and company accounts departments: documents keyed into AutoCount, SQL Account, Bukku or Xero with review and Approve, management reports, answers from your books, Claude setup with step-by-step guides and Google Sheets tools, plus websites and social media for businesses in any industry.',
}

// Website v3 Option A (6 Dec 2026): photo cards with a few points each. Only what is built.
export default function Services() {
  return (
    <>
      <div className="pagehead3">
        <div className="wrap">
          <div className="eyebrow"><L zh="服务" en="Services" /></div>
          <h1><L zh="我们为你打造的" en="What we build for you" /></h1>
          <p className="lede"><L zh="Kirakira 是一项服务，不是要订阅的软件。我们把 Claude AI 连接到你现在用的会计软件和文件，每一笔还是由你的团队把关。"
            en="Kirakira is a service, not a software you subscribe to. We connect Claude AI to the accounting software and files you already use, and your team still approves every entry." /></p>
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
            <h2><L zh="为想要掌控的会计师而做。" en="Built for accountants who want control." /></h2>
          </div>
          <Pillars />
        </div>
      </section>

      <FinalCta />
    </>
  )
}
