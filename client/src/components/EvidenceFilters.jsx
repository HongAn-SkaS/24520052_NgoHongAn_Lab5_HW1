
import { useId } from 'react'
import {
  PLAYER_TAGS,
  TOURNAMENT_STAGES,
} from '../contracts/evidence.js'
import './EvidenceFilters.css'

export function EvidenceFilters({
  player,
  stage,
  onPlayerChange,
  onStageChange,
}) {
  const playerId = useId()
  const stageId = useId()

  return (
    <section
      className="evidence-filters"
      aria-label="Evidence filters"
    >
      <label htmlFor={playerId}>Player</label>
      <select
        id={playerId}
        value={player}
        onChange={(event) => onPlayerChange(event.target.value)}
      >
        <option value="all">All players</option>
        <option value={PLAYER_TAGS.HIMASS}>Himass</option>
        <option value={PLAYER_TAGS.TANVUU}>TanVuu</option>
      </select>

      <label htmlFor={stageId}>Tournament stage</label>
      <select
        id={stageId}
        value={stage}
        onChange={(event) => onStageChange(event.target.value)}
      >
        <option value="all">All stages</option>
        <option value={TOURNAMENT_STAGES.GROUP_STAGE}>
          Group Stage
        </option>
        <option value={TOURNAMENT_STAGES.SEMI_FINAL}>
          Semi-Final
        </option>
        <option value={TOURNAMENT_STAGES.GRAND_FINAL}>
          Grand Final
        </option>
      </select>
    </section>
  )
}
