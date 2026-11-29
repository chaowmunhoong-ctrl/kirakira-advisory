// Blog posts = the Reels and single picture posts on the 老周讲AI Facebook page (no carousels).
// Live: read straight from Facebook (like the August blog), refreshed every 5 minutes, when the Vercel
// environment variables FB_PAGE_ID and FB_PAGE_TOKEN are set. Otherwise (or if Facebook fails) the saved
// copy in posts.json is used (kept fresh by blog-sync.js on the PC).
import saved from './posts.json'

export type Post = { id: string; date: string; caption: string; image: string; link: string; kind: string; videoId?: string }

export const REVALIDATE = 300

const byDate = (a: Post, b: Post) => b.date.localeCompare(a.date)

async function fromFacebook(): Promise<Post[] | null> {
  const page = process.env.FB_PAGE_ID, token = process.env.FB_PAGE_TOKEN
  if (!page || !token) return null
  try {
    const url = `https://graph.facebook.com/v27.0/${page}/posts?fields=id,created_time,message,full_picture,permalink_url,attachments{media_type,type,target}&limit=50&access_token=${encodeURIComponent(token)}`
    const j = await (await fetch(url, { next: { revalidate: REVALIDATE } })).json()
    if (!j.data) return null
    const out: Post[] = []
    for (const p of j.data) {
      if (!p.message) continue
      const att = p.attachments?.data?.[0] || {}
      const kind = att.media_type || att.type || 'photo'
      if (kind === 'album') continue
      out.push({ id: String(p.id).split('_')[1], date: p.created_time, caption: p.message, image: p.full_picture || '', link: p.permalink_url, kind, videoId: kind === 'video' ? att.target?.id : undefined })
    }
    return out
  } catch {
    return null
  }
}

export async function getPosts(): Promise<Post[]> {
  const live = await fromFacebook()
  return (live && live.length ? live : (saved as Post[])).slice().sort(byDate)
}

export const savedPosts: Post[] = (saved as Post[]).slice().sort(byDate)

// Lines without hashtags
function lines(caption: string) {
  return caption.split('\n').map(l => l.trim()).filter(l => l && !/^#/.test(l))
}
export function title(p: Post) {
  return lines(p.caption)[0] || ''
}
export function excerpt(p: Post, max = 70) {
  const body = lines(p.caption).slice(1).filter(l => !/WhatsApp|网站/i.test(l)).join(' ')
  return body.length > max ? body.slice(0, max) + '…' : body
}
export function body(p: Post) {
  const all = p.caption.split('\n')
  const first = all.findIndex(l => l.trim())
  return all.slice(first + 1).join('\n').trim()
}
export function kindLabel(p: Post) {
  return p.kind === 'video' ? 'Reel' : p.kind === 'album' ? 'Carousel' : 'Post'
}
export function niceDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' })
}
