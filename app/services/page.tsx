import type { Metadata } from 'next'
import { L, WaLink } from '../components/Lang'

export const metadata: Metadata = {
  title: '我们帮你做什么 · What we build | Kirakira',
  description: 'Claude 连接你的 AutoCount、SQL Account、Bukku 或 Xero：单据 key 进去、银行月结单变 cash book、管理报表、直接问你的账。AI automation for accountants in Malaysia.',
}

// Written from the accountant's side, in 老周's voice (Jeffrey, 2026-11-29)
const main = [
  { zh: { h: '单据 key 进会计软件', p: '还在一张张 key 销售 invoice、供应商 bill、收据和员工 claim？手机拍的 bill 也可以。Claude 读好、准备好分录，你对着原本的单据检查，按 Approve 才进账。' },
    en: { h: 'Documents into your accounting software', p: 'Still keying sales invoices, supplier bills, receipts and staff claims one by one? Phone photos of bills work too. Claude reads them and prepares the entries; you check each one against its document and press Approve.' },
    tools: 'AutoCount · SQL Account · Bukku · Xero' },
  { zh: { h: '银行月结单变成 cash book', p: '每个月对着银行月结单一行行打？上传月结单，Claude 准备好 cash book 和收付款分录，再配对还没收、还没付的单。' },
    en: { h: 'Bank statement to cash book', p: 'Typing the bank statement line by line every month? Upload it, and Claude prepares the cash book and payment entries and matches them to open invoices and bills.' },
    tools: 'SQL Account · AutoCount · Bukku' },
  { zh: { h: '管理报表', p: '老板每个月都在等报表？损益、银行余额、谁欠你钱（含账龄）、还没付的 bill 和要注意的地方，做成清楚的一页，加一份 PDF。' },
    en: { h: 'Management reports', p: 'The boss waiting for the monthly report again? Profit and loss, cash at bank, who owes you with ageing, unpaid bills and points to review, as one clear page and a PDF.' },
    tools: { zh: '直接从你的账里出来', en: 'From your live books' } },
  { zh: { h: '直接问你的账', p: '“十月交通费花了多少？”经理用平常的话问，Claude 用一句话加一个小表格回答。只读不改，放心用。' },
    en: { h: 'Ask your books', p: 'Managers ask in plain words, “how much did we spend on transport in October?”, and get a short answer with a small table. Read only, safe to use.' },
    tools: { zh: '只读，不会改你的账', en: 'Read only' } },
]

const extra = [
  { zh: { h: 'Google Sheets 工具', p: '清单、追踪表和 Apps Script 自动化，适合用表格就能解决的工作，跟 Claude 一起用。' },
    en: { h: 'Google Sheets tools', p: 'Checklists, trackers and Apps Script automations where a sheet is the simplest answer, alongside Claude.' } },
  { zh: { h: '社交媒体', p: '帖子、轮播图和短视频，站在你客户的角度写。' },
    en: { h: 'Social media', p: 'Posts, carousels and short videos, written from your clients’ point of view.' } },
  { zh: { h: '网站设计', p: '像这个网站一样，手机也好看，还有一个跟你 Facebook 同步的文章区。' },
    en: { h: 'Website design', p: 'Fast, phone friendly websites like this one, with a blog that fills itself from your Facebook page.' } },
]

export default function Services() {
  return (
    <>
      <div className="wrap page-head">
        <div className="kicker"><span><L zh="我们帮你做什么" en="What we build" /></span><span><L zh="按你的工作定制" en="Custom for each team" /></span></div>
        <h1><L zh={<>让 Claude 连接<span className="hl">你的账</span>。</>} en={<>Claude, connected to <span className="hl">your books</span>.</>} /></h1>
        <p className="lede"><L zh="我们不是卖软件。我们按你的工作，在你现在用的软件上，帮你做好自动化。每一笔，还是由你把关。"
          en="We do not sell an app. We build the automation around your work, on the software you already use, and you stay in control of every entry." /></p>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="build" style={{ marginTop: 0 }}>
            {main.map((m, i) => (
              <div className="bcard rv" key={m.en.h}>
                <div className="ic" style={{ fontWeight: 900, fontSize: 24, color: '#d7262b', background: '#fff' }}>{i + 1}</div>
                <div>
                  <h3><L zh={m.zh.h} en={m.en.h} /></h3>
                  <p><L zh={m.zh.p} en={m.en.p} /></p>
                  <p style={{ marginTop: 10, fontWeight: 800, fontSize: 14, color: '#7a7468' }}>{typeof m.tools === 'string' ? m.tools : <L zh={m.tools.zh} en={m.tools.en} />}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pain">
        <div className="wrap">
          <div className="kicker"><span><L zh="另外" en="Also" /></span><span><L zh="需要的时候" en="When you need it" /></span></div>
          <div className="panels" style={{ marginTop: 0 }}>
            {extra.map(x => (
              <div className="panel rv" key={x.en.h}><div className="t"><h3><L zh={x.zh.h} en={x.en.h} /></h3><p><L zh={x.zh.p} en={x.en.p} /></p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="box rv">
            <img src="/laozhou/wave.webp" alt="老周 waving with a WhatsApp chat on his phone" />
            <h2><L zh="月底最花时间的是哪一件？告诉老周。" en="Tell Lao Zhou your slowest month end job." /></h2>
            <p><L zh="我们用你平时处理的单据，示范 Claude 可以怎样帮你接手。" en="We will show you how Claude can take it over, on the kind of documents you handle." /></p>
            <WaLink className="btn wa"><L zh="WhatsApp 老周：017-338 4916" en="WhatsApp Lao Zhou: 017-338 4916" /></WaLink>
            <p style={{ margin: '18px auto 0', fontSize: 16 }}><L zh="或 email" en="or email" /> <a href="mailto:jeffrey@kirakira.com.my" style={{ fontWeight: 800 }}>jeffrey@kirakira.com.my</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
