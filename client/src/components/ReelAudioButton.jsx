
import { useState } from 'react'

export function ReelAudioButton({ getVideo }) {
  const [muted, setMuted] = useState(true)

  function toggleAudio() {
    const video = getVideo()

    if (!video) return

    const nextMuted = !muted
    video.muted = nextMuted
    setMuted(nextMuted)
  }

  return (
    <button
      className="reel-audio-button"
      type="button"
      onClick={toggleAudio}
      aria-label={muted ? 'Unmute video' : 'Mute video'}
      aria-pressed={!muted}
    >
      {muted ? 'Unmute' : 'Mute'}
    </button>
  )
}
