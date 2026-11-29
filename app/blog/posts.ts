// Blog posts = the posts on the 老周讲AI Facebook page.
// Refresh with: node claude-workspace/kirakira/fb-content/export-blog.js <this site folder>
import data from './posts.json'

export type Post = { id: string; date: string; caption: string; image: string; link: string; kind: string }

export const posts: Post[] = (data as Post[]).slice().sort((a, b) => b.date.localeCompare(a.date))

// Lines without hashtags or the WhatsApp line
function lines(caption: string) {
  return caption.split('\n').map(l => l.trim()).filter(l => l && !/^#/.test(l))
}
export function title(p: Post) {
  return lines(p.caption)[0] || ''
}
export function excerpt(p: Post, max = 70) {
  const body = lines(p.caption).slice(1).filter(l => !/WhatsApp/i.test(l)).join(' ')
  return body.length > max ? body.slice(0, max) + '…' : body
}
export function body(p: Post) {
  // Whole caption minus the first line (shown as the title)
  const all = p.caption.split('\n')
  const first = all.findIndex(l => l.trim())
  return all.slice(first + 1).join('\n').trim()
}
export function kindLabel(p: Post) {
  return p.kind === 'video' ? 'Reel' : p.kind === 'album' ? 'Carousel' : 'Post'
}
export function niceDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' })
}
