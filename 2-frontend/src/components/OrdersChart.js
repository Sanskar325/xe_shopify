import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'white',
        padding: '12px 16px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        border: '2px solid #667eea'
      }}>
        <p style={{margin: 0, fontSize: '12px', color: '#666', marginBottom: '4px'}}>
          {payload[0].payload.date}
        </p>
        <p style={{margin: 0, fontSize: '16px', fontWeight: '700', color: '#667eea'}}>
          {payload[0].value} orders
        </p>
      </div>
    );
  }
  return null;
};

export default function OrdersChart({data}){
  return (
    <div style={{height: 350}}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#667eea" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#764ba2" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="date" 
            stroke="#999"
            style={{fontSize: '12px'}}
          />
          <YAxis 
            stroke="#999"
            style={{fontSize: '12px'}}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="count" 
            stroke="#667eea" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorOrders)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
