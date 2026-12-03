import { CalendarDays, ChartNoAxesCombined, ClipboardCheck, LayoutDashboard, Settings, Users } from 'lucide-react'

const links = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Attendance', icon: ClipboardCheck },
  { label: 'Students', icon: Users },
  { label: 'Timetable', icon: CalendarDays },
  { label: 'Reports', icon: ChartNoAxesCombined },
  { label: 'Settings', icon: Settings },
]

export default function Sidebar({ currentPage, onNavigate }) {
  return <aside className="sidebar"><nav className="side-nav" aria-label="Main navigation">
    {links.map(({ label, icon: Icon }) => <button
      className={`nav-link ${currentPage === label ? 'active' : ''}`}
      type="button"
      aria-current={currentPage === label ? 'page' : undefined}
      onClick={() => onNavigate(label)}
      key={label}
    ><Icon size={19} strokeWidth={1.8} /><span>{label}</span></button>)}
  </nav></aside>
}
