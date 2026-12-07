import type { Metadata } from 'next'
import './globals.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import { LangProvider } from './components/Lang'
import Tracking from './components/Tracking'
import { getPosts } from './blog/posts'
import { WA_NUM } from './components/contact'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.kirakira.com.my'),
  title: 'Kirakira Advisory | AI automation for accounting firms and accounts teams · 会计行和公司会计部的 AI 自动化',
  description: 'Kirakira builds an automation environment that connects Claude AI to AutoCount, SQL Account, Bukku or Xero, and prepares e-stamping bulk upload files that meet LHDN requirements, and reports. Claude keys your bills, invoices and bank statements in; your staff check and press Approve. Kirakira 为会计行和公司会计部打造 AI 自动化：Claude 帮你 key，你检查、按 Approve。',
}

// The Blog link shows only when there is at least one AI article (main chat 7 Dec 2026: no empty blog page on the live site).
export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const hasBlog = (await getPosts()).length > 0
  return (
    <html lang="en">
      <body>
        <LangProvider>
          <Navbar blog={hasBlog} />
          <main>{children}</main>
          <Footer blog={hasBlog} />
          <a className="wa-float" href={`https://wa.me/${WA_NUM}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Kirakira">
            <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff"><path d="M16 2C8.27 2 2 8.27 2 16c0 2.48.67 4.8 1.83 6.79L2 30l7.42-1.8A13.94 13.94 0 0 0 16 30c7.73 0 14-6.27 14-14S23.73 2 16 2zm6.34 16.92c-.35-.17-2.06-1.01-2.38-1.13-.32-.12-.55-.17-.79.17-.23.35-.9 1.13-1.1 1.37-.2.23-.41.26-.75.09-.35-.17-1.47-.54-2.8-1.73-1.03-.92-1.73-2.06-1.94-2.41-.2-.35-.02-.54.15-.71.16-.16.35-.41.52-.61.17-.2.23-.35.35-.58.12-.23.06-.43-.03-.61-.09-.17-.79-1.9-1.08-2.6-.28-.68-.57-.59-.79-.6h-.67c-.23 0-.61.09-.93.43-.32.35-1.22 1.19-1.22 2.9s1.25 3.36 1.42 3.6c.17.23 2.45 3.75 5.95 5.25.83.36 1.48.57 1.98.73.83.27 1.59.23 2.19.14.67-.1 2.06-.84 2.35-1.66.29-.81.29-1.51.2-1.66-.09-.14-.32-.23-.67-.4z"/></svg>
          </a>
          <Reveal />
          <Tracking />
        </LangProvider>
      </body>
    </html>
  )
}
