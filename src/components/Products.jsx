import React, { useState } from 'react'
import { Package, Plus, DollarSign, TrendingUp, Settings, Edit, Trash2 } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const products = [
  {
    id: 1,
    name: 'Premium Course Bundle',
    type: 'Digital Course',
    basePrice: 129,
    currentPrice: 149,
    tier: 'Premium',
    sales: 234,
    revenue: '$34,866',
    status: 'active',
    aiOptimized: true
  },
  {
    id: 2,
    name: 'Digital Art Pack',
    type: 'Digital Asset',
    basePrice: 59,
    currentPrice: 49,
    tier: 'Standard',
    sales: 567,
    revenue: '$27,783',
    status: 'active',
    aiOptimized: true
  },
  {
    id: 3,
    name: 'Music Presets Collection',
    type: 'Digital Asset',
    basePrice: 79,
    currentPrice: 89,
    tier: 'Premium',
    sales: 189,
    revenue: '$16,821',
    status: 'active',
    aiOptimized: false
  },
  {
    id: 4,
    name: 'Photography Guide',
    type: 'Digital Course',
    basePrice: 39,
    currentPrice: 39,
    tier: 'Basic',
    sales: 345,
    revenue: '$13,455',
    status: 'paused',
    aiOptimized: false
  }
]

export default function Products() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
            Product Portfolio
          </h2>
          <p className="text-gray-400">
            Manage your digital products and pricing tiers
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateForm(true)}
          className="mt-4 sm:mt-0 flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </Button>
      </div>

      {/* Create Product Form */}
      {showCreateForm && (
        <Card title="Add New Product">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Product Name
              </label>
              <Input placeholder="e.g., Advanced Web Development Course" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Product Type
              </label>
              <select className="w-full px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-lg text-white focus:outline-none focus:border-primary-500">
                <option>Digital Course</option>
                <option>Digital Asset</option>
                <option>Service</option>
                <option>Subscription</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Base Price
              </label>
              <Input type="number" placeholder="99" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tier
              </label>
              <select className="w-full px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-lg text-white focus:outline-none focus:border-primary-500">
                <option>Basic</option>
                <option>Standard</option>
                <option>Premium</option>
              </select>
            </div>
          </div>
          <div className="mt-6 flex space-x-3">
            <Button>Create Product</Button>
            <Button 
              variant="outline" 
              onClick={() => setShowCreateForm(false)}
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {/* Products Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="animate-slide-up">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-primary-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{product.name}</h3>
                  <p className="text-gray-400 text-sm">{product.type}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {product.aiOptimized && (
                  <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse" title="AI Optimized"></div>
                )}
                <span className={`px-2 py-1 rounded text-xs ${
                  product.status === 'active' 
                    ? 'bg-accent-500/20 text-accent-400' 
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {product.status}
                </span>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Current Price</span>
                <span className="text-white font-semibold">${product.currentPrice}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Base Price</span>
                <span className="text-gray-300">${product.basePrice}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Tier</span>
                <span className={`px-2 py-1 rounded text-xs ${
                  product.tier === 'Premium' ? 'bg-purple-500/20 text-purple-400' :
                  product.tier === 'Standard' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {product.tier}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center">
                <p className="text-lg font-bold text-white">{product.sales}</p>
                <p className="text-gray-400 text-xs">Sales</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-accent-400">{product.revenue}</p>
                <p className="text-gray-400 text-xs">Revenue</p>
              </div>
            </div>

            <div className="flex space-x-2">
              <Button size="sm" className="flex-1 flex items-center justify-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Configure</span>
              </Button>
              <button className="p-2 rounded hover:bg-dark-700 transition-colors">
                <Edit className="w-4 h-4 text-gray-400" />
              </button>
              <button className="p-2 rounded hover:bg-dark-700 transition-colors">
                <Trash2 className="w-4 h-4 text-gray-400" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Product Analytics Summary */}
      <Card title="Portfolio Overview">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-primary-500/20 rounded-lg mx-auto mb-3">
              <Package className="w-6 h-6 text-primary-400" />
            </div>
            <p className="text-2xl font-bold text-white">20</p>
            <p className="text-gray-400 text-sm">Total Products</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-accent-500/20 rounded-lg mx-auto mb-3">
              <DollarSign className="w-6 h-6 text-accent-400" />
            </div>
            <p className="text-2xl font-bold text-white">$92,925</p>
            <p className="text-gray-400 text-sm">Total Revenue</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-500/20 rounded-lg mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-purple-400" />
            </div>
            <p className="text-2xl font-bold text-white">18</p>
            <p className="text-gray-400 text-sm">AI Optimized</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center w-12 h-12 bg-yellow-500/20 rounded-lg mx-auto mb-3">
              <Package className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-2xl font-bold text-white">$127</p>
            <p className="text-gray-400 text-sm">Avg Order Value</p>
          </div>
        </div>
      </Card>
    </div>
  )
}