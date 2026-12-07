import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPosts, savedPosts, title, body, excerpt, niceDate } from '../posts'
import { L } from '../../components/Lang'

export const revalidate = 300

const PAGE_ID = '1544239662095354' // Kira English Facebook page (Graph id)

export function generateStaticParams() {
  return savedPosts.map(p => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const p = (await getPosts()).find(x => x.id === id)
  if (!p) return {}
  return {
    title: `${title(p)} | Kirakira`,
    description: excerpt(p, 150),
    openGraph: { title: title(p), description: excerpt(p, 150), images: p.image ? [p.image] : [] },
  }
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const p = (await getPosts()).find(x => x.id === id)
  if (!p) notFound()
  return (
    <section style={{ paddingTop: 50 }}>
      <div className="wrap article">
        <Link className="back" href="/blog"><L zh="← 全部文章" en="← All posts" /></Link>
        <p style={{ marginTop: 22, color: '#7a7468', fontWeight: 600 }}>Kirakira · {niceDate(p.date)}</p>
        <h1>{title(p)}</h1>
        {p.kind === 'video' && p.videoId ? (
          <div className="reel">
            <iframe
              src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(`https://www.facebook.com/${PAGE_ID}/videos/${p.videoId}/`)}&show_text=false&width=360&height=640`}
              width="360" height="640" title={title(p)}
              style={{ border: 'none', overflow: 'hidden' }} scrolling="no" allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
        ) : p.image && p.kind !== 'article' && <div className="pic"><img src={p.image} alt="" /></div>}
        {p.kind === 'article' && p.video && (
          <div className="reel article-video">
            <video src={p.video} poster={p.poster} controls playsInline preload="metadata" />
          </div>
        )}
        {p.kind === 'article' ? (
          <div className="text article-body">
            {body(p).split(/\n\s*\n/).map(b => b.trim()).filter(b => b && !/^#\S+$/.test(b)).map((b, i) =>
              b.startsWith('## ') ? <h2 key={i}>{b.slice(3)}</h2> : <p key={i}>{b}</p>)}
          </div>
        ) : <div className="text">{body(p)}</div>}
        {p.kind !== 'article' && <div className="fb">
          <span>{p.kind === 'video' ? <L zh="到 Facebook 给这个 Reel 点赞、留言" en="Like or comment on the Reel on Facebook" /> : <L zh="到 Facebook 看这篇帖子" en="See the post on Facebook" />}</span>
          <a className="btn3 dark small" href={p.link} target="_blank" rel="noopener noreferrer"><L zh="打开 Facebook →" en="Open on Facebook →" /></a>
        </div>}
        {p.kind === 'article' && (
          <div className="fb">
            <span><L zh="想了解这如何用在您的团队？" en="Want to see how this could work for your team?" /></span>
            <a className="btn3 dark small" href="mailto:jeffrey@kirakira.com.my"><L zh="电邮我们 →" en="Email us →" /></a>
          </div>
        )}
      </div>
    </section>
  )
}
