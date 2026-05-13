import { FiTrendingUp } from 'react-icons/fi';

const zones = [
  { name: 'Zone A — Sector 12-18', collected: '12.4 tons', efficiency: 96, bins: 84, status: 'success' },
  { name: 'Zone B — Sector 1-8', collected: '9.8 tons', efficiency: 89, bins: 62, status: 'success' },
  { name: 'Zone C — Sector 19-25', collected: '7.2 tons', efficiency: 74, bins: 45, status: 'warning' },
  { name: 'Zone D — Industrial', collected: '15.1 tons', efficiency: 92, bins: 38, status: 'success' },
  { name: 'Zone E — Market Area', collected: '11.3 tons', efficiency: 68, bins: 71, status: 'danger' },
];

const monthly = [
  { month: 'Jan', val: 45 }, { month: 'Feb', val: 52 }, { month: 'Mar', val: 61 },
  { month: 'Apr', val: 58 }, { month: 'May', val: 72 }, { month: 'Jun', val: 68 },
  { month: 'Jul', val: 79 }, { month: 'Aug', val: 85 }, { month: 'Sep', val: 78 },
  { month: 'Oct', val: 91 }, { month: 'Nov', val: 88 }, { month: 'Dec', val: 95 },
];

export default function Analytics() {
  return (
    <div>
      <div className="page-header animate-in">
        <h2>Analytics</h2>
        <p>Insights and trends for waste management performance</p>
      </div>

      <div className="card animate-in delay-1" style={{ marginBottom: 24 }}>
        <div className="card-title">
          <span><FiTrendingUp style={{ marginRight: 8 }} />Monthly Collection Trend (tons)</span>
          <button className="btn btn-outline btn-sm">Export</button>
        </div>
        <div className="chart-area" style={{ height: 280 }}>
          {monthly.map((d, i) => (
            <div key={i} className="chart-bar" style={{ height: `${d.val}%` }} data-label={d.month} />
          ))}
        </div>
      </div>

      <div className="card animate-in delay-2">
        <div className="card-title">Zone Performance</div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Zone</th>
                <th>Collected</th>
                <th>Bins</th>
                <th>Efficiency</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {zones.map((z, i) => (
                <tr key={i}>
                  <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{z.name}</td>
                  <td>{z.collected}</td>
                  <td>{z.bins}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ flex: 1, height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3, overflow: 'hidden', maxWidth: 100 }}>
                        <div style={{ width: `${z.efficiency}%`, height: '100%', borderRadius: 3, background: z.efficiency > 85 ? '#10b981' : z.efficiency > 70 ? '#f59e0b' : '#ef4444' }} />
                      </div>
                      <span>{z.efficiency}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${z.status}`}>{z.efficiency > 85 ? 'Excellent' : z.efficiency > 70 ? 'Good' : 'Needs Attention'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
