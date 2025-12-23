// frontend/src/App.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function App() {
  const [metrics, setMetrics] = useState([]);
  const [alerts, setAlerts] = useState([]);

  // Fetch data from Python Backend on load
  useEffect(() => {
    const fetchData = async () => {
      try {
        const metricsRes = await axios.get('http://localhost:8000/dashboard/metrics');
        setMetrics(metricsRes.data);
        
        const alertsRes = await axios.get('http://localhost:8000/dashboard/alerts');
        setAlerts(alertsRes.data);
      } catch (error) {
        console.error("Error connecting to backend", error);
      }
    };
    fetchData();
    // Refresh every 5 seconds to simulate real-time monitoring
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f6f8', minHeight: '100vh' }}>
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ color: '#2c3e50' }}>PredAIoT Project Manager Dashboard</h1>
        <p>Client: Al Shams Invest | Status: <span style={{ color: 'green' }}>Active Monitoring</span></p>
      </header>

      <div style={{ display: 'flex', gap: '20px' }}>
        
        {/* LEFT: Action Center (Alerts) */}
        <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Action Center</h2>
          {alerts.length === 0 ? (
            <p style={{ color: '#888' }}>No active alerts. Systems normal.</p>
          ) : (
            alerts.map((alert) => (
              <div key={alert.id} style={{ 
                backgroundColor: alert.type === 'Critical' ? '#fff0f0' : '#f0f9ff', 
                borderLeft: `5px solid ${alert.type === 'Critical' ? 'red' : 'blue'}`,
                padding: '15px', marginBottom: '10px', borderRadius: '4px' 
              }}>
                <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>{alert.type} Alert</div>
                <div>{alert.message}</div>
                <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>{alert.timestamp}</div>
              </div>
            ))
          )}
        </div>

        {/* RIGHT: Performance Analytics (Before vs After) */}
        <div style={{ flex: 2, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
          <h2 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Yield Optimization (Before vs After)</h2>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Baseline" fill="#9ca3af" name="Standard (Before)" />
                <Bar dataKey="Optimized" fill="#10b981" name="PredAIoT (After)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;