
import 'dotenv/config'
import mongoose from 'mongoose'
import { EvidenceReel } from '../models/EvidenceReel.js'

const demoReels = [
  {
    title: '[DEMO] Himass - Group Stage',
    playerTag: 'Himass',
    tournamentStage: 'Group Stage',
    videoUrl: process.env.DEMO_VIDEO_URL || 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    telemetry: {
      fps: 60,
      verticalRecoilDeg: 1.2,
      syncOffsetMs: 8,
    },
    zone: 'Erangel',
    endorsements: 0,
  },
  {
    title: '[DEMO] TanVuu - Semi-Final',
    playerTag: 'TanVuu',
    tournamentStage: 'Semi-Final',
    videoUrl: process.env.DEMO_VIDEO_URL || 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    telemetry: {
      fps: 58,
      verticalRecoilDeg: 2.4,
      syncOffsetMs: 24,
    },
    zone: 'Miramar',
    endorsements: 0,
  },
  {
    title: '[DEMO] Himass - Grand Final',
    playerTag: 'Himass',
    tournamentStage: 'Grand Final',
    videoUrl: process.env.DEMO_VIDEO_URL || 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    telemetry: {
      fps: 52,
      verticalRecoilDeg: 3.1,
      syncOffsetMs: 65,
    },
    zone: 'Erangel',
    endorsements: 0,
  },
]

async function seed() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is not configured')
  }

  await mongoose.connect(process.env.MONGODB_URI)

  for (const reel of demoReels) {
    await EvidenceReel.findOneAndUpdate(
      { title: reel.title },
      { $setOnInsert: reel },
      { upsert: true, new: true, runValidators: true },
    )
  }

  console.info(`Seeded ${demoReels.length} demo reels`)
}

try {
  await seed()
} catch (error) {
  console.error('Seed failed:', error)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
