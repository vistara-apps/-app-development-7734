import React from 'react'
import { Zap, TrendingUp } from 'lucide-react'

export default function PricingStatus() {
  return (
    <div className="flex items-center space-x-4">
      <div className="flex items-center space-x-2 bg-accent-500/20 px-3 py-2 rounded-lg">
        <Zap className="w-4 h-4 text-accent-400" />
        <span className="text-sm font-medium text-accent-400">AI Active</span>
      </div>
      <div className="flex items-center space-x-2 bg-primary-500/20 px-3 py-2 rounded-lg">
        <TrendingUp className="w-4 h-4 text-primary-400" />
        <span className="text-sm font-medium text-primary-400">+$1,240 today</span>
      </div>
    </div>
  )
}