'use client'

import { useState } from 'react'
import InstructorTopbar from '@/components/instructor/InstructorTopbar'
import { InstructorDashboardProvider } from '@/context/InstructorDashboardContext'
import InstructorSidebar from '@/components/instructor/InstructorSidebar'

export default function InstructorDashboardLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <InstructorDashboardProvider>
      <div className="flex min-h-screen bg-slate-50 text-slate-900">
        <InstructorSidebar
          isOpen={isSidebarOpen}
          onNavigate={() => setIsSidebarOpen(false)}
          onToggle={() => setIsSidebarOpen((prev) => !prev)}
        />
        <div className="flex flex-1 flex-col">
          <InstructorTopbar onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-10">{children}</main>
        </div>
      </div>
    </InstructorDashboardProvider>
  )
}


