import { useReports } from '../context/ReportsContext';
import { FiFileText, FiImage, FiMapPin, FiClock } from 'react-icons/fi';

const statusMap = {
  Pending: 'warning',
  'In Progress': 'info',
  Assigned: 'info',
  Resolved: 'success',
  Rejected: 'danger',
};

export default function MyReports() {
  const { reports } = useReports();

  return (
    <div>
      <div className="page-header animate-in">
        <h2>My Reports</h2>
        <p>Track and manage all your submitted waste reports</p>
      </div>

      <div className="stats-grid" style={{ marginBottom: 28 }}>
        <div className="stat-card animate-in delay-1">
          <div className="stat-icon green"><FiFileText /></div>
          <div className="stat-value">{reports.length}</div>
          <div className="stat-label">Total Reports</div>
        </div>
        <div className="stat-card animate-in delay-2">
          <div className="stat-icon yellow"><FiClock /></div>
          <div className="stat-value">{reports.filter(r => r.status === 'Pending' || r.status === 'In Progress').length}</div>
          <div className="stat-label">In Progress</div>
        </div>
        <div className="stat-card animate-in delay-3">
          <div className="stat-icon blue"><FiFileText /></div>
          <div className="stat-value">{reports.filter(r => r.status === 'Resolved').length}</div>
          <div className="stat-label">Resolved</div>
        </div>
      </div>

      <div className="card animate-in delay-2">
        <div className="card-title">
          All Reports
          <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 400 }}>{reports.length} total</span>
        </div>
        {reports.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
            <FiFileText size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
            <p>No reports yet. Submit your first report!</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Severity</th>
                  <th>Location</th>
                  <th>Images</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.id}>
                    <td style={{ fontWeight: 600, color: 'var(--accent-light)' }}>#{String(r.id).slice(-4)}</td>
                    <td>{r.date}</td>
                    <td style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{r.type}</td>
                    <td>{r.severity}</td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <FiMapPin size={12} style={{ color: 'var(--accent)' }} />
                        {r.location.length > 22 ? r.location.slice(0, 22) + '…' : r.location}
                      </span>
                    </td>
                    <td>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <FiImage size={12} /> {r.images}
                      </span>
                    </td>
                    <td><span className={`badge ${statusMap[r.status] || 'info'}`}>{r.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
