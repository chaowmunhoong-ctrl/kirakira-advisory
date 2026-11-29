'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Fades sections in as they scroll into view (skipped when the visitor prefers less motion).
export default function Reveal() {
  const path = usePathname()
  useEffect(() => {
    const els = document.querySelectorAll('.rv:not(.in)')
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [path])
  return null
}
