import React, { useState } from 'react'
import { TrendingUp, DollarSign, Users, Package, Calendar, Filter } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import RevenueChart from './charts/RevenueChart'
import AnalyticsChart from './charts/AnalyticsChart'

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('7d')

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
            Performance Analytics
          </h2>
          <p className="text-gray-400">
            Deep insights into your pricing strategy effectiveness
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-lg text-white focus:outline-none focus:border-primary-500"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          <Button variant="outline" className="flex items-center space-x-2">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </Button>
        </div>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {[
          { title: 'Revenue Uplift', value: '+23.5%', subtext: 'vs. static pricing', icon: TrendingUp, color: 'text-accent-400' },
          { title: 'Avg. Order Value', value: '$127', subtext: '+$23 vs. baseline', icon: DollarSign, color: 'text-primary-400' },
          { title: 'Conversion Rate', value: '18.2%', subtext: '+4.1% improvement', icon: Users, color: 'text-purple-400' },
          { title: 'Products Optimized', value: '18/20', subtext: '90% coverage', icon: Package, color: 'text-yellow-400' },
        ].map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={metric.title} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">{metric.title}</p>
                  <p className="text-2xl font-bold text-white">{metric.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{metric.subtext}</p>
                </div>
                <div className={`p-3 rounded-lg glass-morphism ${metric.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Revenue Performance">
          <RevenueChart />
        </Card>
        
        <Card title="Conversion Trends">
          <AnalyticsChart />
        </Card>
      </div>

      {/* Detailed Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Top Performing Products" className="lg:col-span-2">
          <div className="space-y-4">
            {[
              { name: 'Premium Course Bundle', revenue: '$8,450', growth: '+34%', conversions: 67 },
              { name: 'Digital Art Pack', revenue: '$5,230', growth: '+28%', conversions: 112 },
              { name: 'Music Presets', revenue: '$3,890', growth: '+15%', conversions: 89 },
              { name: 'Photography Guide', revenue: '$2,670', growth: '+22%', conversions: 45 },
            ].map((product, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-dark-800/50 border border-primary-500/10">
                <div className="flex-1">
                  <h4 className="font-medium text-white">{product.name}</h4>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className="text-gray-400 text-sm">{product.conversions} conversions</span>
                    <span className="text-accent-400 text-sm">{product.growth}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">{product.revenue}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Segment Performance">
          <div className="space-y-4">
            {[
              { segment: 'New Customers', conversion: '22.1%', revenue: '$12,400' },
              { segment: 'Returning Buyers', conversion: '31.8%', revenue: '$8,900' },
              { segment: 'Premium Tier', conversion: '28.5%', revenue: '$6,700' },
              { segment: 'Students', conversion: '19.3%', revenue: '$3,200' },
            ].map((segment, index) => (
              <div key={index} className="p-3 rounded-lg bg-dark-800/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white text-sm font-medium">{segment.segment}</span>
                  <span className="text-accent-400 text-sm">{segment.conversion}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 text-xs">Revenue</span>
                  <span className="text-white text-xs">{segment.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}