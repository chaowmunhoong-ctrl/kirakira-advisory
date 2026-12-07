import type { Metadata } from 'next'

// Jeffrey's digital name card, redesigned in the Kira site look (7 Dec 2026): ink + yellow, K logo, real photo.
// 017-338 4916 is Jeffrey's PRIVATE number: it stays ONLY on this card (his choice, 7 Dec 2026), never in Kira posts.
export const metadata: Metadata = {
  metadataBase: new URL('https://kirakira-advisory.vercel.app'),
  title: 'Jeffrey Chaow - Kirakira Advisory',
  description: 'Digital name card of Jeffrey Chaow, Automation Specialist & Content Strategist at Kirakira Advisory.',
  openGraph: {
    title: 'Jeffrey Chaow - Kirakira Advisory',
    description: 'Digital name card of Jeffrey Chaow, Automation Specialist & Content Strategist at Kirakira Advisory.',
    url: '/card/jeffrey',
    siteName: 'Kirakira Advisory',
    type: 'website',
  },
  twitter: { card: 'summary_large_image' },
}

const INK = '#111111'
const Y = '#FFC72C'
const MUTE = '#6b7280'
const LINE = '#e4e6ea'

const Icon = ({ d, fill }: { d: string; fill?: boolean }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={fill ? INK : 'none'} stroke={fill ? 'none' : INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)
const PHONE = 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z'
const MAIL = 'M4 6h16v12H4z M4 7l8 6 8-6'
const GLOBE = 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18'
const WA = 'M16 2C8.268 2 2 8.268 2 16c0 2.478.668 4.797 1.832 6.793L2 30l7.418-1.805A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm6.344 16.924c-.348-.174-2.06-1.016-2.38-1.132-.32-.116-.553-.174-.786.174-.232.347-.9 1.132-1.103 1.365-.203.232-.405.26-.754.086-.348-.174-1.47-.542-2.8-1.726-1.034-.922-1.732-2.06-1.936-2.408-.203-.348-.022-.536.153-.71.157-.156.348-.405.522-.608.174-.202.232-.347.348-.579.116-.232.058-.434-.029-.608-.087-.174-.786-1.896-1.077-2.597-.283-.682-.57-.59-.786-.6l-.67-.012c-.232 0-.608.087-.927.434-.319.348-1.218 1.19-1.218 2.9s1.247 3.363 1.42 3.595c.174.232 2.454 3.747 5.945 5.254.832.36 1.48.574 1.985.734.834.267 1.594.23 2.194.14.67-.1 2.06-.842 2.35-1.656.29-.813.29-1.51.203-1.656-.086-.145-.319-.232-.667-.406z'

const rows = [
  { href: 'tel:+60173384916', icon: PHONE, fill: true, big: '017-338 4916', small: 'Mobile' },
  { href: 'mailto:jeffrey@kirakira.com.my', icon: MAIL, big: 'jeffrey@kirakira.com.my', small: 'Email' },
  { href: 'https://www.kirakira.com.my', icon: GLOBE, big: 'kirakira.com.my', small: 'Website', ext: true },
]

export default function JeffreyCard() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, overflowY: 'auto', background: '#f5f6f8' }}>
      <style>{`
        .jc-row { display: flex; align-items: center; gap: 14px; padding: 13px 16px; border: 1px solid ${LINE}; border-radius: 14px; background: #fff; text-decoration: none; color: ${INK}; transition: border-color .2s, transform .2s, box-shadow .2s; }
        .jc-row:hover { border-color: ${Y}; transform: translateY(-2px); box-shadow: 0 10px 22px rgba(17,17,17,.08); }
        .jc-ic { width: 42px; height: 42px; flex: none; border-radius: 12px; background: #fff6d8; display: flex; align-items: center; justify-content: center; }
        .jc-cta { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 16px 20px; border-radius: 14px; background: ${Y}; color: ${INK}; font-weight: 800; font-size: 18px; text-decoration: none; transition: transform .2s, box-shadow .2s; }
        .jc-cta:hover { transform: translateY(-2px); box-shadow: 0 12px 26px rgba(255,199,44,.45); }
      `}</style>
      <div style={{ padding: '28px 14px 40px' }}>
        <div style={{ maxWidth: 420, margin: '0 auto', borderRadius: 24, overflow: 'hidden', background: '#fff', boxShadow: '0 24px 60px rgba(17,17,17,.14)' }}>

          {/* Top band: real photo under a dark wash, K logo + company */}
          <div style={{ position: 'relative', height: 190, background: INK }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/hero-laptop.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.35 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(17,17,17,.55) 0%, rgba(17,17,17,.9) 100%)' }} />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 12, padding: '22px 22px 0' }}>
              <span style={{ width: 44, height: 44, borderRadius: 12, background: Y, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="30" height="30" viewBox="0 0 100 100" aria-hidden="true">
                  <g fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" strokeLinejoin="round"><path d="M30 44 V90" /><path d="M31 66 L76 30" /><path d="M40 60 L77 90" /></g>
                  <circle cx="35" cy="17" r="14" fill={INK} />
                </svg>
              </span>
              <span style={{ color: '#fff', lineHeight: 1.15 }}>
                <b style={{ display: 'block', fontSize: 20, letterSpacing: '-.3px' }}>Kirakira Advisory</b>
                <small style={{ display: 'block', fontSize: 11.5, color: '#aeb5be', letterSpacing: '.04em' }}>Reg. No. 202603228882</small>
              </span>
            </div>
            <p style={{ position: 'relative', margin: '16px 22px 0', fontFamily: 'var(--mono)', fontSize: 11.5, letterSpacing: '.08em', textTransform: 'uppercase', color: Y }}>
              AI automation · Websites · Social media
            </p>
          </div>

          {/* Photo + name */}
          <div style={{ textAlign: 'center', padding: '0 22px', marginTop: -58, position: 'relative' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/card/jeffrey.png" alt="Jeffrey Chaow" style={{ width: 116, height: 116, borderRadius: '50%', objectFit: 'cover', objectPosition: '48% 32%', border: `4px solid ${Y}`, boxShadow: '0 0 0 5px #fff', background: '#fff', display: 'inline-block' }} />
            <h1 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-.6px', margin: '14px 0 0', color: INK }}>Jeffrey Chaow</h1>
            <p style={{ margin: '6px 0 0', fontSize: 14, fontWeight: 600, color: MUTE }}>Automation Specialist &amp; Content Strategist</p>
          </div>

          {/* Contact rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '22px 18px 0' }}>
            {rows.map(r => (
              <a key={r.href} href={r.href} className="jc-row" {...(r.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                <span className="jc-ic"><Icon d={r.icon} fill={r.fill} /></span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ display: 'block', fontSize: 16.5, overflowWrap: 'anywhere' }}>{r.big}</b>
                  <small style={{ display: 'block', fontSize: 12.5, color: MUTE }}>{r.small}</small>
                </span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9aa1ab" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </a>
            ))}
            <a href="https://wa.me/60173384916" target="_blank" rel="noopener noreferrer" className="jc-cta" style={{ marginTop: 4 }}>
              <svg viewBox="0 0 32 32" width="26" height="26" fill={INK} aria-hidden="true"><path d={WA} /></svg>
              Chat on WhatsApp
            </a>
          </div>

          <p style={{ textAlign: 'center', fontSize: 12.5, color: MUTE, margin: '22px 22px 24px', lineHeight: 1.5 }}>
            One automation environment for accounting teams, and websites and social media for any business.
          </p>
        </div>
      </div>
    </div>
  )
}
