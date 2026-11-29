import { L } from './Lang'

// Links to the 老周讲AI pages (Jeffrey, 2026-11-29: OK to link 老周讲AI on the Kirakira website)
export const LAOZHOU_FB = 'https://www.facebook.com/1175892268950348'
export const LAOZHOU_IG = 'https://www.instagram.com/jeffrey_chaow/'

export default function Follow({ small = false }: { small?: boolean }) {
  const cls = 'btn ghost' + (small ? ' small' : '')
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <a className={cls} href={LAOZHOU_FB} target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/></svg>
        <L zh="Facebook 关注老周讲AI" en="老周讲AI on Facebook" />
      </a>
      <a className={cls} href={LAOZHOU_IG} target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d6249f" strokeWidth="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#d6249f"/></svg>
        Instagram
      </a>
    </div>
  )
}
