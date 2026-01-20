'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpenCheck, Home, UsersRound, ClipboardList, LogOut, Menu, X } from 'lucide-react'
import clsx from 'clsx'

const navItems = [
  { name: 'Dashboard', href: '/instructor/dashboard', icon: Home },
  { name: 'Course Management', href: '/instructor/dashboard/course-management', icon: BookOpenCheck },
  { name: 'Student Engagement', href: '/instructor/dashboard/student-engagement', icon: UsersRound },
  { name: 'Assessments', href: '/instructor/dashboard/assessments', icon: ClipboardList },
]

interface SidebarProps {
  isOpen: boolean
  onNavigate: () => void
  onToggle: () => void
}

export default function InstructorSidebar({ isOpen, onNavigate, onToggle }: SidebarProps) {
  const pathname = usePathname()

  const content = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 lg:block">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            Instructor
          </p>
          <p className="text-xl font-bold text-slate-900">Command Center</p>
        </div>
        <button
          type="button"
          className="rounded-full p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          onClick={onNavigate}
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || (pathname?.startsWith(item.href) && item.href !== '/instructor/dashboard')
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onNavigate}
              className={clsx(
                'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900',
              )}
            >
              <Icon className={clsx('h-5 w-5', isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-900')} />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-slate-200 px-5 py-4">
        <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:border-slate-900 hover:text-slate-900">
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside className="relative hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:block">
        <div className="sticky top-0 h-screen">{content}</div>
      </aside>

      {/* <button
        type="button"
        className="fixed left-4 top-4 z-40 rounded-full bg-white p-2 shadow-lg shadow-slate-900/10 lg:hidden"
        onClick={onToggle}
        aria-label="Toggle sidebar"
      >
        <Menu className="h-5 w-5 text-slate-700" />
      </button> */}

      <div
        className={clsx(
          'fixed inset-0 z-40 lg:hidden',
          isOpen ? 'pointer-events-auto' : 'pointer-events-none',
        )}
      >
        <div
          className={clsx(
            'absolute inset-0 bg-slate-900/50 transition-opacity',
            isOpen ? 'opacity-100' : 'opacity-0',
          )}
          onClick={onNavigate}
        />
        <div
          className={clsx(
            'absolute inset-y-0 left-0 w-72 max-w-[85vw] transform bg-white shadow-2xl transition-transform duration-200',
            isOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          {content}
        </div>
      </div>
    </>
  )
}


