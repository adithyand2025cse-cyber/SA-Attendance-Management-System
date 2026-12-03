import { Router } from 'express'
import { createAttendance, getSummary, listAttendance } from '../controllers/attendanceController.js'

const router = Router()
router.get('/summary', getSummary)
router.get('/', listAttendance)
router.post('/', createAttendance)

export default router
