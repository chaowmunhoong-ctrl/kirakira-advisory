import Link from 'next/link'
import { L } from './Lang'
import { WA_NUM, WA_SHOW } from './contact'
import { KIRA_ZH_FB, KIRA_LI, KIRA_IG } from './Follow'

export default function Footer({ blog = false }: { blog?: boolean }) {
  return (
    <footer className="foot3">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Link className="brand" href="/"><img src="/images/kirakira-logo.svg" alt="" width={32} height={32} /><span>Kirakira <small>Advisory</small></span></Link>
            <p style={{ marginTop: 14, maxWidth: 340 }}>
              <L zh="为马来西亚的会计行和公司会计部打造 AI 自动化，也为各行各业的企业做网站和社交媒体。"
                 en="AI automation for accounting firms and company accounts departments in Malaysia, plus websites and social media for businesses in any industry." />
            </p>
          </div>
          <div><h5><L zh="AI 自动化" en="AI automation" /></h5><ul>
            <li><Link href="/services#bookkeeping"><L zh="AI 记账" en="AI bookkeeping" /></Link></li>
            <li><Link href="/services#reports"><L zh="管理报表" en="Management reports" /></Link></li>
            <li><Link href="/services#claude"><L zh="Claude 团队设置" en="Claude setup for your team" /></Link></li>
            <li><Link href="/#pricing"><L zh="报价" en="Get a quote" /></Link></li>
          </ul></div>
          <div><h5><L zh="数码支援" en="Digital support" /></h5><ul>
            <li><Link href="/services#sheets"><L zh="Google Sheets 工具" en="Google Sheets tools" /></Link></li>
            <li><Link href="/services#website"><L zh="网站设计" en="Website design" /></Link></li>
            <li><Link href="/services#social"><L zh="社交媒体" en="Social media" /></Link></li>
            {blog && <li><Link href="/blog"><L zh="文章" en="Blog" /></Link></li>}
          </ul></div>
          <div><h5><L zh="联络" en="Contact" /></h5><ul>
            <li><a href={`https://wa.me/${WA_NUM}`} target="_blank" rel="noopener noreferrer">WhatsApp {WA_SHOW}</a></li>
            <li><a href="mailto:jeffrey@kirakira.com.my">jeffrey@kirakira.com.my</a></li>
            <li><a href={KIRA_ZH_FB} target="_blank" rel="noopener noreferrer">Facebook <L zh="（中文）" en="(Chinese)" /></a></li>
            <li><a href={KIRA_LI} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={KIRA_IG} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><Link href="/privacy"><L zh="隐私政策" en="Privacy" /></Link></li>
          </ul></div>
        </div>
        <div className="fine2">
          <span>Kirakira Advisory (202603228882). All rights reserved. &copy; {new Date().getFullYear()}</span>
          <span><L zh="以上内容仅供参考，不构成法律或合规建议。" en="For educational purposes only. Not legal or compliance advice." /></span>
        </div>
      </div>
    </footer>
  )
}
