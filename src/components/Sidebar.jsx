import React from 'react'
import { X, BarChart3, DollarSign, TrendingUp, Users, Package, Zap } from 'lucide-react'
import { clsx } from 'clsx'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'pricing', label: 'AI Pricing', icon: Zap },
  { id: 'analytics', label: 'Analytics', icon: TrendingUp },
  { id: 'segments', label: 'Segments', icon: Users },
  { id: 'products', label: 'Products', icon: Package },
]

export default function Sidebar({ activeTab, setActiveTab, isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={clsx(
        "fixed lg:static inset-y-0 left-0 z-50 w-64 glass-morphism border-r border-primary-500/20 transform transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="flex flex-col h-full">
          {/* Mobile close button */}
          <div className="flex items-center justify-between p-4 lg:hidden">
            <span className="text-lg font-semibold">Menu</span>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-primary-500/10">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id)
                    onClose()
                  }}
                  className={clsx(
                    "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200",
                    activeTab === item.id
                      ? "bg-primary-500/20 neon-border text-primary-400"
                      : "hover:bg-primary-500/10 text-gray-300 hover:text-white"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </nav>
          
          {/* Bottom section */}
          <div className="p-4 border-t border-primary-500/20">
            <div className="bg-gradient-to-r from-primary-500/20 to-accent-500/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-4 h-4 text-accent-400" />
                <span className="text-sm font-medium">AI Status</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-400">Active & Learning</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}