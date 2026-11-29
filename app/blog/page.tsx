import type { Metadata } from 'next'
import PostCard from '../components/PostCard'
import { posts } from './posts'

export const metadata: Metadata = {
  title: 'Blog | 老周讲AI | Kirakira Advisory',
  description: '老周讲AI: practical AI and automation tips for accountants, in Mandarin.',
}

export default function Blog() {
  return (
    <>
      <div className="wrap page-head">
        <div className="kicker"><span>老周讲AI</span><span>{posts.length} posts</span></div>
        <h1>老周讲AI <span className="hl">Blog</span></h1>
        <p className="lede">Practical AI tips for accountants, the same posts as our Facebook page. In Mandarin.</p>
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
