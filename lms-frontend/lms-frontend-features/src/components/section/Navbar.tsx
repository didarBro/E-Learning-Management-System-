'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { ShoppingCart, Bell } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { clearUser } from '@/features/user/userSlice'

export default function Navbar() {
  const pathname = usePathname()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false)
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState<boolean>(false)
  const [isNotificationDropdownOpen, setIsNotificationDropdownOpen] = useState<boolean>(false)
  const user=useSelector((state:any)=>state.user.name)
  const dispatch=useDispatch()
  const { getCartItemCount } = useCart()
  const cartItemCount = getCartItemCount()

  // Mock notifications data
  const mockNotifications = [
    {
      id: 1,
      title: 'New Course Available',
      message: 'Introduction to React has been added to your wishlist',
      time: '2 hours ago',
      read: false,
      type: 'course'
    },
    {
      id: 2,
      title: 'Assignment Due Soon',
      message: 'Your assignment for "Web Development Basics" is due in 2 days',
      time: '5 hours ago',
      read: false,
      type: 'assignment'
    },
    {
      id: 3,
      title: 'Course Completed',
      message: 'Congratulations! You completed "JavaScript Fundamentals"',
      time: '1 day ago',
      read: true,
      type: 'achievement'
    },
    {
      id: 4,
      title: 'New Message',
      message: 'You have a new message from your instructor',
      time: '2 days ago',
      read: true,
      type: 'message'
    },
    {
      id: 5,
      title: 'Certificate Ready',
      message: 'Your certificate for "Full Stack Development" is ready to download',
      time: '3 days ago',
      read: false,
      type: 'certificate'
    }
  ]

  const unreadCount = mockNotifications.filter(n => !n.read).length

  const logout=()=>{
    dispatch(
      clearUser()
    )
  }

  // Check if navbar should be hidden (after all hooks are called)
  const isInstructorDashboard = pathname?.startsWith('/instructor/dashboard')
  const shouldHideNavbar = pathname === '/login' || pathname === '/register' || isInstructorDashboard

  // Simple logic: transparent for home page, white for other pages
  const isHomePage = pathname === '/'
  const navBgColor = isHomePage ? 'bg-transparent' : 'bg-white'
  const textColor = 'text-gray-900'

  // Function to get user initials (first and last letter of name)
  const getUserInitials = (name: string | undefined): string => {
    if (!name) return ''
    const trimmedName = name.trim()
    if (trimmedName.length === 0) return ''
    if (trimmedName.length === 1) return trimmedName[0].toUpperCase()
    return (trimmedName[0] + trimmedName[trimmedName.length - 1]).toUpperCase()
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      
      if (isProfileDropdownOpen && !target.closest('.profile-dropdown-container')) {
        setIsProfileDropdownOpen(false)
      }
      
      if (isNotificationDropdownOpen && !target.closest('.notification-dropdown-container')) {
        setIsNotificationDropdownOpen(false)
      }
    }

    if (isProfileDropdownOpen || isNotificationDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isProfileDropdownOpen, isNotificationDropdownOpen])

  // Hide navbar on login and register pages (after all hooks)
  if (shouldHideNavbar) {
    return null
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${navBgColor} transition-all duration-500 ease-in-out ${isHomePage ? 'backdrop-blur-sm' : 'shadow-md'}`}>
      {/* Top dark grey bar for non-home pages with white background */}
      {!isHomePage && (
        <div className="h-1 bg-gray-800"></div>
      )}
      <div className="px-4 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center transition-opacity duration-500 hover:opacity-80 cursor-pointer">
            <span className={`${textColor} text-xl sm:text-2xl md:text-3xl font-bold`}>
              Smart-Learn
            </span>
          </Link>

          {/* Desktop Menu */}
          <ul className={`hidden lg:flex items-center gap-6 lg:gap-8 xl:gap-10 ${textColor} text-sm lg:text-base transition-colors duration-500`}>
            <li>
              <Link href="/" className="hover:text-yellow-400 transition-colors duration-200 font-medium">
                Home
              </Link>
            </li>
            <li>
              <a href="#courses" className="hover:text-yellow-400 transition-colors duration-200 font-medium">
                Courses
              </a>
            </li>
            <li>
              <Link href="/instructor/ourinstructor" className="hover:text-yellow-400 transition-colors duration-200 font-medium">
                Instructors
              </Link>
            </li>
          </ul>

          {/* Cart and Profile/Login Buttons - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Cart Button */}
            <Link 
              href="/shop/studetnshop"
              className={`relative flex items-center justify-center w-10 h-10 ${textColor === 'text-white' ? 'bg-white/20' : 'bg-gray-900/20'} hover:bg-yellow-400 transition-colors duration-500 border ${textColor === 'text-white' ? 'border-white/30' : 'border-gray-900/30'} hover:border-yellow-400 rounded-full`}
              aria-label="Shopping Cart"
            >
              <ShoppingCart 
                size={20} 
                className={textColor === 'text-white' ? 'text-white' : 'text-gray-900'} 
              />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount > 9 ? '9+' : cartItemCount}
                </span>
              )}
            </Link>

            {/* Notification Button - Only show when logged in */}
            {user && (
              <div className="relative notification-dropdown-container">
                <button
                  onClick={() => setIsNotificationDropdownOpen(!isNotificationDropdownOpen)}
                  className={`relative flex items-center justify-center w-10 h-10 ${textColor === 'text-white' ? 'bg-white/20' : 'bg-gray-900/20'} hover:bg-yellow-400 transition-colors duration-500 border ${textColor === 'text-white' ? 'border-white/30' : 'border-gray-900/30'} hover:border-yellow-400 rounded-full`}
                  aria-label="Notifications"
                >
                  <Bell 
                    size={20} 
                    className={textColor === 'text-white' ? 'text-white' : 'text-gray-900'} 
                  />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>
                
                {/* Notification Dropdown */}
                {isNotificationDropdownOpen && (
                  <div className={`absolute right-0 mt-2 w-80 ${textColor === 'text-white' ? 'bg-teal-900/95 border-white/10' : 'bg-white/95 border-gray-900/10'} backdrop-blur-sm rounded-xl shadow-xl border transition-colors duration-500 z-50 max-h-96 overflow-hidden flex flex-col`}>
                    {/* Header */}
                    <div className="px-4 py-3 border-b border-gray-500/20 flex items-center justify-between">
                      <h3 className={`text-sm font-semibold ${textColor === 'text-white' ? 'text-violet-300' : 'text-violet-600'}`}>
                        Notifications
                      </h3>
                      {unreadCount > 0 && (
                        <button
                          onClick={() => {}}
                          className="text-xs text-yellow-400 hover:text-yellow-300 transition-colors"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>

                    {/* Notifications List */}
                    <div className="overflow-y-auto flex-1">
                      {mockNotifications.length > 0 ? (
                        <div className="py-2">
                          {mockNotifications.map((notification) => (
                            <div
                              key={notification.id}
                              className={`px-4 py-3 hover:bg-gray-500/10 transition-colors duration-200 cursor-pointer border-b border-gray-500/10 ${
                                !notification.read ? 'bg-blue-50/10' : ''
                              }`}
                              onClick={() => {
                                // Handle notification click
                                setIsNotificationDropdownOpen(false)
                              }}
                            >
                              <div className="flex items-start gap-3">
                                <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                                  !notification.read ? 'bg-blue-500' : 'bg-transparent'
                                }`}></div>
                                <div className="flex-1 min-w-0">
                                  <div className={`text-sm font-semibold ${textColor === 'text-white' ? 'text-gray-200' : 'text-gray-900'} mb-1`}>
                                    {notification.title}
                                  </div>
                                  <div className={`text-xs ${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-600'} mb-1 line-clamp-2`}>
                                    {notification.message}
                                  </div>
                                  <div className={`text-xs ${textColor === 'text-white' ? 'text-gray-500' : 'text-gray-500'}`}>
                                    {notification.time}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="px-4 py-8 text-center">
                          <p className={`text-sm ${textColor === 'text-white' ? 'text-gray-400' : 'text-gray-600'}`}>
                            No notifications
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="px-4 py-3 border-t border-gray-500/20">
                      <Link
                        href="/notifications"
                        onClick={() => setIsNotificationDropdownOpen(false)}
                        className={`block text-center text-sm ${textColor === 'text-white' ? 'text-violet-300' : 'text-violet-600'} hover:text-yellow-400 transition-colors duration-200 font-medium`}
                      >
                        View all notifications
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Profile/Login Button */}
            {user ? (
            <div className="relative profile-dropdown-container">
              <button
                onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                className={`flex items-center justify-center w-10 h-10 ${textColor === 'text-white' ? 'bg-white/20' : 'bg-gray-900/20'} hover:bg-yellow-400 transition-colors duration-500 border ${textColor === 'text-white' ? 'border-white/30' : 'border-gray-900/30'} hover:border-yellow-400 rounded-full font-semibold text-sm`}
              >
                {getUserInitials(user)}
              </button>
              {isProfileDropdownOpen && (
                <div className={`absolute right-0 mt-2 w-64 ${textColor === 'text-white' ? 'bg-teal-900/95 border-white/10' : 'bg-white/95 border-gray-900/10'} backdrop-blur-sm rounded-xl shadow-xl border transition-colors duration-500 z-50`}>
                  {/* User Profile Section */}
                  <div className="px-4 py-4 border-b border-gray-500/20">
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center justify-center w-12 h-12 ${textColor === 'text-white' ? 'bg-white/20' : 'bg-gray-900/20'} rounded-full font-semibold text-base`}>
                        {getUserInitials(user)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-semibold ${textColor === 'text-white' ? 'text-violet-300' : 'text-violet-600'} truncate`}>
                          {user || 'User'}
                        </div>
                        <div className={`text-xs ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-600'} truncate`}>
                          {user.email || ''}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Links */}
                  <div className="py-2">
                    {/* Dashboard Link
                    <Link
                      href="/dashboard"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      📊 Dashboard
                    </Link> */}

                    {/* My Profile */}
                    <Link
                      href="/userprofile/myprofile"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      👤 My Profile
                    </Link>
                    {/* My Learning */}
                    <Link
                      href="/MyLearning/userlearning"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      📚 My Learning
                    </Link>

                    {/* My Certificates */}
                    <Link
                      href="/mycertificate/usercertificate"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      🏆 My Certificates
                    </Link>

                    {/* My Cart */}
                    <Link
                      href="/usercart/mycart"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      🛒 My Cart
                    </Link>

                    {/* Wishlist */}
                    <Link
                      href="/userwishlist/mywishlist"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      ❤️ Wishlist
                    </Link>
                    
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-500/20"></div>

                  {/* Additional Links */}
                  <div className="py-2">
                    {/* <Link
                      href="/notifications"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      🔔 Notifications
                    </Link> */}
                    <Link
                      href="/settings"
                      className={`block px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                      onClick={() => setIsProfileDropdownOpen(false)}
                    >
                      ⚙️ Settings
                    </Link>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-500/20"></div>

                  {/* Log Out */}
                  <div className="py-2">
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium text-sm`}
                    >
                      Log Out
                    </button>
                  </div>
                </div>
              )}
            </div>
            ) : (
              <>
                <Link href="/login" className={`${textColor} text-sm lg:text-base font-medium hover:text-gray-700 transition-colors duration-500 px-4 lg:px-6 py-1.5 lg:py-2 rounded`}>
                  Login
                </Link>
                <Link href="/register?type=student" className="bg-blue-600 hover:bg-blue-700 text-white text-sm lg:text-base font-medium transition-colors duration-500 px-4 lg:px-6 py-1.5 lg:py-2 rounded-4xl sm:rounded-4xl">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden ${textColor} p-2 hover:bg-gray-500/10 rounded-lg transition-colors duration-500`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden mt-4 ${textColor === 'text-white' ? 'bg-teal-900/95 border-white/10' : 'bg-white/95 border-gray-900/10'} backdrop-blur-sm rounded-lg shadow-xl border transition-colors duration-500`}>
            <ul className={`flex flex-col ${textColor} py-4 transition-colors duration-500`}>
              <li>
                <Link
                  href="/"
                  className="block px-6 py-3 hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  href="#courses"
                  className="block px-6 py-3 hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Courses
                </a>
              </li>
              <li>
                <Link
                  href="/instructor/ourinstructor"
                  className="block px-6 py-3 hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Instructors
                </Link>
              </li>
              <li>
                <Link
                  href="/shop/studetnshop"
                  className={`flex items-center gap-3 px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium relative`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="relative">
                    <ShoppingCart size={20} />
                    {cartItemCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {cartItemCount > 9 ? '9+' : cartItemCount}
                      </span>
                    )}
                  </div>
                  <span>Shop</span>
                </Link>
              </li>
              {/* Notification Link - Mobile - Only show when logged in */}
              {user && (
                <li>
                  <Link
                    href="/notifications"
                    className={`flex items-center gap-3 px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium relative`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <div className="relative">
                      <Bell size={20} />
                      {unreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                          {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                      )}
                    </div>
                    <span>Notifications {unreadCount > 0 && `(${unreadCount})`}</span>
                  </Link>
                </li>
              )}
              {user ? (
                <>
                  {/* User Profile Section - Mobile */}
                  <li className="px-6 py-4 border-t border-gray-500/20">
                    <div className="flex items-center gap-3">
                      <div className={`flex items-center justify-center w-12 h-12 ${textColor === 'text-white' ? 'bg-white/20' : 'bg-gray-900/20'} rounded-full font-semibold text-base`}>
                        {getUserInitials(user.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-semibold ${textColor === 'text-white' ? 'text-violet-300' : 'text-violet-600'} truncate`}>
                          {user.name || 'User'}
                        </div>
                        <div className={`text-xs ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-600'} truncate`}>
                          {user.email || ''}
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* Navigation Links - Mobile */}
                  <li>
                    <Link
                      href="/MyLearning/userlearning"
                      className={`block px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      My learning
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/usercart/mycart"
                      className={`block px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      My cart
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/wishlist"
                      className={`block px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Wishlist
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/teach"
                      className={`block px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Teach on Udemy
                    </Link>
                  </li>

                  {/* Divider */}
                  <li className="border-t border-gray-500/20 my-2"></li>

                  {/* Additional Links - Mobile */}
                  <li>
                    <Link
                      href="/notifications"
                      className={`block px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Notifications
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/messages"
                      className={`block px-6 py-3 ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} hover:bg-gray-500/10 hover:text-yellow-400 transition-colors duration-200 font-medium`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Messages
                    </Link>
                  </li>

                  {/* Divider */}
                  <li className="border-t border-gray-500/20 my-2"></li>

                  {/* Log Out - Mobile */}
                  <li className="px-6 py-3">
                    <button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className={`block text-center w-full ${textColor === 'text-white' ? 'text-gray-300' : 'text-gray-700'} font-medium hover:text-yellow-400 transition-colors duration-200 border ${textColor === 'text-white' ? 'border-white/30' : 'border-gray-900/30'} hover:border-yellow-400 px-6 py-2 rounded-lg`}
                    >
                      Log Out
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li className="px-6 py-3">
                    <Link
                      href="/login"
                      className={`block text-center ${textColor} font-medium hover:text-yellow-400 transition-colors duration-200 px-6 py-2 rounded-lg`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                  </li>
                  <li className="px-6 py-3">
                    <Link
                      href="/register"
                      className="block text-center bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors duration-200 px-6 py-2 rounded-4xl sm:rounded-4xl"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        )}
      </div>
    </nav>
  )
}

