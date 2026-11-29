import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'What we build | Kirakira Advisory',
  description: 'AI automation for accounting firms, accountants and company accounts departments: Claude connected to AutoCount, SQL Account, Bukku or Xero, plus Google Sheets tools, social media and websites.',
}

const WA = 'https://wa.me/60173384916'

const main = [
  { h: 'Document keying', p: 'Sales invoices, supplier bills (phone photos too), receipts and staff claims read by Claude and prepared as entries in your accounting software. Your staff check each one next to its document and press Approve.', tools: 'AutoCount · SQL Account · Bukku · Xero' },
  { h: 'Bank statement to cash book', p: 'Upload the month’s bank statement. Claude prepares the cash book and payment entries and matches them to open invoices and bills.', tools: 'SQL Account · AutoCount · Bukku' },
  { h: 'Management reports', p: 'Monthly profit and loss, cash at bank, who owes you with ageing, unpaid bills and points to review, as a clean page and a PDF.', tools: 'From your live books' },
  { h: 'Ask your books', p: 'Managers ask in plain words, “how much did we spend on transport in October?”, and get a short answer with a small table.', tools: 'Read only, safe to use' },
]

const extra = [
  { h: 'Google Sheets tools', p: 'Checklists, trackers and Apps Script automations where a sheet is the simplest answer. An extra tool alongside Claude.' },
  { h: 'Social media', p: 'Posts, carousels and short videos for accounting firms and businesses, written from your clients’ point of view.' },
  { h: 'Website design', p: 'Fast, mobile friendly websites like this one, with a blog that fills itself from your Facebook page.' },
]

export default function Services() {
  return (
    <>
      <div className="wrap page-head">
        <div className="kicker"><span>What we build</span><span>Custom for each team</span></div>
        <h1>Claude, connected to <span className="hl">your books</span>.</h1>
        <p className="lede">We do not sell an app. We build the automation for your firm or company, on the software you already use, and your staff stay in control.</p>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="build" style={{ marginTop: 0 }}>
            {main.map((m, i) => (
              <div className="bcard rv" key={m.h}>
                <div className="ic" style={{ fontWeight: 900, fontSize: 24, color: '#d7262b', background: '#fff' }}>{i + 1}</div>
                <div><h3>{m.h}</h3><p>{m.p}</p><p style={{ marginTop: 10, fontWeight: 800, fontSize: 14, color: '#7a7468' }}>{m.tools}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pain">
        <div className="wrap">
          <div className="kicker"><span>Also</span><span>When you need it</span></div>
          <div className="panels" style={{ marginTop: 0 }}>
            {extra.map(x => (
              <div className="panel rv" key={x.h}><div className="t"><h3>{x.h}</h3><p>{x.p}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="box rv">
            <img src="/laozhou/wave.webp" alt="老周 waving with a WhatsApp chat on his phone" />
            <h2>Tell us your slowest month end job.</h2>
            <p>We will show you how Claude can take it over, on your own kind of documents.</p>
            <a className="btn wa" href={WA} target="_blank" rel="noopener noreferrer">WhatsApp +60 17-338 4916</a>
            <p style={{ margin: "18px auto 0", fontSize: 16 }}>or email <a href="mailto:jeffrey@kirakira.com.my" style={{ fontWeight: 800 }}>jeffrey@kirakira.com.my</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
