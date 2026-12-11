
import { useEffect, useState } from 'react'

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'

export function useEvidenceReels({ player, stage }) {
  const [clips, setClips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadClips() {
      setLoading(true)
      setError(null)

      try {
        const params = new URLSearchParams()

        if (player && player !== 'all') {
          params.set('player', player)
        }

        if (stage && stage !== 'all') {
          params.set('stage', stage)
        }

        const query = params.toString()
        const endpoint = `${API_URL}/api/v2/reels${query ? `?${query}` : ''}`

        const response = await fetch(endpoint, {
          signal: controller.signal,
          headers: {
            Accept: 'application/json',
          },
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const payload = await response.json()

        if (!Array.isArray(payload.data)) {
          throw new TypeError('Invalid evidence reels response')
        }

        setClips(payload.data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadClips()

    return () => {
      controller.abort()
    }
  }, [player, stage])

  return { clips, loading, error }
}
