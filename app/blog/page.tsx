import type { Metadata } from 'next'
import PostCard from '../components/PostCard'
import Follow from '../components/Follow'
import { getPosts } from './posts'
import { L } from '../components/Lang'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Blog | Kirakira Advisory',
  description: 'Practical AI and automation tips for accountants from Kirakira, in Mandarin.',
}

export default async function Blog() {
  const posts = await getPosts()
  return (
    <>
      <div className="wrap page-head">
        <div className="eyebrow"><L zh="文章" en="Blog" /></div>
        <h1><L zh={<>写给会计师的 <span className="hl">AI 实用分享</span></>} en={<>Practical AI tips <span className="hl">for accountants</span></>} /></h1>
        <p className="lede"><L zh="我们 Facebook 上的 Reel 和帖子，都在这里。" en="The Reels and posts from our Chinese Facebook page. The posts are in Mandarin." /></p>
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
