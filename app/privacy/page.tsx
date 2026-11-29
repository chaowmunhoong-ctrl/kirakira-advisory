import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | Kirakira Advisory',
}

const sections = [
  {
    title: 'Who we are',
    body: ['Kirakira Advisory (202603228882) is a Malaysian business that builds automation, manages social media and designs websites for accounting firms, accountants and companies. This policy explains how we handle personal data on this website and in the tools we use to publish our own social media content.'],
  },
  {
    title: 'What we collect',
    body: [
      'This website has no sign up or contact form. If you contact us on WhatsApp, we receive your name, phone number and the messages you send, and we use them only to reply to you and to provide our services.',
      'Our hosting provider may keep standard technical logs (such as IP address, browser type and pages visited) to keep the website running and secure.',
    ],
  },
  {
    title: 'Our Facebook and LinkedIn app',
    body: ['We use our own app on Meta (Facebook) and LinkedIn only to publish posts and images to the Kirakira Advisory pages that we manage. The app does not log in other users, and it does not collect, store or share personal data of people who view, like or comment on our posts.'],
  },
  {
    title: 'How we use and share data',
    body: ['We use personal data only for the purpose it was given, such as replying to an enquiry or carrying out work you asked us to do. We do not sell personal data. We share it only with service providers we need to run our business (for example hosting and messaging), or where the law requires it.'],
  },
  {
    title: 'Keeping and deleting data',
    body: ['We keep personal data only as long as we need it for the purpose above or as required by law. You may ask us to access, correct or delete your personal data at any time by WhatsApp at +60 17-338 4916 or email at jeffrey@kirakira.com.my, and we will respond within a reasonable time. We handle personal data in line with the Personal Data Protection Act 2010 (Malaysia).'],
  },
  {
    title: 'Changes',
    body: ['We may update this policy from time to time. The latest version is always on this page.'],
  },
]

export default function PrivacyPage() {
  return (
    <div>
      <header style={{ padding: '48px 0 24px' }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 20px' }}>
          <h1 style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.1 }}>Privacy Policy</h1>
          <p style={{ marginTop: 12, opacity: 0.7 }}>Last updated: 5 November 2026</p>
        </div>
      </header>
      <section style={{ paddingBottom: 64 }}>
        <div style={{ maxWidth: 1080, margin: '0 auto', padding: '0 20px' }}>
          {sections.map(s => (
            <div key={s.title} style={{ marginBottom: 32, maxWidth: 760 }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>{s.title}</h2>
              {s.body.map(p => (
                <p key={p} style={{ marginTop: 8, lineHeight: 1.7 }}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
