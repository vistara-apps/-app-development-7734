import React from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Jan', revenue: 4000, optimized: 2400 },
  { name: 'Feb', revenue: 3000, optimized: 1398 },
  { name: 'Mar', revenue: 2000, optimized: 9800 },
  { name: 'Apr', revenue: 2780, optimized: 3908 },
  { name: 'May', revenue: 1890, optimized: 4800 },
  { name: 'Jun', revenue: 2390, optimized: 3800 },
  { name: 'Jul', revenue: 3490, optimized: 4300 },
]

export default function RevenueChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1F2937', 
              border: '1px solid #3B82F6',
              borderRadius: '8px',
              color: '#F9FAFB'
            }} 
          />
          <Area 
            type="monotone" 
            dataKey="revenue" 
            stackId="1" 
            stroke="#3B82F6" 
            fill="rgba(59, 130, 246, 0.3)" 
          />
          <Area 
            type="monotone" 
            dataKey="optimized" 
            stackId="1" 
            stroke="#10B981" 
            fill="rgba(16, 185, 129, 0.3)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}