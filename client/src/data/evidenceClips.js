import {
  PLAYER_TAGS,
  TOURNAMENT_STAGES,
} from '../contracts/evidence.js'

export const evidenceClips = [
  {
    _id: 'evidence-001',
    title: 'Handcam POV — Evidence Clip 001',
    playerTag: PLAYER_TAGS.HIMASS,
    tournamentStage: TOURNAMENT_STAGES.GROUP_STAGE,
    videoUrl: '/videos/evidence-001.mp4',
    thumbnailUrl: '/images/evidence-001.webp',
    recordedAt: '2026-09-23T08:00:00.000Z',
    telemetry: {
      fps: 60,
      verticalRecoilDeg: 14.2,
      syncOffsetMs: 0,
    },
    zone: 'VN-NORTH',
  },
  {
    _id: 'evidence-002',
    title: 'Handcam POV — Evidence Clip 002',
    playerTag: PLAYER_TAGS.TANVUU,
    tournamentStage: TOURNAMENT_STAGES.SEMI_FINAL,
    videoUrl: '/videos/evidence-002.mp4',
    thumbnailUrl: '/images/evidence-002.webp',
    recordedAt: '2026-09-23T09:00:00.000Z',
    telemetry: {
      fps: 58,
      verticalRecoilDeg: 12.8,
      syncOffsetMs: 4,
    },
    zone: 'VN-SOUTH',
  },
  {
    _id: 'evidence-003',
    title: 'Handcam POV — Evidence Clip 003',
    playerTag: PLAYER_TAGS.HIMASS,
    tournamentStage: TOURNAMENT_STAGES.GRAND_FINAL,
    videoUrl: '/videos/evidence-003.mp4',
    thumbnailUrl: '/images/evidence-003.webp',
    recordedAt: '2026-09-23T10:00:00.000Z',
    telemetry: {
      fps: 54.8,
      verticalRecoilDeg: 16.1,
      syncOffsetMs: 42,
    },
    zone: 'VN-NORTH',
  },
]