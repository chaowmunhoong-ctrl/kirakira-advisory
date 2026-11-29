export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <b>Kira<span>kira</span> Advisory</b>
            <p style={{ margin: '8px 0 0', maxWidth: 380 }}>We build AI automation for accounting firms, accountants and company accounts teams in Malaysia. Claude keys the data in, your staff check and press Approve.</p>
          </div>
          <div className="links">
            <a href="/">Home</a>
            <a href="/services">What we build</a>
            <a href="/blog">Blog</a>
            <a href="/privacy">Privacy</a>
            <a href="https://wa.me/60173384916" target="_blank" rel="noopener noreferrer">WhatsApp +60 17-338 4916</a>
          </div>
        </div>
        <div className="fine">
          <span>Kirakira Advisory (202603228882). All rights reserved. &copy; {new Date().getFullYear()}</span>
          <span>For educational purposes only. Not legal or compliance advice.</span>
        </div>
      </div>
    </footer>
  )
}
