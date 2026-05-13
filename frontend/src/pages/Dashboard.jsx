import { FiTruck, FiTrash2, FiUsers, FiTrendingUp, FiArrowUp, FiArrowDown } from 'react-icons/fi';

const stats = [
  { icon: <FiTrash2 />, color: 'green', value: '2,847', label: 'Total Reports', change: '+12.5%', up: true },
  { icon: <FiTruck />, color: 'blue', value: '1,923', label: 'Pickups Completed', change: '+8.2%', up: true },
  { icon: <FiUsers />, color: 'yellow', value: '15,241', label: 'Active Users', change: '+23.1%', up: true },
  { icon: <FiTrendingUp />, color: 'red', value: '94.2%', label: 'Recycling Rate', change: '-1.3%', up: false },
];

const chartData = [
  { label: 'Mon', h: 60 }, { label: 'Tue', h: 80 }, { label: 'Wed', h: 45 },
  { label: 'Thu', h: 90 }, { label: 'Fri', h: 70 }, { label: 'Sat', h: 55 }, { label: 'Sun', h: 35 },
];

const activities = [
  { type: 'success', text: '<strong>Pickup #2847</strong> completed at Sector 15', time: '2 min ago' },
  { type: 'warning', text: '<strong>New report</strong> — Overflowing bin at MG Road', time: '15 min ago' },
  { type: 'info', text: '<strong>Route optimized</strong> for Zone B trucks', time: '1 hr ago' },
  { type: 'danger', text: '<strong>Alert:</strong> Bin #124 sensor malfunction', time: '2 hr ago' },
  { type: 'success', text: '<strong>User milestone</strong> — 500 eco-points earned', time: '3 hr ago' },
];

const wasteCategories = [
  { name: 'Organic', pct: 42, color: '#10b981', bg: 'rgba(16,185,129,0.15)' },
  { name: 'Plastic', pct: 28, color: '#3b82f6', bg: 'rgba(59,130,246,0.15)' },
  { name: 'Paper', pct: 18, color: '#f59e0b', bg: 'rgba(245,158,11,0.15)' },
  { name: 'Glass', pct: 8, color: '#8b5cf6', bg: 'rgba(139,92,246,0.15)' },
  { name: 'Metal', pct: 4, color: '#ef4444', bg: 'rgba(239,68,68,0.15)' },
];

const circumference = 2 * Math.PI * 62;

export default function Dashboard() {
  return (
    <div>
      <div className="page-header animate-in">
        <h2>Dashboard</h2>
        <p>Monitor waste management across your city in real-time</p>
      </div>

      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className={`stat-card animate-in delay-${i + 1}`}>
            <div className={`stat-icon ${s.color}`}>{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-change ${s.up ? 'up' : 'down'}`}>
              {s.up ? <FiArrowUp /> : <FiArrowDown />} {s.change} from last month
            </div>
          </div>
        ))}
      </div>

      <div className="content-grid">
        <div className="card animate-in delay-2">
          <div className="card-title">
            Weekly Collection Overview
            <button className="btn btn-outline btn-sm">View All</button>
          </div>
          <div className="chart-area">
            {chartData.map((d, i) => (
              <div key={i} className="chart-bar" style={{ height: `${d.h}%` }} data-label={d.label} />
            ))}
          </div>
        </div>
        <div className="card animate-in delay-3">
          <div className="card-title">Recent Activity</div>
          <div className="activity-list">
            {activities.map((a, i) => (
              <div key={i} className="activity-item">
                <div className={`activity-dot ${a.type}`} />
                <div className="activity-text" dangerouslySetInnerHTML={{ __html: a.text }} />
                <div className="activity-time">{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="content-grid-equal">
        <div className="card animate-in delay-3">
          <div className="card-title">Eco Score</div>
          <div className="eco-ring">
            <svg viewBox="0 0 140 140">
              <defs>
                <linearGradient id="ecoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <circle className="bg" cx="70" cy="70" r="62" />
              <circle
                className="progress"
                cx="70" cy="70" r="62"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - 0.78)}
              />
            </svg>
            <div className="score">
              <div className="value">78</div>
              <div className="label">out of 100</div>
            </div>
          </div>
          <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>
            Great progress! You're in the top 15% of eco-friendly residents.
          </p>
        </div>
        <div className="card animate-in delay-4">
          <div className="card-title">Waste Breakdown</div>
          <div className="waste-categories">
            {wasteCategories.map((c, i) => (
              <div key={i} className="waste-cat-item">
                <div className="waste-cat-icon" style={{ background: c.bg, color: c.color }}>
                  {c.name[0]}
                </div>
                <div className="waste-cat-info">
                  <div className="name">{c.name}</div>
                  <div className="waste-cat-bar">
                    <div className="fill" style={{ width: `${c.pct}%`, background: c.color }} />
                  </div>
                </div>
                <div className="waste-cat-percent">{c.pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
