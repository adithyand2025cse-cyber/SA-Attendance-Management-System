export default function StatCard({ icon: Icon, label, value, note, change, tone = 'blue', positive = true }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={19} strokeWidth={1.9} /></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-footer"><span className={positive ? 'trend-up' : 'trend-down'}>{change}</span><span>{note}</span></div></article>
}
