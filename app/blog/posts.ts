// Blog posts = AI articles on Kira's English Facebook page (Kira is English only from 7 Dec 2026; no carousels).
// Live: read straight from Facebook (like the August blog), refreshed every 5 minutes, when the Vercel
// environment variables FB_PAGE_ID and FB_PAGE_TOKEN are set. Otherwise (or if Facebook fails) the saved
// copy in posts.json is used (kept fresh by blog-sync.js on the PC).
import saved from './posts.json'
// Articles written for the website itself (8 Dec 2026: Kira posts only Reels on Facebook, so blog articles live here).
// Source: claude-workspace kirakira/blog/articles/*.md, built into articles.json by kirakira/blog/build-articles.js.
import articles from './articles.json'

export type Post = { id: string; date: string; caption: string; image: string; link: string; kind: string; videoId?: string; video?: string; poster?: string }

export const REVALIDATE = 300

const byDate = (a: Post, b: Post) => b.date.localeCompare(a.date)

// Old posts still carry the page's former name and the old WhatsApp number. Never show the old name on the
// website (Jeffrey, 6 Dec 2026): it is replaced by "Kira" here, for both the live Facebook feed and posts.json.
// Pictures inside old posts cannot be cleaned this way.
const OLD = '\u8001\u5468' // the old page name, written as escapes so a text search finds no public use
export function cleanCaption(c: string) {
  return c
    .replace(new RegExp('#' + OLD + '(\u8bb2AI)?', 'g'), '')
    .replace(new RegExp('WhatsApp\\s*' + OLD + '\\s*[\uff1a:]\\s*017-338 4916', 'g'), 'WhatsApp\uff1a017-338 4916')
    // Public contact is 017-338 4916 from 8 Dec 2026 (011-7491 6887 only sends outreach): old captions show 017.
    .replace(/011-7491 6887/g, '017-338 4916')
    .replace(new RegExp(OLD + '\u8bb2AI', 'g'), 'Kira')
    .replace(new RegExp(OLD, 'g'), 'Kira')
    .replace(/Lao Zhou/gi, 'Kira')
    .replace(/Kira(?=[\u4e00-\u9fff])/g, 'Kira ')
    .replace(/([\u4e00-\u9fff])Kira/g, '$1 Kira')
    .replace(/[ \t]+$/gm, '')
}
const clean = (p: Post): Post => ({ ...p, caption: cleanCaption(p.caption) })

// Posts from before the rebrand carry the old page name and cartoon INSIDE their pictures, which captions
// cannot fix: they are never shown (Jeffrey, 2026-12-06 "never use the old name"). Same cutoff in export-blog.js.
export const REBRAND_CUTOFF = '2026-12-05'
const current = (p: Post) => p.date >= REBRAND_CUTOFF

// The blog shows ONLY AI articles (Jeffrey, 7 Dec 2026): no news updates, no Reels, no government update posts.
// An AI article is a picture post (not a video / Reel) whose caption carries the tag #AI文章. Same rule in
// export-blog.js and kirakira/OFFER-FACTS.md, so every future AI article on the Chinese page gets that tag.
// Kira is English only from 7 Dec 2026: new AI articles carry the English tag #AIArticle (the old Mandarin tag still counts).
export const AI_TAG = '#AIArticle'
const AI_TAGS = [AI_TAG, '#AI文章']
export const isAiArticle = (p: Post) => !/video|reel/i.test(p.kind) && AI_TAGS.some(t => p.caption.includes(t))

async function fromFacebook(): Promise<Post[] | null> {
  // The English Kira page (Graph id). Fixed here so the blog never reads the old Chinese page; the Vercel
  // FB_PAGE_TOKEN must be the English page's token (until then the saved posts.json copy is used).
  const page = '1544239662095354', token = process.env.FB_PAGE_TOKEN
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
  return [...(live ? live : (saved as Post[])), ...(articles as Post[])].filter(current).filter(isAiArticle).map(clean).sort(byDate)
}

export const savedPosts: Post[] = [...(saved as Post[]), ...(articles as Post[])].filter(current).map(clean).sort(byDate)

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
  return p.kind === 'video' ? 'Reel' : p.kind === 'album' ? 'Carousel' : p.kind === 'article' ? 'Article' : 'Post'
}
export function niceDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' })
}
