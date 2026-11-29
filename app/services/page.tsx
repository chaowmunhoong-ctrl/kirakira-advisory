import type { Metadata } from 'next'
import { L, WaLink } from '../components/Lang'
import { IconDocs, IconBank, IconReport, IconAsk, IconSheet, IconPhone, IconWeb, Logos } from '../components/Icons'

export const metadata: Metadata = {
  title: 'What we build | Kirakira',
  description: 'Claude connected to AutoCount, SQL Account, Bukku or Xero: documents keyed in, bank statements into the cash book, management reports, and answers from your books.',
}

// Pictures first, one short line each (Jeffrey, 2026-11-29)
const main = [
  { Icon: IconDocs,
    zh: { h: '单据 key 进会计软件', p: 'invoice、bill、收据、claim，手机拍的也可以。你按 Approve 才进账。' },
    en: { h: 'Documents into your accounting software', p: 'Invoices, bills, receipts and claims, phone photos too. Nothing goes in until you approve.' } },
  { Icon: IconBank,
    zh: { h: '银行月结单变成 cash book', p: '上传月结单，自动整理，再配对还没收、还没付的单。' },
    en: { h: 'Bank statements into the cash book', p: 'Upload the statement. It is sorted and matched to open invoices and bills.' } },
  { Icon: IconReport,
    zh: { h: '管理报表', p: '损益、银行余额、谁欠你钱、还没付的 bill，一页看完，附 PDF。' },
    en: { h: 'Management reports', p: 'P&L, cash at bank, who owes you and unpaid bills on one page, with a PDF.' } },
  { Icon: IconAsk,
    zh: { h: '直接问你的账', p: '“十月交通费花了多少？”Claude 直接回答。只读，不会改你的账。' },
    en: { h: 'Ask your books', p: '“How much did we spend on transport in October?” Claude answers. Read only.' } },
]

const extra = [
  { Icon: IconSheet, zh: 'Google Sheets 工具', en: 'Google Sheets tools',
    zhP: '清单、追踪表和自动化，用表格就能搞定的工作。', enP: 'Checklists, trackers and automations for work a sheet can handle.' },
  { Icon: IconPhone, zh: '社交媒体', en: 'Social media',
    zhP: '帮你的会计行做帖子、轮播图和短视频。', enP: 'Posts, carousels and short videos for your firm.' },
  { Icon: IconWeb, zh: '网站设计', en: 'Website design',
    zhP: '手机也好看的网站，就像这个。', enP: 'A website that works well on phones, like this one.' },
]

export default function Services() {
  return (
    <>
      <div className="wrap page-head">
        <h1><L zh="让 Claude 连接你所有的软件" en="Claude, connected to all your tools" /></h1>
        <p className="lede"><L zh="会计软件、Gmail、Google Drive、Excel、WhatsApp……你每天在用的，Claude 都可以连接。每一笔还是由你把关。" en="Accounting software, Gmail, Google Drive, Excel, WhatsApp: Claude connects to the tools you use every day. You still approve every entry." /></p>
        <div style={{ marginTop: 26 }}><Logos height={40} all /></div>
      </div>

      <section style={{ paddingTop: 36 }}>
        <div className="wrap">
          {main.map(({ Icon, zh, en }) => (
            <div className="svc" key={en.h}>
              <Icon size={104} />
              <div>
                <h3><L zh={zh.h} en={en.h} /></h3>
                <p><L zh={zh.p} en={en.p} /></p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="pain">
        <div className="wrap">
          <h2><L zh="我们也帮你做" en="We also do" /></h2>
          <div className="extras">
            {extra.map(({ Icon, zh, en, zhP, enP }) => (
              <div key={en}><Icon size={64} /><div><b><L zh={zh} en={en} /></b><p><L zh={zhP} en={enP} /></p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="box">
            <img src="/laozhou/wave.webp" alt="老周 waving with a WhatsApp chat on his phone" />
            <h2><L zh="月底最花时间的是哪一件？告诉老周。" en="Tell Lao Zhou your slowest month end job." /></h2>
            <WaLink className="btn wa"><L zh="WhatsApp 老周：017-338 4916" en="WhatsApp Lao Zhou: 017-338 4916" /></WaLink>
            <p style={{ margin: '18px auto 0', fontSize: 16 }}><L zh="或 email" en="or email" /> <a href="mailto:jeffrey@kirakira.com.my" style={{ fontWeight: 800 }}>jeffrey@kirakira.com.my</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
