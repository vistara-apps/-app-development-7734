import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Mon', conversions: 12, revenue: 1200 },
  { name: 'Tue', conversions: 19, revenue: 1890 },
  { name: 'Wed', conversions: 8, revenue: 890 },
  { name: 'Thu', conversions: 25, revenue: 2340 },
  { name: 'Fri', conversions: 22, revenue: 2100 },
  { name: 'Sat', conversions: 30, revenue: 2890 },
  { name: 'Sun', conversions: 18, revenue: 1790 },
]

export default function AnalyticsChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
          <Line 
            type="monotone" 
            dataKey="conversions" 
            stroke="#3B82F6" 
            strokeWidth={2}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="#10B981" 
            strokeWidth={2}
            dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}