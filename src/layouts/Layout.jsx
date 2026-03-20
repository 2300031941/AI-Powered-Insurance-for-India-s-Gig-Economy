import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  AlertTriangle, 
  FileCheck, 
  CreditCard, 
  ShieldCheck, 
  BarChart3, 
  Menu,
  X,
  Bell,
  LogOut,
  ChevronRight
} from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/disruption', icon: AlertTriangle, label: 'Disruption' },
  { path: '/claim-trigger', icon: FileCheck, label: 'Claims' },
  { path: '/payout', icon: CreditCard, label: 'Payouts' },
  { path: '/fraud-detection', icon: ShieldCheck, label: 'Fraud AI' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { user, activePolicy, notifications, systemStatus } = useApp()
  const navigate = useNavigate()

  const getStatusColor = () => {
    switch (systemStatus) {
      case 'monitoring': return 'bg-success'
      case 'risk_detected': return 'bg-warning'
      case 'claim_processing': return 'bg-primary-500'
      default: return 'bg-success'
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className="fixed lg:relative z-50 w-72 h-screen bg-dark-card border-r border-dark-border flex flex-col"
      >
        {/* Logo */}
        <div className="p-6 border-b border-dark-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold gradient-text">GigShield</h1>
              <p className="text-xs text-dark-textMuted">Income Protection</p>
            </div>
          </div>
        </div>

        {/* User Info */}
        {user && activePolicy && (
          <div className="p-4 border-b border-dark-border">
            <div className="glass-card p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold">
                  {user.name?.charAt(0) || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{user.name}</p>
                  <p className="text-xs text-dark-textMuted capitalize">{user.platform}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-dark-textMuted">Weekly Premium</span>
                <span className="text-success font-semibold">₹{activePolicy.weeklyPremium}</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                    : 'text-dark-textMuted hover:bg-dark-cardHover hover:text-dark-text'
                }`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              <ChevronRight className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100" />
            </NavLink>
          ))}
        </nav>

        {/* System Status */}
        <div className="p-4 border-t border-dark-border">
          <div className="glass-card p-4">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${getStatusColor()} animate-pulse`} />
              <div className="flex-1">
                <p className="text-sm font-medium capitalize">{systemStatus.replace('_', ' ')}</p>
                <p className="text-xs text-dark-textMuted">Real-time monitoring</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logout */}
        <div className="p-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-dark-textMuted hover:bg-danger/10 hover:text-danger transition-all duration-300"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Exit Dashboard</span>
          </button>
        </div>
      </motion.aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-dark-bg/80 backdrop-blur-xl border-b border-dark-border">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-dark-cardHover transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="flex-1" />

            <div className="flex items-center gap-4">
              {/* Notifications */}
              <div className="relative">
                <button className="p-2 rounded-lg hover:bg-dark-cardHover transition-colors">
                  <Bell className="w-5 h-5 text-dark-textMuted" />
                </button>
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-danger rounded-full text-xs flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
