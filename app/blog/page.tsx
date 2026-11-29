import type { Metadata } from 'next'
import PostCard from '../components/PostCard'
import Follow from '../components/Follow'
import { getPosts } from './posts'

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
        <div className="kicker"><span>老周讲AI</span><span>{posts.length} posts</span></div>
        <h1>老周讲AI <span className="hl">Blog</span></h1>
        <p className="lede">Practical AI tips for accountants from 老周, the Reels and posts from our 老周讲AI page. In Mandarin.</p>
        <div style={{ marginTop: 22 }}><Follow small /></div>
      </div>
      <section style={{ paddingTop: 30 }}>
        <div className="wrap">
          {posts.length === 0 ? <p>No posts yet.</p> : (
            <div className="posts" style={{ marginTop: 0 }}>
              {posts.map(p => <div key={p.id} style={{ display: 'flex' }}><PostCard p={p} /></div>)}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
