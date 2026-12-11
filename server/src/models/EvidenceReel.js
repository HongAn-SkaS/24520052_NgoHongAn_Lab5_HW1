import mongoose from 'mongoose'

const telemetrySchema = new mongoose.Schema({
  fps: {
    type: Number,
    required: true,
    min: 0,
  },
  verticalRecoilDeg: {
    type: Number,
    required: true,
  },
  syncOffsetMs: {
    type: Number,
    required: true,
  },
}, { _id: false })

const evidenceReelSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  playerTag: {
    type: String,
    required: true,
    enum: ['Himass', 'TanVuu'],
  },
  tournamentStage: {
    type: String,
    required: true,
  },
  videoUrl: {
    type: String,
    required: true,
  },
  telemetry: {
    type: telemetrySchema,
    required: true,
  },
  zone: {
    type: String,
    required: true,
  },
  endorsements: {
    type: Number,
    default: 0,
    min: 0,
  },
}, {
  timestamps: true,
})

evidenceReelSchema.index({
  createdAt: -1,
  endorsements: -1,
})

export const EvidenceReel = mongoose.model(
  'EvidenceReel',
  evidenceReelSchema,
)