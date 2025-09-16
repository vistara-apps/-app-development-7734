import React from 'react'
import { clsx } from 'clsx'

export default function Card({ title, children, className, ...props }) {
  return (
    <div 
      className={clsx(
        "glass-morphism rounded-xl p-6 border border-primary-500/20",
        className
      )}
      {...props}
    >
      {title && (
        <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      )}
      {children}
    </div>
  )
}