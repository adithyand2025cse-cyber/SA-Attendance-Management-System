import Attendance from '../models/Attendance.js'

export async function getSummary(_req, res, next) {
  try {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    const end = new Date(start)
    end.setDate(end.getDate() + 1)
    const [total, counts] = await Promise.all([
      Attendance.countDocuments({ date: { $gte: start, $lt: end } }),
      Attendance.aggregate([
        { $match: { date: { $gte: start, $lt: end } } },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),
    ])
    const byStatus = Object.fromEntries(counts.map(({ _id, count }) => [_id, count]))
    res.json({ date: start.toISOString().slice(0, 10), total, present: byStatus.present || 0, absent: byStatus.absent || 0, late: byStatus.late || 0 })
  } catch (error) { next(error) }
}

export async function listAttendance(req, res, next) {
  try {
    const limit = Math.min(Number(req.query.limit) || 25, 100)
    const records = await Attendance.find().sort({ date: -1 }).limit(limit).lean()
    res.json(records)
  } catch (error) { next(error) }
}

export async function createAttendance(req, res, next) {
  try {
    const record = await Attendance.create(req.body)
    res.status(201).json(record)
  } catch (error) { next(error) }
}
