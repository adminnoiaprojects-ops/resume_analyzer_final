import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  FileSearch,
  History,
  Layout,
  Settings,
  Sparkles,
  Menu,
  X,
  LogOut,
} from 'lucide-react'
import { signOut } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { cn } from '../../lib/utils'
import { UpgradeModal } from '../ui/UpgradeModal'
import { GlowBackground } from '../ui/Animations'

const navItems = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/upload', label: 'Analyze Resume', icon: FileSearch },
  { to: '/dashboard/history', label: 'Resume History', icon: History },
  { to: '/dashboard/templates', label: 'Templates', icon: Layout },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [upgradeOpen, setUpgradeOpen] = useState(false)
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await signOut(auth)
    navigate('/login')
  }

  return (
    <div className="relative min-h-screen bg-black">
      <GlowBackground />

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 flex h-full w-64 flex-col border-r border-white/5 bg-black/80 backdrop-blur-xl transition-transform duration-300 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between p-6">
          <NavLink to="/" className="text-lg font-medium tracking-tight">
            ResumeFlow
          </NavLink>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-white/40 hover:text-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-300',
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-white/50 hover:bg-white/5 hover:text-white/80'
                )
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="space-y-2 p-4">
          <button
            onClick={() => setUpgradeOpen(true)}
            className="flex w-full items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-white/70 transition-all hover:bg-white/10 hover:text-white"
          >
            <Sparkles size={18} />
            Upgrade
          </button>
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/40 transition-all hover:bg-white/5 hover:text-white/70"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-white/5 bg-black/60 px-6 py-4 backdrop-blur-xl">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-white/50 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <button
            onClick={() => setUpgradeOpen(true)}
            className="hidden items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-sm text-white/60 transition-all hover:border-white/20 hover:text-white sm:flex"
          >
            <Sparkles size={14} />
            Pro
          </button>
        </header>

        <main className="p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <UpgradeModal open={upgradeOpen} onClose={() => setUpgradeOpen(false)} />
    </div>
  )
}
