'use client'
// Tracking (Jeffrey, 2026-11-29): Google Analytics 4, Meta Pixel and Vercel Analytics.
// Every WhatsApp click is counted as a lead: GA4 "generate_lead", Meta "Contact".
import Script from 'next/script'
import { useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'

export const GA_ID = 'G-3KXDV8W67J'          // GA4 account "Kirakira Advisory", property "Kirakira website"
export const META_PIXEL_ID = '2163168657619722' // Meta Pixel "Kirakira website" (ad account 608015177093805)

type W = Window & { gtag?: (...a: unknown[]) => void; fbq?: (...a: unknown[]) => void }

export default function Tracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement)?.closest?.('a') as HTMLAnchorElement | null
      if (!a) return
      const w = window as W
      if (a.href.includes('wa.me/')) {
        w.gtag?.('event', 'generate_lead', { method: 'whatsapp', link_text: a.textContent?.trim().slice(0, 60) })
        w.fbq?.('track', 'Contact', { method: 'whatsapp' })
      } else if (a.href.startsWith('mailto:')) {
        w.gtag?.('event', 'generate_lead', { method: 'email' })
        w.fbq?.('track', 'Contact', { method: 'email' })
      }
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_ID}');
      `}</Script>
      {META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
          n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
          document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}</Script>
      )}
      <Analytics />
    </>
  )
}
