import { describe, expect, it } from 'vitest'
import {
  getTelemetryStatus,
  validateTelemetry,
} from './evidence.js'

describe('getTelemetryStatus', () => {
  it('returns NOMINAL at 60 FPS', () => {
    expect(getTelemetryStatus(60)).toBe('NOMINAL')
  })

  it('returns NOMINAL at the lower threshold', () => {
    expect(getTelemetryStatus(59.4)).toBe('NOMINAL')
  })

  it('returns MARGINAL below 59.4 FPS', () => {
    expect(getTelemetryStatus(58)).toBe('MARGINAL')
  })

  it('returns DESYNC below 55 FPS', () => {
    expect(getTelemetryStatus(54.9)).toBe('DESYNC')
  })

  it('rejects invalid FPS', () => {
    expect(() => getTelemetryStatus(Number.NaN)).toThrow()
  })
})

describe('validateTelemetry', () => {
  it('accepts valid telemetry metrics', () => {
    expect(validateTelemetry({
      fps: 60,
      verticalRecoilDeg: 14.2,
      syncOffsetMs: 0,
    })).toBe(true)
  })

  it('rejects missing or invalid metrics', () => {
    expect(validateTelemetry({
      fps: 60,
      verticalRecoilDeg: Number.NaN,
      syncOffsetMs: 0,
    })).toBe(false)
  })
})