import Link from 'next/link'
import { L } from './Lang'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <b>Kira<span>kira</span> Advisory</b>
            <p style={{ margin: '8px 0 0', maxWidth: 400 }}>
              <L zh="为马来西亚的会计行、会计师和公司会计部打造 AI 自动化。Claude 帮你 key，你检查、按 Approve。"
                 en="AI automation for accounting firms, accountants and company accounts teams in Malaysia. Claude does the keying, you check and press Approve." />
            </p>
          </div>
          <div className="links">
            <Link href="/"><L zh="首页" en="Home" /></Link>
            <Link href="/services"><L zh="我们帮你做什么" en="What we build" /></Link>
            <Link href="/blog"><L zh="文章" en="Blog" /></Link>
            <Link href="/privacy"><L zh="隐私政策" en="Privacy" /></Link>
            <a href="https://www.facebook.com/1175892268950348" target="_blank" rel="noopener noreferrer">老周讲AI Facebook</a>
            <a href="https://www.instagram.com/jeffrey_chaow/" target="_blank" rel="noopener noreferrer">老周讲AI Instagram</a>
            <a href="https://wa.me/60173384916" target="_blank" rel="noopener noreferrer">WhatsApp 017-338 4916</a>
            <a href="mailto:jeffrey@kirakira.com.my">jeffrey@kirakira.com.my</a>
          </div>
        </div>
        <div className="fine">
          <span>Kirakira Advisory (202603228882). All rights reserved. &copy; {new Date().getFullYear()}</span>
          <span><L zh="以上内容仅供参考，不构成法律或合规建议。" en="For educational purposes only. Not legal or compliance advice." /></span>
        </div>
      </div>
    </footer>
  )
}
