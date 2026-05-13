import { Link } from 'react-router-dom';

export default function Register() {
  return (
    <div className="auth-container">
      <div className="auth-card animate-in">
        <div className="logo-section">
          <div className="logo-icon">♻️</div>
          <h2>Create Account</h2>
          <p className="subtitle">Join the smart waste management movement</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" className="form-control" placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="form-control" placeholder="••••••••" required />
          </div>
          <div className="form-group">
            <label>Zone / Sector</label>
            <select className="form-control">
              <option value="">Select your zone...</option>
              <option>Zone A — Sector 12-18</option>
              <option>Zone B — Sector 1-8</option>
              <option>Zone C — Sector 19-25</option>
              <option>Zone D — Industrial</option>
              <option>Zone E — Market Area</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px 20px' }}>
            Create Account
          </button>
        </form>
        <div className="auth-link">
          Already have an account? <Link to="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
