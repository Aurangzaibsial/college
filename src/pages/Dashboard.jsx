import React from 'react';
import Card from '../components/Card';
import Chart from '../components/Chart';

function Dashboard() {
  const summary = [
    { title: 'Total Students', value: 540, color: '#3b82f6' },
    { title: 'Total Teachers', value: 42, color: '#10b981' },
    { title: 'Classes Running', value: 28, color: '#f59e0b' },
    { title: 'Attendance %', value: '93%', color: '#8b5cf6' }
  ];
  const chartData = [
    { name: 'Mon', value: 88 },
    { name: 'Tue', value: 92 },
    { name: 'Wed', value: 94 },
    { name: 'Thu', value: 90 },
    { name: 'Fri', value: 95 }
  ];
  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ margin: '0 0 16px', fontSize: 22 }}>Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 12 }}>
        {summary.map(item => (
          <Card key={item.title} title={item.title} value={item.value} color={item.color} />
        ))}
      </div>
      <div style={{ marginTop: 16 }}>
        <Chart data={chartData} xKey="name" yKey="value" />
      </div>
    </div>
  );
}

export default Dashboard;



