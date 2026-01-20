'use client'

import { Bell, CircleUserRound, Search, Settings2 } from 'lucide-react'
import { usePathname } from 'next/navigation'

interface TopbarProps {
  onToggleSidebar: () => void
}

const friendlyNames: Record<string, string> = {
  '/instructor/dashboard': 'Dashboard',
  '/instructor/dashboard/course-management': 'Course Management',
  '/instructor/dashboard/student-engagement': 'Student Engagement',
  '/instructor/dashboard/assessments': 'Assessments',
}

export default function InstructorTopbar({ onToggleSidebar }: TopbarProps) {
  const pathname = usePathname()
  const activeTitle =
    friendlyNames[Object.keys(friendlyNames).find((key) => pathname?.startsWith(key)) ?? ''] ??
    'Instructor Workspace'

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="flex flex-col gap-4 px-4 py-4 sm:px-6 lg:px-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
            {new Date().toLocaleDateString(undefined, {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </p>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{activeTitle}</h1>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm text-slate-500 focus-within:border-slate-900">
            <Search className="h-4 w-4" />
            <input
              type="text"
              placeholder="Quick find..."
              className="w-full bg-transparent text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-center md:justify-end  gap-3">
            <button
              type="button"
              className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="rounded-2xl border border-slate-200 bg-white p-3 text-slate-600 transition hover:border-slate-900 hover:text-slate-900"
              aria-label="Quick settings"
            >
              <Settings2 className="h-5 w-5" />
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-900"
              aria-label="Instructor profile"
            >
              <CircleUserRound className="h-5 w-5" />
              <span className="hidden sm:flex">Instructor</span>
            </button>
            <button
              type="button"
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-slate-900 hover:text-slate-900 lg:hidden"
              onClick={onToggleSidebar}
              aria-label="Toggle navigation"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="h-5 w-5">
                <line x1="4" y1="6" x2="20" y2="6" strokeWidth={2} strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" strokeWidth={2} strokeLinecap="round" />
                <line x1="4" y1="18" x2="20" y2="18" strokeWidth={2} strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}


