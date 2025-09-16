import React from 'react'
import { clsx } from 'clsx'

const variants = {
  primary: 'bg-primary-500 hover:bg-primary-600 text-white',
  secondary: 'bg-dark-700 hover:bg-dark-600 text-white border border-primary-500/20',
  accent: 'bg-accent-500 hover:bg-accent-600 text-white',
  outline: 'border border-primary-500 text-primary-400 hover:bg-primary-500/10',
  destructive: 'bg-red-500 hover:bg-red-600 text-white'
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-lg'
}

export default function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}) {
  return (
    <button
      className={clsx(
        'rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500/50',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}