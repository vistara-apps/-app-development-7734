import React from 'react'
import { clsx } from 'clsx'

export default function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={clsx(
        'w-full px-4 py-2 bg-dark-800 border border-primary-500/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/50 transition-colors',
        className
      )}
      {...props}
    />
  )
}