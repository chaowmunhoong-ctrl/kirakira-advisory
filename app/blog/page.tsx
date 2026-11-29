import type { Metadata } from 'next'
import PostCard from '../components/PostCard'
import Follow from '../components/Follow'
import { getPosts } from './posts'
import { L } from '../components/Lang'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Blog | 老周讲AI | Kirakira Advisory',
  description: '老周讲AI: practical AI and automation tips for accountants, in Mandarin.',
}

export default async function Blog() {
  const posts = await getPosts()
  return (
    <>
      <div className="wrap page-head">
        <div className="kicker"><span>老周讲AI</span><span>{posts.length} <L zh="篇" en="posts" /></span></div>
        <h1>老周讲AI <span className="hl"><L zh="文章" en="Blog" /></span></h1>
        <p className="lede"><L zh="写给会计人的 AI 实用分享：老周讲AI Facebook 上的 Reel 和帖子，都在这里。" en="Practical AI tips for accountants from Lao Zhou: the Reels and posts from our 老周讲AI Facebook page. The posts are in Mandarin." /></p>
        <div style={{ marginTop: 22 }}><Follow small /></div>
      </div>
      <section style={{ paddingTop: 30 }}>
        <div className="wrap">
          {posts.length === 0 ? <p><L zh="还没有文章。" en="No posts yet." /></p> : (
            <div className="posts" style={{ marginTop: 0 }}>
              {posts.map(p => <div key={p.id} style={{ display: 'flex' }}><PostCard p={p} /></div>)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
