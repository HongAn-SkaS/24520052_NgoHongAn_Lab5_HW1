
import { createHash } from 'node:crypto'
import express from 'express'
import mongoose from 'mongoose'
import { EvidenceReel } from '../models/EvidenceReel.js'
import { AppealSignature } from '../models/AppealSignature.js'
import { requireAuthenticatedUser } from '../middleware/requireAuthenticatedUser.js'

const router = express.Router()

const ALLOWED_PLAYERS = ['Himass', 'TanVuu']
const ALLOWED_STAGES = [
  'Group Stage',
  'Semi-Final',
  'Grand Final',
]

router.get('/', async (req, res, next) => {
  try {
    const { player, stage } = req.query
    const filter = {}

    if (player && player !== 'all') {
      if (!ALLOWED_PLAYERS.includes(player)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid player filter',
        })
      }

      filter.playerTag = player
    }

    if (stage && stage !== 'all') {
      if (!ALLOWED_STAGES.includes(stage)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid tournament stage filter',
        })
      }

      filter.tournamentStage = stage
    }

    const reels = await EvidenceReel.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .limit(100)
      .lean()

    return res.status(200).json({
      success: true,
      data: reels,
    })
  } catch (error) {
    next(error)
  }
})

async function createSignature(req, res, next) {
  const { id } = req.params

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid reel ID',
    })
  }

  const uid = req.user?.uid

  if (!uid) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required',
    })
  }

  const voterHash = createHash('sha256')
    .update(`${req.ip}${uid}`)
    .digest('hex')

  let session

  try {
    session = await mongoose.startSession()

    let updatedReel

    await session.withTransaction(async () => {
      const reel = await EvidenceReel.findById(id)
        .session(session)

      if (!reel) {
        const error = new Error('Evidence reel not found')
        error.status = 404
        throw error
      }

      await AppealSignature.create(
        [{ reelId: reel._id, voterHash }],
        { session },
      )

      updatedReel = await EvidenceReel.findByIdAndUpdate(
        reel._id,
        { $inc: { endorsements: 1 } },
        { new: true, session, runValidators: true },
      )

      if (!updatedReel) {
        const error = new Error('Evidence reel not found')
        error.status = 404
        throw error
      }
    })

    return res.status(201).json({
      success: true,
      message: 'Signature recorded',
      data: {
        reelId: updatedReel._id,
        endorsements: updatedReel.endorsements,
      },
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'Looted Out: this user has already signed',
      })
    }

    if (error.status) {
      return res.status(error.status).json({
        success: false,
        message: error.message,
      })
    }

    next(error)
  } finally {
    await session?.endSession()
  }
}

router.post(
  '/:id/signatures',
  requireAuthenticatedUser,
  createSignature,
)

router.patch(
  '/:id/endorse',
  requireAuthenticatedUser,
  createSignature,
)

export default router
