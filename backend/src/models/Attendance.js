import mongoose from 'mongoose'

const attendanceSchema = new mongoose.Schema({
  studentName: { type: String, required: true, trim: true },
  studentId: { type: String, required: true, trim: true, index: true },
  className: { type: String, required: true, trim: true },
  date: { type: Date, required: true, default: Date.now, index: true },
  status: { type: String, enum: ['present', 'absent', 'late'], required: true },
  checkInTime: { type: Date, default: null },
}, { timestamps: true })

attendanceSchema.index({ studentId: 1, date: 1 }, { unique: true })

export default mongoose.model('Attendance', attendanceSchema)
