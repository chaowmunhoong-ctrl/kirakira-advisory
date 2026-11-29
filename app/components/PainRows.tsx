// Simple (Jeffrey, 2026-11-29): one 老周 picture that shows the feeling, and the words next to it.
import { L } from './Lang'

const pains = [
  { zh: '单据一张张 key 到半夜', en: 'Keying documents one by one till midnight' },
  { zh: '打错一个数字，又要重来', en: 'One wrong digit, and you redo it all' },
  { zh: '人请不到，工作做不完', en: 'Nobody to hire, and the work never ends' },
]

export default function PainRows() {
  return (
    <div className="pain1">
      <img src="/laozhou/pain-laozhou-cut.webp" alt="老周 buried in paper at midnight, pulling his hair" />
      <div>
        <h2><L zh="月底的你，是不是这样？" en="Is this your month end?" /></h2>
        <ul>
          {pains.map(p => <li key={p.en}><L zh={p.zh} en={p.en} /></li>)}
        </ul>
        <p className="pain1-fix"><L zh="现在，可以让 Claude 帮你 key。" en="Now Claude can do the keying for you." /></p>
      </div>
    </div>
  )
}
