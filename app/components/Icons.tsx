import { Gmail, Drive, Sheets, WhatsApp } from './AppIcons'
import { L } from './Lang'
// Ink-style icons to match the 老周 cartoons: thick black line, yellow / red / green fills.
const ink = '#161616', yellow = '#ffd23f', red = '#d7262b', green = '#1fa855', paper = '#ffffff'
const base = { fill: 'none', stroke: ink, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

type P = { size?: number }

export function IconDocs({ size = 88 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <path d="M22 18h30l12 12v44H22z" fill={paper} transform="rotate(-8 44 46)" />
      <path d="M26 14h30l12 12v46H26z" fill={paper} />
      <path d="M56 14v12h12" />
      <path d="M33 38h26M33 47h26M33 56h16" />
      <path d="M48 64h14" stroke={red} />
    </svg>
  )
}

export function IconDrive({ size = 88 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <path d="M12 28h22l6 7h36v37H12z" fill={yellow} />
      <path d="M30 22h22l10 10v20H30z" fill={paper} />
      <path d="M36 34h18M36 42h18" />
      <path d="M12 44h64v28H12z" fill={yellow} />
    </svg>
  )
}

export function IconApprove({ size = 88 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <rect x="10" y="18" width="68" height="46" rx="6" fill={paper} />
      <path d="M18 30h26M18 39h20M18 48h24" />
      <circle cx="60" cy="42" r="12" fill={green} />
      <path d="M54 42l4 4 8-9" stroke={paper} strokeWidth={3.5} />
      <path d="M30 64l-4 10h36l-4-10" />
    </svg>
  )
}

export function IconBank({ size = 88 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <path d="M12 30L44 14l32 16z" fill={yellow} />
      <path d="M20 34v26M34 34v26M54 34v26M68 34v26" />
      <path d="M12 64h64v8H12z" fill={paper} />
      <path d="M58 52h22v26H58z" fill={paper} />
      <path d="M63 60h12M63 66h12M63 72h8" stroke={red} />
    </svg>
  )
}

export function IconReport({ size = 88 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <rect x="14" y="12" width="60" height="64" rx="4" fill={paper} />
      <path d="M24 64V50M36 64V40M48 64V46M60 64V28" strokeWidth={7} stroke={yellow} />
      <path d="M24 64V50M36 64V40M48 64V46M60 64V28" />
      <path d="M22 28l12-6 10 6 14-10" stroke={red} />
    </svg>
  )
}

export function IconAsk({ size = 88 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <path d="M12 18h50v32H34l-12 10V50H12z" fill={paper} />
      <path d="M30 28c0-5 4-7 7-7s7 2 7 6c0 5-7 5-7 10M37 43v1" />
      <path d="M44 42h32v26h-8v8l-10-8H44z" fill={yellow} />
      <path d="M52 52h16M52 59h10" />
    </svg>
  )
}

export function IconSheet({ size = 64 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <rect x="14" y="14" width="60" height="60" rx="5" fill={paper} />
      <path d="M14 32h60M14 50h60M36 14v60M56 14v60" />
      <path d="M40 38l4 4 8-8" stroke={green} />
    </svg>
  )
}

export function IconPhone({ size = 64 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <rect x="26" y="10" width="36" height="68" rx="6" fill={paper} />
      <rect x="32" y="20" width="24" height="18" rx="2" fill={yellow} />
      <path d="M32 46h24M32 54h16" />
      <path d="M58 30c8 0 14 6 14 14" stroke={red} />
    </svg>
  )
}

export function IconWeb({ size = 64 }: P) {
  return (
    <svg viewBox="0 0 88 88" width={size} height={size} {...base} aria-hidden="true">
      <rect x="10" y="16" width="68" height="54" rx="5" fill={paper} />
      <path d="M10 28h68" />
      <circle cx="18" cy="22" r="1.5" fill={ink} /><circle cx="24" cy="22" r="1.5" fill={ink} />
      <rect x="18" y="36" width="24" height="24" rx="2" fill={yellow} />
      <path d="M50 38h20M50 46h20M50 54h12" />
    </svg>
  )
}

export function Arrow() {
  return (
    <svg viewBox="0 0 60 24" width="60" height="24" {...base} aria-hidden="true" className="flow-arrow">
      <path d="M4 12c14-6 30-6 46 0" strokeDasharray="5 6" />
      <path d="M44 5l8 7-9 6" />
    </svg>
  )
}

// Software logos (pictures, not names). `all` adds the everyday apps and "and more",
// because we connect to much more than the 4 accounting programs (Jeffrey, 2026-11-29).
export function Logos({ height = 34, all = false }: { height?: number; all?: boolean }) {
  const list = [
    ['/laozhou/logo-autocount.png', 'AutoCount'],
    ['/laozhou/logo-sql.png', 'SQL Account'],
    ['/laozhou/logo-bukku.png', 'Bukku'],
    ['/laozhou/logo-xero.png', 'Xero'],
  ]
  return (
    <div className="logos">
      {list.map(([src, name]) => <img key={name} src={src} alt={name} style={{ height }} />)}
      {all && (
        <>
          <span className="logo-app" title="Gmail"><Gmail /></span>
          <span className="logo-app" title="Google Drive"><Drive /></span>
          <span className="logo-app" title="Google Sheets"><Sheets /></span>
          <img src="/laozhou/logo-excel.png" alt="Excel" style={{ height: height * 0.95 }} />
          <span className="logo-app" title="WhatsApp"><WhatsApp /></span>
          <span className="logo-more"><L zh="+ 还有更多" en="+ and more" /></span>
        </>
      )}
    </div>
  )
}
