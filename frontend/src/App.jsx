import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ReportsProvider } from './context/ReportsContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ReportWaste from './pages/ReportWaste';
import MyReports from './pages/MyReports';
import Schedule from './pages/Schedule';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Register from './pages/Register';
import './index.css';

function App() {
  return (
    <ReportsProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="report" element={<ReportWaste />} />
            <Route path="my-reports" element={<MyReports />} />
            <Route path="schedule" element={<Schedule />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </ReportsProvider>
  );
}

export default App;
