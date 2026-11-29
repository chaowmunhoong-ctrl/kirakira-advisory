'use client'
// Pain points one at a time: a big 老周 comic with the accountant's own words in a speech bubble.
import { useRef, useState } from 'react'
import { L } from './Lang'

const slides = [
  { img: '/laozhou/pain-1.webp', zh: '又 key 到半夜……', en: 'Keying till midnight again…' },
  { img: '/laozhou/pain-2.webp', zh: '这边 copy，那边 paste，打错一个数字又要重来……', en: 'Copy here, paste there. One wrong digit and it all starts again…' },
  { img: '/laozhou/pain-3.webp', zh: '人请不到，工作做不完……', en: 'Nobody to hire, and the work never ends…' },
]

export default function PainSlides() {
  const [i, setI] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const go = (n: number) => {
    const k = (n + slides.length) % slides.length
    setI(k)
    const el = track.current
    if (el) el.scrollTo({ left: el.clientWidth * k, behavior: 'smooth' })
  }
  const onScroll = () => {
    const el = track.current
    if (el) setI(Math.round(el.scrollLeft / el.clientWidth))
  }
  return (
    <div className="slides">
      <div className="slides-track" ref={track} onScroll={onScroll}>
        {slides.map(s => (
          <figure className="slide" key={s.img}>
            <img src={s.img} alt="" loading="lazy" />
            <figcaption className="speech"><L zh={s.zh} en={s.en} /></figcaption>
          </figure>
        ))}
      </div>
      <div className="slides-nav">
        <button onClick={() => go(i - 1)} aria-label="Previous">‹</button>
        <span className="dots2">{slides.map((_, k) => <button key={k} className={k === i ? 'on' : ''} onClick={() => go(k)} aria-label={`Slide ${k + 1}`} />)}</span>
        <button onClick={() => go(i + 1)} aria-label="Next">›</button>
      </div>
    </div>
  )
}
