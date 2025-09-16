import React, { useState } from 'react'
import { Users, Plus, Target, Zap, Edit, Trash2 } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const segments = [
  {
    id: 1,
    name: 'Premium Customers',
    criteria: 'Purchase history > $500',
    size: 234,
    conversionRate: '31.2%',
    avgOrderValue: '$187',
    status: 'active'
  },
  {
    id: 2,
    name: 'New Visitors',
    criteria: 'First-time visitors',
    size: 1567,
    conversionRate: '8.4%',
    avgOrderValue: '$67',
    status: 'active'
  },
  {
    id: 3,
    name: 'Students',
    criteria: 'Email domain contains .edu',
    size: 456,
    conversionRate: '15.7%',
    avgOrderValue: '$45',
    status: 'active'
  },
  {
    id: 4,
    name: 'Cart Abandoners',
    criteria: 'Added to cart, no purchase',
    size: 789,
    conversionRate: '22.1%',
    avgOrderValue: '$89',
    status: 'paused'
  }
]

export default function Segments() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newSegment, setNewSegment] = useState({ name: '', criteria: '', discount: '' })

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
            Audience Segments
          </h2>
          <p className="text-gray-400">
            Create targeted offers for different customer groups
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateForm(true)}
          className="mt-4 sm:mt-0 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Segment</span>
        </Button>
      </div>

      {/* Create Segment Form */}
      {showCreateForm && (
        <Card title="Create New Segment">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Segment Name
              </label>
              <Input 
                placeholder="e.g., High-Value Customers"
                value={newSegment.name}
                onChange={(e) => setNewSegment({...newSegment, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Criteria
              </label>
              <Input 
                placeholder="e.g., Total purchases > $200"
                value={newSegment.criteria}
                onChange={(e) => setNewSegment({...newSegment, criteria: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Discount Percentage (Optional)
              </label>
              <Input 
                type="number"
                placeholder="e.g., 15"
                value={newSegment.discount}
                onChange={(e) => setNewSegment({...newSegment, discount: e.target.value})}
              />
            </div>
          </div>
          <div className="mt-6 flex space-x-3">
            <Button>Create Segment</Button>
            <Button 
              variant="outline" 
              onClick={() => setShowCreateForm(false)}
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Segments Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {segments.map((segment) => (
          <Card key={segment.id} className="animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{segment.name}</h3>
                  <p className="text-gray-400 text-sm">{segment.criteria}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded text-xs ${
                  segment.status === 'active' 
                    ? 'bg-accent-500/20 text-accent-400' 
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {segment.status}
                </span>
                <button className="p-1 rounded hover:bg-dark-700 transition-colors">
                  <Edit className="w-4 h-4 text-gray-400" />
                </button>
                <button className="p-1 rounded hover:bg-dark-700 transition-colors">
                  <Trash2 className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{segment.size.toLocaleString()}</p>
                <p className="text-gray-400 text-xs">Members</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-accent-400">{segment.conversionRate}</p>
                <p className="text-gray-400 text-xs">Conversion</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-primary-400">{segment.avgOrderValue}</p>
                <p className="text-gray-400 text-xs">Avg Order</p>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button size="sm" className="flex-1 flex items-center justify-center space-x-2">
                <Target className="w-4 h-4" />
                <span>Create Offer</span>
              </Button>
              <Button size="sm" variant="outline" className="flex-1 flex items-center justify-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>AI Optimize</span>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Segment Performance */}
      <Card title="Segment Performance Comparison">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Segment</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Size</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Revenue</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Conversion</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium">Growth</th>
              </tr>
            </thead>
            <tbody>
              {segments.map((segment) => (
                <tr key={segment.id} className="border-b border-gray-800 hover:bg-dark-800/30">
                  <td className="py-3 px-4">
                    <span className="text-white font-medium">{segment.name}</span>
                  </td>
                  <td className="py-3 px-4 text-gray-300">{segment.size.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-300">{segment.avgOrderValue}</td>
                  <td className="py-3 px-4 text-accent-400">{segment.conversionRate}</td>
                  <td className="py-3 px-4 text-accent-400">+12.3%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}