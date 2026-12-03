import { useState } from 'react'
import { Menu, Search } from 'lucide-react'
import Sidebar from './components/Sidebar.jsx'
import Login from './pages/Login.jsx'

const pageDetails = {
  Overview: { description: 'A quick look at attendance activity.' },
  Attendance: { description: 'View and manage daily attendance.' },
  Students: { description: 'Browse and manage student records.' },
  Timetable: { description: 'View class schedules.' },
  Reports: { description: 'Review attendance summaries and reports.' },
  Settings: { description: 'Manage your attendance system preferences.' },
}

function PageContent({ page }) {
  if (page === 'Attendance') return <section className="content-card"><div className="card-title-row"><h2>Today’s attendance</h2><button className="plain-button" type="button">＋ Mark attendance</button></div><p className="empty-state">Attendance records will appear here.</p></section>
  if (page === 'Students') return <section className="content-card"><div className="card-title-row"><h2>Students</h2><button className="plain-button" type="button">＋ Add student</button></div><p className="empty-state">Student records will appear here.</p></section>
  if (page === 'Timetable') return <section className="content-card"><h2>Class timetable</h2><p className="empty-state">Your class schedules will appear here.</p></section>
  if (page === 'Reports') return <section className="content-card"><h2>Attendance reports</h2><p className="empty-state">Attendance reports will appear here.</p></section>
  if (page === 'Settings') return <section className="content-card"><h2>Settings</h2><p className="empty-state">System preferences will appear here.</p></section>
  return <section className="welcome-card"><div className="welcome-mark">{new Date().getDate()}</div><div><h2>Welcome</h2><p>Choose a page from the left menu to get started.</p></div></section>
}

export default function App() {
  const [signedIn, setSignedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState('Overview')
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = (page) => { setCurrentPage(page); setMenuOpen(false) }

  if (!signedIn) return <Login onSignIn={() => setSignedIn(true)} />

  return <div className="app-shell">
    <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={19} /></button>
    <div className={menuOpen ? 'sidebar-wrap open' : 'sidebar-wrap'}><Sidebar currentPage={currentPage} onNavigate={navigate} /></div>
    <main className="main-content">
      <header className="topbar"><div className="top-page-name">{currentPage}</div><label className="search-box"><Search size={17} /><input aria-label="Search" placeholder="Search..." /></label></header>
      <div className="page-body"><div className="page-heading"><div><h1>{currentPage}</h1><p>{pageDetails[currentPage].description}</p></div></div><PageContent page={currentPage} /></div>
    </main>
  </div>
}
