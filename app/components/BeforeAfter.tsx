'use client'
// Drag the handle across one picture: before (left) and after (right).
import { useState } from 'react'
import { L } from './Lang'

export default function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50)
  return (
    <div className="ba">
      <img className="ba-img" src={after} alt="" />
      <div className="ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img className="ba-img" src={before} alt="" />
      </div>
      <span className="ba-tag left"><L zh="以前" en="Before" /></span>
      <span className="ba-tag right"><L zh="有了 Claude" en="With Claude" /></span>
      <div className="ba-handle" style={{ left: `${pos}%` }} aria-hidden="true"><span>‹ ›</span></div>
      <input className="ba-range" type="range" min={0} max={100} value={pos} onChange={e => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after" id="ba-range" />
    </div>
  )
}
