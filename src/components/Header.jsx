import React from 'react'
import { Menu, Bell, User, Settings } from 'lucide-react'

export default function Header({ onMenuClick }) {
  return (
    <header className="glass-morphism border-b border-primary-500/20 px-4 lg:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg hover:bg-primary-500/10 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">CS</span>
            </div>
            <h1 className="text-xl lg:text-2xl font-bold gradient-text">
              CreatorSynth
            </h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 lg:space-x-4">
          <button className="p-2 rounded-lg hover:bg-primary-500/10 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full"></span>
          </button>
          <button className="p-2 rounded-lg hover:bg-primary-500/10 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3 pl-3 border-l border-primary-500/20">
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium">Sarah Chen</p>
              <p className="text-xs text-gray-400">Pro Plan</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}