import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Sprout, Menu, X, LogOut } from 'lucide-react'
import { logoutUser } from '../firebase'

function Navbar({ user, role }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const dashboardPath =
    role === 'agronomist' ? '/SupportDashboard' : '/FarmerDashboard'

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Crop guide', to: '/CropGuides' },
    { label: 'Weather', to: '/Weather' },
    { label: 'Dashboard', to: user ? dashboardPath : '/Login' },
  ]

  const handleLogout = async () => {
    setMenuOpen(false)
    try {
      await logoutUser()
    } catch (err) {
      console.error('Logout error:', err)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-[#eaf7ea]/95 backdrop-blur border-b border-emerald-900/5">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="AgriSmart Home">
          <span className="w-6 h-6 rounded-md bg-[#157f3d] text-white flex items-center justify-center">
            <Sprout className="w-3.5 h-3.5" />
          </span>
          <span className="font-bold text-slate-900 text-sm sm:text-base tracking-tight">
            AgriSmart
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5 text-xs font-medium">
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'px-3.5 py-1.5 rounded-full bg-[#157f3d] text-white font-semibold'
                  : 'px-3.5 py-1.5 rounded-full text-slate-700 hover:bg-emerald-900/5 transition-colors'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="px-3.5 py-1.5 rounded-full lg:rounded-md bg-[#0b662e] hover:bg-[#085224] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out</span>
            </button>
          ) : (
            <Link
              to="/Login"
              className="px-3.5 py-1.5 rounded-full lg:rounded-md bg-white border border-emerald-900/10 text-slate-800 hover:bg-emerald-50 text-xs font-medium transition-colors"
            >
              Log in
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center text-slate-800 hover:bg-emerald-900/5 transition-colors"
          >
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden w-full bg-[#eaf7ea] border-t border-emerald-900/10 px-4 py-3 flex flex-col gap-1.5"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'px-3 py-2 rounded-lg bg-[#0d6e32] text-white text-xs font-semibold'
                  : 'px-3 py-2 rounded-lg text-slate-700 hover:bg-emerald-900/5 text-xs font-medium'
              }
            >
              {item.label}
            </NavLink>
          ))}

          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="mt-1 px-3 py-2 rounded-lg bg-[#0b662e] hover:bg-[#085224] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out</span>
            </button>
          )}
        </nav>
      )}
    </header>
  )
}

export default Navbar