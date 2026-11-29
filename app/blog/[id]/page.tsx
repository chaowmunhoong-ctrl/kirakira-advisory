import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPosts, savedPosts, title, body, excerpt, niceDate } from '../posts'
import { L } from '../../components/Lang'
import { Kind } from '../../components/PostCard'

export const revalidate = 300

const PAGE_ID = '1175892268950348' // 老周讲AI Facebook page

export function generateStaticParams() {
  return savedPosts.map(p => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const p = (await getPosts()).find(x => x.id === id)
  if (!p) return {}
  return {
    title: `${title(p)} | 老周讲AI`,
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
        <div className="kicker" style={{ marginTop: 22 }}><span>老周讲AI · <Kind p={p} /></span><span>{niceDate(p.date)}</span></div>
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
        ) : p.image && <div className="pic"><img src={p.image} alt="" /></div>}
        <div className="text">{body(p)}</div>
        <div className="fb">
          <span>{p.kind === 'video' ? <L zh="到 Facebook 给这个 Reel 点赞、留言" en="Like or comment on the Reel on Facebook" /> : <L zh="到 Facebook 看这篇帖子" en="See the post on Facebook" />}</span>
          <a className="btn small" href={p.link} target="_blank" rel="noopener noreferrer"><L zh="打开 Facebook →" en="Open on Facebook →" /></a>
        </div>
      </div>
    </section>
  )
}
