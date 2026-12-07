import { L } from './Lang'

// Kira's English Facebook page (Kira is English only from 7 Dec 2026; the old Chinese page is deleted), Instagram (@kirakira.advisory since 6 Dec 2026) and LinkedIn company page (org 144204736) (the page was renamed; never show the old 2026 name, Jeffrey 6 Dec 2026)
export const KIRA_FB = 'https://www.facebook.com/profile.php?id=61597020879880'
export const KIRA_IG = 'https://www.instagram.com/kirakira.advisory/'
export const KIRA_LI = 'https://www.linkedin.com/company/kirakira-advisory/'

export default function Follow({ small = false }: { small?: boolean }) {
  const cls = 'btn3 outline' + (small ? ' small' : '')
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <a className={cls} href={KIRA_FB} target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>
        <L zh="在 Facebook 关注我们" en="Follow us on Facebook" />
      </a>
      <a className={cls} href={KIRA_IG} target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d6249f" strokeWidth="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#d6249f"/></svg>
        Instagram
      </a>
      <a className={cls} href={KIRA_LI} target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
        LinkedIn
      </a>
    </div>
  )
}
