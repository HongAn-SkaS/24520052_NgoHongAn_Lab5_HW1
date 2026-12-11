
import { useEvidenceReels } from './hooks/useEvidenceReels.js'
import { ReelsFeed } from './components/ReelsFeed.jsx'
import './App.css'
function App() {
  const { clips, loading, error } = useEvidenceReels({
    player: 'all',
    stage: 'all',
  })

  if (loading) {
    return (
      <main className="app-state" aria-busy="true">
        <p role="status">Loading evidence reels...</p>
      </main>
    )
  }

  if (error) {
    return (
      <main className="app-state">
        <h1>Evidence feed unavailable</h1>
        <p role="alert">{error}</p>
        <p>Check the API server and database connection.</p>
      </main>
    )
  }

  return <ReelsFeed clips={clips} />
}

export default App
