import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { connectDatabase } from './config/db.js'
import attendanceRoutes from './routes/attendanceRoutes.js'
import { errorHandler } from './middleware/errorHandler.js'

const app = express()
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '1mb' }))
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api/attendance', attendanceRoutes)
app.use(errorHandler)

const port = Number(process.env.PORT) || 5000
connectDatabase()
  .then(() => app.listen(port, () => console.log(`Attendance API listening on port ${port}`)))
  .catch((error) => {
    console.error('Unable to start the API:', error.message)
    process.exitCode = 1
  })
