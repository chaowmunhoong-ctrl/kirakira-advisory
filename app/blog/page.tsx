import type { Metadata } from 'next'
import PostCard from '../components/PostCard'
import Follow from '../components/Follow'
import { getPosts } from './posts'
import { L } from '../components/Lang'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Blog | Kirakira Advisory',
  description: 'Articles on AI for accountants and accounts teams from Kirakira, in Mandarin.',
}

export default async function Blog() {
  const posts = await getPosts()
  return (
    <>
      <div className="wrap page-head">
        <div className="eyebrow"><L zh="文章" en="Blog" /></div>
        <h1><L zh={<>写给会计师的 <span className="hl">AI 实用分享</span></>} en={<>Practical AI tips <span className="hl">for accountants</span></>} /></h1>
        <p className="lede"><L zh="我们写的 AI 文章，都放在这里。新闻和 Reel 请看我们的社交媒体。" en="Our articles on AI for accountants, in Mandarin. News updates and Reels are on our social media." /></p>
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
