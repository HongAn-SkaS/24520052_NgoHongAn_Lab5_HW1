
import { useMemo } from 'react'
import {
  getTelemetryStatus,
  TELEMETRY_STATUS,
} from '../contracts/evidence.js'
import './RecoilTelemetryHud.css'

const REGIONAL_BASELINES = Object.freeze({
  'VN-NORTH': 12,
  'VN-SOUTH': 11,
  'VN-CENTRAL': 10,
})

function getRegionalVariance(verticalRecoilDeg, zone) {
  const baseline = REGIONAL_BASELINES[zone]

  if (!Number.isFinite(baseline)) {
    return null
  }

  return verticalRecoilDeg - baseline
}

function formatSigned(value, digits = 2) {
  if (!Number.isFinite(value)) {
    return 'N/A'
  }

  return `${value > 0 ? '+' : ''}${value.toFixed(digits)}`
}

export function RecoilTelemetryHud({ telemetry, zone }) {
  const status = getTelemetryStatus(telemetry.fps)

  const regionalVariance = useMemo(
    () => getRegionalVariance(telemetry.verticalRecoilDeg, zone),
    [telemetry.verticalRecoilDeg, zone],
  )

  const statusLabel = {
    [TELEMETRY_STATUS.NOMINAL]: 'Nominal',
    [TELEMETRY_STATUS.MARGINAL]: 'Marginal',
    [TELEMETRY_STATUS.DESYNC]: 'Desync',
  }[status]

  return (
    <section
      className="telemetry-hud"
      aria-label="Recoil telemetry"
    >
      <header className="telemetry-hud__header">
        <p className="telemetry-hud__eyebrow">
          LIVE TELEMETRY
        </p>

        <span
          className={`telemetry-hud__status telemetry-hud__status--${status.toLowerCase()}`}
          role="status"
        >
          {statusLabel}
        </span>
      </header>

      <dl className="telemetry-hud__metrics">
        <div className="telemetry-hud__metric">
          <dt>Frame rate</dt>
          <dd>{telemetry.fps.toFixed(1)} FPS</dd>
        </div>

        <div className="telemetry-hud__metric">
          <dt>Vertical recoil</dt>
          <dd>{formatSigned(telemetry.verticalRecoilDeg)}°</dd>
        </div>

        <div className="telemetry-hud__metric">
          <dt>Sync offset</dt>
          <dd>{formatSigned(telemetry.syncOffsetMs, 1)} ms</dd>
        </div>

        <div className="telemetry-hud__metric">
          <dt>Regional variance</dt>
          <dd>
            {regionalVariance === null
              ? 'N/A'
              : `${formatSigned(regionalVariance)}°`}
          </dd>
        </div>
      </dl>
    </section>
  )
}
