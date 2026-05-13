import { createContext, useContext, useState } from 'react';

const ReportsContext = createContext();

const sampleReports = [
  { id: 1, type: 'Plastic', severity: '🟡 Medium', location: '28.61390, 77.20900', description: 'Overflowing plastic bin near park entrance', status: 'In Progress', date: '2026-05-12', images: 1 },
  { id: 2, type: 'Hazardous', severity: '🔴 Critical', location: '28.62450, 77.21830', description: 'Chemical waste dumped near residential area', status: 'Assigned', date: '2026-05-11', images: 3 },
  { id: 3, type: 'Organic / Biodegradable', severity: '🟢 Low', location: '28.60120, 77.19540', description: 'Food waste scattered on sidewalk', status: 'Resolved', date: '2026-05-10', images: 0 },
  { id: 4, type: 'E-Waste', severity: '🟠 High', location: '28.63500, 77.22100', description: 'Old monitors and keyboards abandoned on street', status: 'Pending', date: '2026-05-09', images: 2 },
];

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState(sampleReports);

  const addReport = (report) => {
    const newReport = {
      id: Date.now(),
      ...report,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
    };
    setReports(prev => [newReport, ...prev]);
    return newReport;
  };

  return (
    <ReportsContext.Provider value={{ reports, addReport }}>
      {children}
    </ReportsContext.Provider>
  );
}

export function useReports() {
  return useContext(ReportsContext);
}
