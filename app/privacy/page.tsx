import type { Metadata } from 'next'
import { L } from '../components/Lang'

export const metadata: Metadata = {
  title: 'Privacy Policy | Kirakira Advisory',
}

// Short on purpose (Jeffrey, 2026-11-29). English / 中文; the English version is the one that counts.
const items = [
  { en: 'Kirakira Advisory (202603228882), Malaysia, runs this website.',
    zh: '这个网站由 Kirakira Advisory（202603228882，马来西亚）经营。' },
  { en: 'There are no forms. If you WhatsApp or email us, we use your name, number or email and your message only to reply and to provide our services.',
    zh: '网站没有表格。你 WhatsApp 或 email 我们时，你的名字、号码或 email 和讯息只用来回复你和提供服务。' },
  { en: 'We measure visits with Google Analytics, the Meta Pixel and Vercel Analytics (pages viewed, where visitors come from, clicks on WhatsApp and email). Google and Meta may use cookies for this.',
    zh: '我们用 Google Analytics、Meta Pixel 和 Vercel Analytics 统计访问（看了哪些页、从哪里来、有没有点 WhatsApp 和 email）。Google 和 Meta 可能为此使用 cookies。' },
  { en: 'Reels on the blog play through Facebook’s player, and the fonts load from Google, so Facebook and Google may see that you visited. Your language choice is saved in your own browser.',
    zh: '文章里的 Reel 用 Facebook 播放器播放，字体从 Google 载入，所以 Facebook 和 Google 可能知道你来过。你选的语言只存在你自己的浏览器。' },
  { en: 'Our own Meta (Facebook and Instagram) and LinkedIn app only publishes our posts. It does not collect data about people who view, like or comment.',
    zh: '我们自己的 Meta（Facebook、Instagram）和 LinkedIn app 只用来发布我们的帖子，不会收集浏览、点赞或留言的人的资料。' },
  { en: 'We do not sell personal data. To see, correct or delete yours, email jeffrey@kirakira.com.my or WhatsApp +60 17-338 4916. We follow the Personal Data Protection Act 2010 (Malaysia).',
    zh: '我们不出售个人资料。要查看、更正或删除你的资料，请 email jeffrey@kirakira.com.my 或 WhatsApp +60 17-338 4916。我们遵守马来西亚《2010 年个人资料保护法令》。' },
]

export default function PrivacyPage() {
  return (
    <>
      <div className="wrap page-head">
        <h1><L zh="隐私政策" en="Privacy Policy" /></h1>
        <p className="lede"><L zh="最后更新：2026 年 11 月 29 日。中文版仅供参考，以英文版为准。" en="Last updated: 29 November 2026" /></p>
      </div>
      <section style={{ paddingTop: 24 }}>
        <div className="wrap">
          <ul className="prose priv">
            {items.map(x => <li key={x.en}><L zh={x.zh} en={x.en} /></li>)}
          </ul>
        </div>
      </section>
    </>
  )
}
