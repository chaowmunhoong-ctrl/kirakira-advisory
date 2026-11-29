import Link from 'next/link'
import { Post, title, excerpt, niceDate } from '../blog/posts'
import { L } from './Lang'

export function Kind({ p }: { p: Post }) {
  return p.kind === 'video' ? <>Reel</> : <L zh="图文" en="Post" />
}

export default function PostCard({ p }: { p: Post }) {
  return (
    <Link href={`/blog/${p.id}`} className="post">
      <div className="img">
        {p.image && <img src={p.image} alt="" loading="lazy" />}
        <span className="tag"><Kind p={p} /></span>
      </div>
      <div className="body">
        <div className="meta">老周讲AI · {niceDate(p.date)}</div>
        <h3>{title(p)}</h3>
        <p>{excerpt(p)}</p>
      </div>
    </Link>
  )
}
