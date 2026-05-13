import { FiPlus, FiClock, FiCheckCircle, FiTruck } from 'react-icons/fi';

const upcoming = [
  { day: '15', month: 'May', title: 'General Waste Pickup', time: '8:00 AM — 10:00 AM', zone: 'Zone A — Sector 12-18', status: 'Scheduled' },
  { day: '17', month: 'May', title: 'Recyclables Collection', time: '9:00 AM — 11:00 AM', zone: 'Zone B — Sector 1-8', status: 'Scheduled' },
  { day: '19', month: 'May', title: 'E-Waste Drive', time: '10:00 AM — 4:00 PM', zone: 'Community Center, Sector 22', status: 'Scheduled' },
  { day: '22', month: 'May', title: 'Organic Waste Pickup', time: '7:00 AM — 9:00 AM', zone: 'Zone A — Sector 12-18', status: 'Scheduled' },
];

const past = [
  { day: '12', month: 'May', title: 'General Waste Pickup', time: 'Completed at 9:42 AM', zone: 'Zone A', status: 'Completed' },
  { day: '10', month: 'May', title: 'Recyclables Collection', time: 'Completed at 10:15 AM', zone: 'Zone B', status: 'Completed' },
  { day: '08', month: 'May', title: 'Hazardous Waste Disposal', time: 'Completed at 3:20 PM', zone: 'Zone C', status: 'Completed' },
];

export default function Schedule() {
  return (
    <div>
      <div className="page-header animate-in" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2>Schedule Pickup</h2>
          <p>View and manage waste collection schedules</p>
        </div>
        <button className="btn btn-primary"><FiPlus /> New Pickup</button>
      </div>

      <div className="content-grid-equal">
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent-light)' }}>
            <FiClock /> Upcoming
          </h3>
          <div className="schedule-list animate-in delay-1">
            {upcoming.map((item, i) => (
              <div key={i} className="schedule-item">
                <div className="schedule-date">
                  <span className="day">{item.day}</span>
                  <span className="month">{item.month}</span>
                </div>
                <div className="schedule-info">
                  <h4>{item.title}</h4>
                  <p><FiClock size={12} style={{ marginRight: 4 }} />{item.time}</p>
                  <p><FiTruck size={12} style={{ marginRight: 4 }} />{item.zone}</p>
                </div>
                <span className="badge info">{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)' }}>
            <FiCheckCircle /> Completed
          </h3>
          <div className="schedule-list animate-in delay-2">
            {past.map((item, i) => (
              <div key={i} className="schedule-item" style={{ opacity: 0.7 }}>
                <div className="schedule-date" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <span className="day" style={{ color: 'var(--text-muted)' }}>{item.day}</span>
                  <span className="month">{item.month}</span>
                </div>
                <div className="schedule-info">
                  <h4>{item.title}</h4>
                  <p>{item.time}</p>
                  <p>{item.zone}</p>
                </div>
                <span className="badge success">{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
