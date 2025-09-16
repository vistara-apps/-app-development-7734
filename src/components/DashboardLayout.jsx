import React from 'react'

export default function DashboardLayout({ children }) {
  return (
    <div className="flex flex-col h-screen">
      {children}
    </div>
  )
}