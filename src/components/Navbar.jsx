import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Sprout, Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { label: 'Home', to: '/', mobileOnly: false },
    { label: 'Crop guide', to: '/CropGuides', mobileOnly: false },
    { label: 'Weather', href: '/Weather', mobileOnly: false },
    { label: 'Dashboard', href: '/Dashboard', mobileOnly: false },
  ]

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
          {navLinks.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                end
                className={({ isActive }) =>
                  isActive
                    ? 'px-3.5 py-1.5 rounded-full bg-[#157f3d] text-white font-semibold'
                    : 'px-3.5 py-1.5 rounded-full text-slate-700 hover:bg-emerald-900/5 transition-colors'
                }
              >
                {item.label}
              </NavLink>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="px-3.5 py-1.5 rounded-full text-slate-700 hover:text-slate-900 hover:bg-emerald-900/5 transition-colors"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#cta"
            className="px-3.5 py-1.5 rounded-full lg:rounded-md bg-white border border-emerald-900/10 text-slate-800 hover:bg-emerald-50 text-xs font-medium transition-colors"
          >
            Log in
          </a>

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
          {navLinks.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                end
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 rounded-lg bg-[#0d6e32] text-white text-xs font-semibold"
              >
                {item.label}
              </NavLink>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2 rounded-lg text-slate-700 hover:bg-emerald-900/5 text-xs font-medium"
              >
                {item.label}
              </a>
            )
          )}
        </nav>
      )}
    </header>
  )
}

export default Navbar