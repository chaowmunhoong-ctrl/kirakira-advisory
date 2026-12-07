import { L } from './Lang'

// Kira intro video (Jeffrey 7 Dec 2026: "Use the introduction reel rather than do that diagram"). Replaces the step diagram.
// Poster = the video's cover, nothing loads until play (preload none), sound on play, plays inline on phones.
// English subtitles are burned into the video.
export default function IntroVideo() {
  return (
    <div className="introvid">
      <video src="/video/kira-intro.mp4" poster="/video/kira-intro-poster.jpg" controls preload="none" playsInline
        aria-label="Kirakira introduction video, 89 seconds" />
      <p className="cap"><L zh="89 秒介绍影片（英文，附字幕）。点击播放，有声音。" en="89-second introduction. Tap to play, with sound." /></p>
    </div>
  )
}
