'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'

interface SidebarItem {
  name: string
  href: string
  icon?: string
}

const sidebarItems: SidebarItem[] = [
  // { name: 'Dashboard', href: '/dashboard', icon: '📊' },
  
  { name: 'My Profile', href: '/userprofile/myprofile', icon: '👤' },
  { name: 'My Learning', href: '/MyLearning/userlearning', icon: '📚' },
  { name: 'My Certificates', href: '/mycertificate/usercertificate', icon: '🏆' },
  { name: 'My Cart', href: '/usercart/mycart', icon: '🛒' },
  { name: 'Wishlist', href: '/userwishlist/mywishlist', icon: '❤️' },
  { name: 'Settings', href: '/settings', icon: '⚙️' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 flex flex-col sticky top-0 overflow-hidden">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-gray-200 shrink-0">
        <h2 className="text-xl font-bold text-gray-900">Dashboard</h2>
        {user && (
          <p className="text-sm text-gray-600 mt-1">{user.name || 'User'}</p>
        )}
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {sidebarItems.map((item) => {
            // Check if current pathname matches or starts with the item href
            const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
            return (
              <li key={item.href}>
                {isActive ? (
                  <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-teal-dark to-teal-deep font-medium text-black cursor-default underline">
                    {item.icon && (
                      <span className="text-lg text-black">
                        {item.icon}
                      </span>
                    )}
                    <span className="text-black underline">
                      {item.name}
                    </span>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 text-gray-700 hover:bg-gray-100"
                  >
                    {item.icon && (
                      <span className="text-lg text-gray-700">
                        {item.icon}
                      </span>
                    )}
                    <span className="text-gray-700">
                      {item.name}
                    </span>
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Logout Button - Fixed at bottom */}
      <div className="p-4 border-t border-gray-200 bg-white shrink-0">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#164e4b] hover:bg-red-600 text-white rounded-lg transition-colors duration-200 font-medium"
        >
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  )
}

