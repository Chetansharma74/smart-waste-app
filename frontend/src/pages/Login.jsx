import { Link } from 'react-router-dom';

export default function Login() {
  return (
    <div className="auth-container">
      <div className="auth-card animate-in">
        <div className="logo-section">
          <div className="logo-icon">♻️</div>
          <h2>Welcome Back</h2>
          <p className="subtitle">Sign in to your EcoWaste account</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" className="form-control" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '13px 20px' }}>
            Sign In
          </button>
        </form>
        <div className="auth-link">
          Don't have an account? <Link to="/register">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
