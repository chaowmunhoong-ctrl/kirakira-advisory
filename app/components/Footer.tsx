import { WaIcon } from './Doodles'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div className="foot-grid">
          <div>
            <p className="logo-f">Kira<b>kira</b> <span style={{ fontSize: 22, opacity: 0.7 }}>Advisory</span></p>
            <p>Smart solutions for accountants: automation, social media management, and website design, all in one place.</p>
          </div>
          <div>
            <h4>Explore</h4>
            {[['/', 'Home'], ['/services', 'Services'], ['/blog', 'Insights'], ['/privacy', 'Privacy']].map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </div>
          <div>
            <h4>Get in Touch</h4>
            <a href="https://wa.me/60173384916" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <WaIcon size={16} color="#25D366" />
              +60 17-338 4916
            </a>
          </div>
        </div>
        <div className="foot-bottom">
          <p style={{ marginTop: 0 }}>Kirakira Advisory (202603228882). All rights reserved.</p>
          <p style={{ marginTop: 4 }}>&copy; {new Date().getFullYear()} Kirakira Advisory.</p>
        </div>
      </div>
    </footer>
  )
}
