export const PLAYER_TAGS = Object.freeze({
  HIMASS: 'Himass',
  TANVUU: 'TanVuu',
})

export const TOURNAMENT_STAGES = Object.freeze({
  GROUP_STAGE: 'Group Stage',
  SEMI_FINAL: 'Semi-Final',
  GRAND_FINAL: 'Grand Final',
})

export const TELEMETRY_STATUS = Object.freeze({
  NOMINAL: 'NOMINAL',
  MARGINAL: 'MARGINAL',
  DESYNC: 'DESYNC',
})

export function getTelemetryStatus(fps) {
  if (!Number.isFinite(fps)) {
    throw new TypeError('FPS must be a finite number')
  }

  if (fps >= 59.4) return TELEMETRY_STATUS.NOMINAL
  if (fps >= 55) return TELEMETRY_STATUS.MARGINAL

  return TELEMETRY_STATUS.DESYNC
}

export function validateTelemetry(telemetry) {
  const fields = ['fps', 'verticalRecoilDeg', 'syncOffsetMs']

  return fields.every(
    (field) => Number.isFinite(telemetry?.[field]),
  )
}