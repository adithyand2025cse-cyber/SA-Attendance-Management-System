const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export async function getAttendanceSummary() {
  const response = await fetch(`${API_URL}/attendance/summary`)
  if (!response.ok) throw new Error('Could not load attendance summary')
  return response.json()
}
