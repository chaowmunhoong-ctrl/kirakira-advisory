'use client'
// The one authored moment (Impeccable "animate": a focal sequence from the product itself):
// documents slide into an accounting screen, entries fill in, the visitor presses Approve.
// Content is visible at rest; motion is skipped for people who prefer less motion.
import { useEffect, useState } from 'react'
import { L } from './Lang'

const rows = [
  { d: '01/12', zh: 'TNB 电费', en: 'TNB electricity', acc: '6100', amt: '412.60' },
  { d: '02/12', zh: 'Maxis 电话费', en: 'Maxis phone bill', acc: '6120', amt: '238.00' },
  { d: '03/12', zh: 'Petron 油钱', en: 'Petron fuel', acc: '6300', amt: '95.40' },
  { d: '04/12', zh: '办公用品', en: 'Office supplies', acc: '6210', amt: '156.90' },
]

export default function HeroDemo({ bare = false }: { bare?: boolean }) {
  // stage: 0 docs arriving, 1..4 rows filled, 5 ready to approve, 6 approved
  const [stage, setStage] = useState(5)
  const [played, setPlayed] = useState(false)

  const play = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStage(5); return }
    setStage(0)
    let s = 0
    const tick = () => { s += 1; setStage(s); if (s < 5) setTimeout(tick, s === 1 ? 700 : 450) }
    setTimeout(tick, 900)
  }

  useEffect(() => {
    if (played) return
    setPlayed(true)
    play()
  }, [played])

  const approved = stage === 6
  return (
    <div className={'demo' + (bare ? ' bare' : '') + (approved ? ' done' : '')} aria-label="Demo: documents keyed in by Claude, waiting for your approval">
      {!bare && <div className={'demo-docs' + (stage === 0 ? ' flying' : '')} aria-hidden="true">
        <span className="doc d1">INV</span><span className="doc d2">RCPT</span><span className="doc d3">BILL</span>
      </div>}
      <div className="demo-screen">
        <div className="demo-bar">
          <span className="dots"><i /><i /><i /></span>
          <b><L zh="采购单据 · Claude 已准备" en="Purchase bills · prepared by Claude" /></b>
        </div>
        <table>
          <thead><tr><th><L zh="日期" en="Date" /></th><th><L zh="说明" en="Description" /></th><th><L zh="科目" en="Account" /></th><th className="r">RM</th><th /></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.d} className={stage > i ? 'in' : 'wait'}>
                <td>{r.d}</td><td><L zh={r.zh} en={r.en} /></td><td>{r.acc}</td><td className="r">{r.amt}</td>
                <td className="ok">{approved ? '✓' : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="demo-foot">
          {approved ? (
            <>
              <span className="done-msg"><L zh="✓ 4 笔已进账，月底搞定" en="✓ 4 entries posted. Month end done." /></span>
              <button className="demo-again" onClick={() => { setStage(5); play() }}><L zh="再看一次" en="Play again" /></button>
            </>
          ) : (
            <>
              <span className="hint"><L zh="你检查好了吗？" en="Checked them?" /></span>
              <button className={'demo-approve' + (stage === 5 ? ' ready' : '')} disabled={stage < 5} onClick={() => setStage(6)}>Approve</button>
            </>
          )}
        </div>
      </div>
      {!bare && <img className="demo-laozhou" src="/laozhou/profile.png" alt="" />}
    </div>
  )
}
