import React, { useState } from 'react'
import { Zap, Settings, TrendingUp, DollarSign, Target } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const products = [
  {
    id: 1,
    name: 'Premium Course Bundle',
    currentPrice: 149,
    basePrice: 129,
    status: 'active',
    performance: '+23%',
    aiRecommendation: 165,
    minPrice: 99,
    maxPrice: 199
  },
  {
    id: 2,
    name: 'Digital Art Pack',
    currentPrice: 49,
    basePrice: 59,
    status: 'active',
    performance: '+12%',
    aiRecommendation: 55,
    minPrice: 29,
    maxPrice: 79
  },
  {
    id: 3,
    name: 'Music Presets Collection',
    currentPrice: 89,
    basePrice: 79,
    status: 'paused',
    performance: '-5%',
    aiRecommendation: 75,
    minPrice: 49,
    maxPrice: 119
  }
]

export default function PricingEngine() {
  const [selectedProduct, setSelectedProduct] = useState(products[0])
  const [aiSettings, setAiSettings] = useState({
    sensitivity: 'balanced',
    strategy: 'revenue',
    updateFrequency: 'hourly'
  })

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
            AI Pricing Engine
          </h2>
          <p className="text-gray-400">
            Automated pricing optimization powered by machine learning
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </Button>
          <Button className="flex items-center space-x-2">
            <Zap className="w-4 h-4" />
            <span>Run AI Analysis</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product List */}
        <div className="lg:col-span-1">
          <Card title="Products">
            <div className="space-y-3">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    selectedProduct.id === product.id
                      ? 'border-primary-500 bg-primary-500/10'
                      : 'border-dark-700 hover:border-primary-500/50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white">{product.name}</h4>
                    <span className={`px-2 py-1 rounded text-xs ${
                      product.status === 'active' 
                        ? 'bg-accent-500/20 text-accent-400' 
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Current: ${product.currentPrice}</span>
                    <span className={`${
                      product.performance.startsWith('+') 
                        ? 'text-accent-400' 
                        : 'text-red-400'
                    }`}>
                      {product.performance}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Pricing Controls */}
        <div className="lg:col-span-2 space-y-6">
          <Card title={`AI Pricing: ${selectedProduct.name}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-primary-500/20 rounded-lg mx-auto mb-3">
                  <DollarSign className="w-6 h-6 text-primary-400" />
                </div>
                <p className="text-2xl font-bold text-white">${selectedProduct.currentPrice}</p>
                <p className="text-gray-400 text-sm">Current Price</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-accent-500/20 rounded-lg mx-auto mb-3">
                  <Target className="w-6 h-6 text-accent-400" />
                </div>
                <p className="text-2xl font-bold text-white">${selectedProduct.aiRecommendation}</p>
                <p className="text-gray-400 text-sm">AI Recommendation</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center w-12 h-12 bg-purple-500/20 rounded-lg mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-purple-400" />
                </div>
                <p className="text-2xl font-bold text-white">{selectedProduct.performance}</p>
                <p className="text-gray-400 text-sm">Performance</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Minimum Price
                </label>
                <Input 
                  type="number" 
                  value={selectedProduct.minPrice}
                  placeholder="Minimum price"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Maximum Price
                </label>
                <Input 
                  type="number" 
                  value={selectedProduct.maxPrice}
                  placeholder="Maximum price"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
              <Button className="flex-1">
                Apply AI Recommendation
              </Button>
              <Button variant="outline" className="flex-1">
                Custom Price Override
              </Button>
            </div>
          </Card>

          {/* AI Settings */}
          <Card title="AI Configuration">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Price Sensitivity
                </label>
                <select className="w-full px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-lg text-white focus:outline-none focus:border-primary-500">
                  <option value="conservative">Conservative</option>
                  <option value="balanced" selected>Balanced</option>
                  <option value="aggressive">Aggressive</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Optimization Strategy
                </label>
                <select className="w-full px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-lg text-white focus:outline-none focus:border-primary-500">
                  <option value="revenue" selected>Revenue</option>
                  <option value="volume">Volume</option>
                  <option value="profit">Profit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Update Frequency
                </label>
                <select className="w-full px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-lg text-white focus:outline-none focus:border-primary-500">
                  <option value="realtime">Real-time</option>
                  <option value="hourly" selected>Hourly</option>
                  <option value="daily">Daily</option>
                </select>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}