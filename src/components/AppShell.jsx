import React, { useState, useEffect } from 'react'
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useToast } from '../contexts/ToastContext'
import { 
  BarChart3, 
  Users, 
  FileText, 
  Target, 
  Settings, 
  LogOut,
  Menu,
  X,
  Microscope,
  Bell,
  Search,
  HelpCircle,
  ChevronDown
} from 'lucide-react'

const AppShell = () => {
  const { user, logout } = useAuth()
  const { success } = useToast()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const location = useLocation()

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuOpen && !event.target.closest('.user-menu-container')) {
        setUserMenuOpen(false)
      }
      if (notificationsOpen && !event.target.closest('.notifications-container')) {
        setNotificationsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [userMenuOpen, notificationsOpen])

  // Mock notifications data
  useEffect(() => {
    setNotifications([
      {
        id: 1,
        title: 'Campaign completed',
        message: 'Your outbound campaign "Q4 Biotech VCs" has completed',
        time: '2 hours ago',
        read: false
      },
      {
        id: 2,
        title: 'New content published',
        message: 'Your whitepaper "CRISPR Applications in Pharma" is now live',
        time: '1 day ago',
        read: true
      }
    ])
  }, [])

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    { name: 'Campaigns', href: '/campaigns', icon: Target },
    { name: 'Content', href: '/content', icon: FileText },
    { name: 'Marketplace', href: '/marketplace', icon: Users },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const handleLogout = () => {
    logout()
    success('Successfully logged out')
  }

  const toggleNotifications = () => {
    setNotificationsOpen(!notificationsOpen)
    setUserMenuOpen(false)
  }

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen)
    setNotificationsOpen(false)
  }

  const toggleSearch = () => {
    setSearchOpen(!searchOpen)
  }

  return (
    <div className="flex h-screen bg-bg">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm transition-opacity"></div>
        </div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface transform transition-transform duration-200 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0 border-r border-gray-800
        ${sidebarOpen ? 'translate-x-0 shadow-lg' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <Microscope className="h-8 w-8 text-accent" />
            <span className="text-lg font-semibold text-white">BioMarketer</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-gray-700"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              const Icon = item.icon
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-all duration-150
                    ${isActive 
                      ? 'bg-primary text-white shadow-md' 
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <Icon className={`h-5 w-5 mr-3 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  {item.name}
                </Link>
              )
            })}
          </div>
        </nav>

        <div className="absolute bottom-0 w-full p-3 border-t border-gray-700">
          <div className="flex items-center px-3 py-2 text-sm text-gray-300 user-menu-container">
            <button 
              className="flex items-center w-full focus:outline-none"
              onClick={toggleUserMenu}
            >
              <div className="flex-shrink-0 mr-3">
                <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-medium">
                  {user.name.charAt(0)}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{user.name}</p>
                <p className="text-xs text-gray-400 truncate">{user.email}</p>
              </div>
              <ChevronDown className="h-4 w-4 text-gray-400 ml-1" />
            </button>
            
            {/* User dropdown menu (mobile only in sidebar) */}
            {userMenuOpen && (
              <div className="lg:hidden absolute bottom-16 left-3 right-3 bg-surface-light rounded-lg shadow-dropdown border border-gray-700 py-1 animate-slide-up z-10">
                <Link to="/settings/profile" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 w-full text-left">
                  Your Profile
                </Link>
                <Link to="/settings/subscription" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 w-full text-left">
                  Subscription
                </Link>
                <button
                  onClick={handleLogout}
                  className="block px-4 py-2 text-sm text-red-400 hover:bg-gray-700 w-full text-left flex items-center"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-surface border-b border-gray-700 sticky top-0 z-30">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6">
            {/* Mobile menu button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-700"
              aria-label="Open sidebar"
            >
              <Menu className="h-6 w-6" />
            </button>
            
            {/* Logo (mobile only) */}
            <div className="flex items-center space-x-2 lg:hidden">
              <Microscope className="h-6 w-6 text-accent" />
              <span className="font-semibold text-white">BioMarketer</span>
            </div>
            
            {/* Search bar (desktop) */}
            <div className="hidden lg:flex flex-1 max-w-lg mx-4">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="input-field pl-10 w-full py-2 bg-surface-dark"
                  placeholder="Search campaigns, content, marketers..."
                />
              </div>
            </div>
            
            {/* Right side actions */}
            <div className="flex items-center space-x-3">
              {/* Search button (mobile) */}
              <button
                onClick={toggleSearch}
                className="lg:hidden text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-700"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>
              
              {/* Help button */}
              <button
                className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-700"
                aria-label="Help"
              >
                <HelpCircle className="h-5 w-5" />
              </button>
              
              {/* Notifications */}
              <div className="relative notifications-container">
                <button
                  onClick={toggleNotifications}
                  className="text-gray-400 hover:text-white p-1 rounded-full hover:bg-gray-700 relative"
                  aria-label="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  {notifications.some(n => !n.read) && (
                    <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
                  )}
                </button>
                
                {/* Notifications dropdown */}
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-surface-light rounded-lg shadow-dropdown border border-gray-700 py-1 animate-slide-down z-10">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <h3 className="text-sm font-medium text-white">Notifications</h3>
                    </div>
                    <div className="max-h-60 overflow-y-auto">
                      {notifications.length > 0 ? (
                        notifications.map((notification) => (
                          <div 
                            key={notification.id} 
                            className={`px-4 py-3 hover:bg-gray-700 ${!notification.read ? 'bg-surface-dark' : ''}`}
                          >
                            <div className="flex items-start">
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white">{notification.title}</p>
                                <p className="text-xs text-gray-400 mt-0.5">{notification.message}</p>
                                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                              </div>
                              {!notification.read && (
                                <span className="h-2 w-2 bg-primary rounded-full"></span>
                              )}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="px-4 py-3 text-sm text-gray-400 text-center">
                          No notifications
                        </div>
                      )}
                    </div>
                    <div className="px-4 py-2 border-t border-gray-700">
                      <Link to="/notifications" className="text-xs text-primary hover:text-primary-light block text-center">
                        View all notifications
                      </Link>
                    </div>
                  </div>
                )}
              </div>
              
              {/* User menu (desktop) */}
              <div className="hidden lg:block relative user-menu-container">
                <button 
                  className="flex items-center space-x-2 focus:outline-none"
                  onClick={toggleUserMenu}
                >
                  <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-medium">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium text-white hidden xl:block">{user.name}</span>
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </button>
                
                {/* User dropdown menu */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-surface-light rounded-lg shadow-dropdown border border-gray-700 py-1 animate-slide-down z-10">
                    <div className="px-4 py-2 border-b border-gray-700">
                      <p className="text-sm font-medium text-white truncate">{user.name}</p>
                      <p className="text-xs text-gray-400 truncate">{user.email}</p>
                    </div>
                    <Link to="/settings/profile" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">
                      Your Profile
                    </Link>
                    <Link to="/settings/subscription" className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700">
                      Subscription
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block px-4 py-2 text-sm text-red-400 hover:bg-gray-700 w-full text-left flex items-center"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          {/* Mobile search bar */}
          {searchOpen && (
            <div className="px-4 pb-3 lg:hidden animate-slide-down">
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  className="input-field pl-10 w-full py-2 bg-surface-dark"
                  placeholder="Search..."
                  autoFocus
                />
              </div>
            </div>
          )}
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto bg-bg">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppShell
