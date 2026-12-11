import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import mongoose from 'mongoose'

const app = express()
const PORT = Number(process.env.PORT) || 5000

app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
}))
app.use(express.json({ limit: '10kb' }))

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'telemetry-reels-api',
    database: mongoose.connection.readyState === 1
      ? 'connected'
      : 'disconnected',
  })
})

async function startServer() {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI)
      console.info('MongoDB connected')
    } else {
      console.warn('MONGODB_URI is not configured')
    }

    app.listen(PORT, () => {
      console.info(`API server running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error)
    process.exitCode = 1
  }
}

startServer()