import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './PicksChart.css';

const PicksChart = ({ statistics }) => {
  const data = Object.entries(statistics)
    .map(([name, count]) => ({ name, picks: count }))
    .sort((a, b) => b.picks - a.picks);

  if (data.length === 0) {
    return (
      <div className="empty-state">
        <p>No picks yet. Submit predictions to see the distribution!</p>
      </div>
    );
  }

  return (
    <div className="picks-chart">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={100}
            fontSize={12}
          />
          <YAxis />
          <Tooltip />
          <Bar dataKey="picks" fill="#667eea" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PicksChart;

