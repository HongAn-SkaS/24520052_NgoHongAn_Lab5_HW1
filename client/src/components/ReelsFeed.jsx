
import { useEffect, useRef } from 'react'
import { evidenceClips } from '../data/evidenceClips.js'
import './ReelsFeed.css'
import { RecoilTelemetryHud } from './RecoilTelemetryHud.jsx'

export function ReelsFeed({ clips = evidenceClips }) {
  const videoRefs = useRef(new Map())

  useEffect(() => {
    const videos = [...videoRefs.current.values()]

    if (!('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target

          if (entry.isIntersecting && entry.intersectionRatio >= 0.75) {
            video.play().catch(() => {
              // Autoplay may be blocked by the browser.
            })
          } else {
            video.pause()
          }
        })
      },
      {
        threshold: [0, 0.75, 1],
      },
    )

    videos.forEach((video) => observer.observe(video))

    return () => {
      observer.disconnect()
      videos.forEach((video) => video.pause())
    }
  }, [clips])

  return (
    <main className="reels-feed">
      <section
        className="reels-feed__list"
        aria-label="Evidence reels"
      >
        {clips.map((clip) => (
          <article
            className="reel-card"
            key={clip._id}
          >
            <figure className="reel-card__media">
              <video
                ref={(node) => {
                  if (node) {
                    videoRefs.current.set(clip._id, node)
                  } else {
                    videoRefs.current.delete(clip._id)
                  }
                }}
                className="reel-card__video"
                src={clip.videoUrl}
                poster={clip.thumbnailUrl}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={clip.title}
              />

              <figcaption className="reel-card__caption">
                <p className="reel-card__eyebrow">
                  {clip.tournamentStage}
                </p>

                <h2>{clip.title}</h2>

                <p>
                  Player: <strong>{clip.playerTag}</strong>
                </p>
              </figcaption>
            </figure>
            {clip.telemetry && (
  <RecoilTelemetryHud
    telemetry={clip.telemetry}
    zone={clip.zone}
  />
)}
          </article>
        ))}
      </section>
    </main>
  )
}
