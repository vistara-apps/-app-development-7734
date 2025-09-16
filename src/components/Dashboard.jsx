import React from 'react'
import { TrendingUp, DollarSign, Users, Zap, ArrowUp, ArrowDown } from 'lucide-react'
import Card from './ui/Card'
import AnalyticsChart from './charts/AnalyticsChart'
import RevenueChart from './charts/RevenueChart'
import PricingStatus from './PricingStatus'

const stats = [
  {
    title: 'Total Revenue',
    value: '$24,570',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'text-accent-400'
  },
  {
    title: 'Active Products',
    value: '18',
    change: '+2',
    trend: 'up',
    icon: Package,
    color: 'text-primary-400'
  },
  {
    title: 'Segments',
    value: '7',
    change: '+1',
    trend: 'up',
    icon: Users,
    color: 'text-purple-400'
  },
  {
    title: 'AI Optimizations',
    value: '156',
    change: '+23',
    trend: 'up',
    icon: Zap,
    color: 'text-yellow-400'
  }
]

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
            Welcome back, Sarah 👋
          </h2>
          <p className="text-gray-400">
            Your AI is actively optimizing 18 products across 7 segments
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <PricingStatus />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.trend === 'up' ? (
                      <ArrowUp className="w-4 h-4 text-accent-400" />
                    ) : (
                      <ArrowDown className="w-4 h-4 text-red-400" />
                    )}
                    <span className={clsx(
                      "text-sm ml-1",
                      stat.trend === 'up' ? 'text-accent-400' : 'text-red-400'
                    )}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={clsx("p-3 rounded-lg glass-morphism", stat.color)}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Revenue Trends" className="lg:col-span-1">
          <RevenueChart />
        </Card>
        
        <Card title="Pricing Performance" className="lg:col-span-1">
          <AnalyticsChart />
        </Card>
      </div>

      {/* Recent Activity */}
      <Card title="Recent AI Optimizations">
        <div className="space-y-4">
          {[
            { product: 'Premium Course Bundle', action: 'Price increased to $149', time: '2 minutes ago', impact: '+$890' },
            { product: 'Digital Art Pack', action: 'Applied segment discount', time: '1 hour ago', impact: '+$456' },
            { product: 'Music Presets', action: 'Dynamic pricing activated', time: '3 hours ago', impact: '+$234' },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-dark-800/50 border border-primary-500/10">
              <div className="flex-1">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent-400 rounded-full"></div>
                  <span className="font-medium text-white">{activity.product}</span>
                </div>
                <p className="text-gray-400 text-sm mt-1">{activity.action}</p>
                <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
              </div>
              <div className="text-accent-400 font-semibold">
                {activity.impact}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}