
import { useEffect, useMemo, useRef, useState } from 'react'
import { evidenceClips } from '../data/evidenceClips.js'
import { EvidenceFilters } from './EvidenceFilters.jsx'
import { RecoilTelemetryHud } from './RecoilTelemetryHud.jsx'
import './ReelsFeed.css'
import { ReelAudioButton } from './ReelAudioButton.jsx'
import { TelemetryMarquee } from './TelemetryMarquee.jsx'

import './TelemetryMarquee.css'

export function ReelsFeed({ clips = evidenceClips }) {
  const [player, setPlayer] = useState('all')
  const [stage, setStage] = useState('all')
  const videoRefs = useRef(new Map())

  const filteredClips = useMemo(
    () => clips.filter((clip) => {
      const matchesPlayer =
        player === 'all' || clip.playerTag === player

      const matchesStage =
        stage === 'all' || clip.tournamentStage === stage

      return matchesPlayer && matchesStage
    }),
    [clips, player, stage],
  )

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
      { threshold: [0, 0.75, 1] },
    )

    videos.forEach((video) => observer.observe(video))

    return () => {
      observer.disconnect()
      videos.forEach((video) => video.pause())
    }
  }, [filteredClips])

  return (
    <main className="reels-feed">
      <EvidenceFilters
        player={player}
        stage={stage}
        onPlayerChange={setPlayer}
        onStageChange={setStage}
      />

      <p
        className="reels-feed__result-count"
        role="status"
        aria-live="polite"
      >
        {filteredClips.length} evidence clips found
      </p>

      <section
        className="reels-feed__list"
        aria-label="Evidence reels"
      >
        {filteredClips.length === 0 ? (
          <p className="reels-feed__empty">
            No evidence clips match the selected filters.
          </p>
        ) : (
          filteredClips.map((clip) => (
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
                <ReelAudioButton
  getVideo={() => videoRefs.current.get(clip._id)}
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
              <TelemetryMarquee />
            </article>
          ))
        )}
      </section>
    </main>
  )
}
