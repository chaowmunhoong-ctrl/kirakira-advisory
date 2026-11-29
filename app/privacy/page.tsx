import type { Metadata } from 'next'
import { L } from '../components/Lang'

export const metadata: Metadata = {
  title: 'Privacy Policy | Kirakira Advisory',
}

// English / 中文 (Jeffrey, 2026-11-29). The English version is the one that counts.
const sections = [
  { en: { t: 'Who we are', b: ['Kirakira Advisory (202603228882) is a Malaysian business that builds automation, manages social media and designs websites for accounting firms, accountants and companies. This policy explains how we handle personal data on this website and in the tools we use to publish our own social media content.'] },
    zh: { t: '我们是谁', b: ['Kirakira Advisory（202603228882）是一家马来西亚公司，为会计行、会计师和公司打造自动化、管理社交媒体和设计网站。本政策说明我们如何在这个网站，以及在发布自家社交媒体内容所用的工具里，处理个人资料。'] } },
  { en: { t: 'What we collect', b: ['This website has no sign up or contact form. If you contact us on WhatsApp or by email, we receive your name, phone number or email address and the messages you send, and we use them only to reply to you and to provide our services.', 'Our hosting provider may keep standard technical logs (such as IP address, browser type and pages visited) to keep the website running and secure.'] },
    zh: { t: '我们收集什么', b: ['这个网站没有注册或联络表格。如果你通过 WhatsApp 或 email 联络我们，我们会收到你的名字、电话号码或 email 地址，以及你发来的讯息，只用来回复你和提供服务。', '我们的网站主机商可能会保存一般的技术记录（例如 IP 地址、浏览器类型和浏览过的页面），用来维持网站运作和安全。'] } },
  { en: { t: 'Our Facebook and LinkedIn app', b: ['We use our own app on Meta (Facebook) and LinkedIn only to publish posts and images to the pages that we manage. The app does not log in other users, and it does not collect, store or share personal data of people who view, like or comment on our posts.'] },
    zh: { t: '我们的 Facebook 和 LinkedIn app', b: ['我们只用自己在 Meta（Facebook）和 LinkedIn 上的 app，把帖子和图片发布到我们管理的专页。这个 app 不会让其他用户登入，也不会收集、保存或分享浏览、点赞或留言的人的个人资料。'] } },
  { en: { t: 'How we use and share data', b: ['We use personal data only for the purpose it was given, such as replying to an enquiry or carrying out work you asked us to do. We do not sell personal data. We share it only with service providers we need to run our business (for example hosting and messaging), or where the law requires it.'] },
    zh: { t: '我们怎样使用和分享资料', b: ['我们只把个人资料用在原本的用途，例如回复询问，或完成你要我们做的工作。我们不会出售个人资料，只会分享给经营业务需要的服务商（例如主机和通讯服务），或在法律要求时提供。'] } },
  { en: { t: 'Keeping and deleting data', b: ['We keep personal data only as long as we need it for the purpose above or as required by law. You may ask us to access, correct or delete your personal data at any time by WhatsApp at +60 17-338 4916 or email at jeffrey@kirakira.com.my, and we will respond within a reasonable time. We handle personal data in line with the Personal Data Protection Act 2010 (Malaysia).'] },
    zh: { t: '保存和删除资料', b: ['我们只在上述用途需要或法律要求的期间保存个人资料。你可以随时通过 WhatsApp +60 17-338 4916 或 email jeffrey@kirakira.com.my，要求查看、更正或删除你的个人资料，我们会在合理时间内回复。我们按照马来西亚《2010 年个人资料保护法令》（PDPA）处理个人资料。'] } },
  { en: { t: 'Changes', b: ['We may update this policy from time to time. The latest version is always on this page.'] },
    zh: { t: '更新', b: ['我们可能会不时更新本政策，最新版本一直放在这一页。'] } },
]

export default function PrivacyPage() {
  return (
    <>
      <div className="wrap page-head">
        <h1><L zh="隐私政策" en="Privacy Policy" /></h1>
        <p className="lede"><L zh="最后更新：2026 年 11 月 29 日。中文版仅供参考，如有不同，以英文版为准。" en="Last updated: 29 November 2026" /></p>
      </div>
      <section style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="prose">
            {sections.map(s => (
              <div key={s.en.t}>
                <h2><L zh={s.zh.t} en={s.en.t} /></h2>
                {s.en.b.map((p, i) => <p key={i}><L zh={s.zh.b[i]} en={p} /></p>)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
