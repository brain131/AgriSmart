import React from 'react'
import { Link } from 'react-router-dom'
import { Sprout, ShieldCheck } from 'lucide-react'

function Footer() {
  return (
    <footer className="w-full bg-[#eaf7ea] text-slate-700">
      {/* Mobile Footer */}
      <div className="lg:hidden w-full px-4 pb-6">
        <div className="w-full rounded-2xl bg-[#d5eed5] px-5 py-8 text-center space-y-5">
          <Link to="/" className="inline-flex items-center justify-center gap-2">
            <span className="w-6 h-6 rounded-md bg-[#0d6e32] text-white flex items-center justify-center">
              <Sprout className="w-3.5 h-3.5" />
            </span>
            <span className="font-bold text-slate-900 text-sm tracking-tight">
              AgriSmart
            </span>
          </Link>

          <div className="space-y-1.5">
            <h3 className="text-[11px] font-semibold text-slate-800">Quick Links</h3>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>
                <Link to="/" className="hover:text-[#0d6e32]">
                  Home
                </Link>
              </li>
              <li>
                <a href="#diagnostics" className="hover:text-[#0d6e32]">
                  Crop Guide
                </a>
              </li>
              <li>
                <a href="#metrics" className="hover:text-[#0d6e32]">
                  Weather
                </a>
              </li>
              <li>
                <a href="#cta" className="hover:text-[#0d6e32]">
                  Dashboard
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-[11px] font-semibold text-slate-800">Company</h3>
            <ul className="space-y-1 text-xs text-slate-600">
              <li>
                <a href="#cta" className="hover:text-[#0d6e32]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#metrics" className="hover:text-[#0d6e32]">
                  Field Sensors
                </a>
              </li>
              <li>
                <a href="#diagnostics" className="hover:text-[#0d6e32]">
                  Agronomy Blog
                </a>
              </li>
              <li>
                <a href="#cta" className="hover:text-[#0d6e32]">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div className="pt-2 space-y-1 text-[10px] text-slate-500">
            <p>© 2025 AgriSmart Inc.</p>
            <div className="flex items-center justify-center gap-3">
              <a href="#cta" className="hover:text-slate-800">
                Privacy
              </a>
              <a href="#cta" className="hover:text-slate-800">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Footer */}
      <div className="hidden lg:block w-full bg-[#e3f4e3] border-t border-emerald-900/10">
        <div className="w-full max-w-[1440px] mx-auto px-12 pt-10 pb-8">
          <div className="grid grid-cols-12 gap-8 pb-8 border-b border-emerald-900/10">
            <div className="col-span-5 space-y-3">
              <Link to="/" className="inline-flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-[#157f3d] text-white flex items-center justify-center">
                  <Sprout className="w-3.5 h-3.5" />
                </span>
                <span className="font-bold text-slate-900 text-sm tracking-tight">
                  AgriSmart
                </span>
              </Link>

              <p className="text-xs leading-relaxed text-slate-600 max-w-xs">
                Intelligent agronomy platform bringing live soil probes, drone telemetry, and yield crop models for sustainable, high-yield agriculture.
              </p>

              <div className="flex items-center gap-1.5 text-[11px] text-slate-600 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#157f3d] shrink-0" />
                <span>ISO 27001 Certified Ag-Data Security</span>
              </div>
            </div>

            <div className="col-span-3 space-y-2">
              <h3 className="text-xs font-bold text-slate-900">Quick Links</h3>
              <ul className="space-y-1.5 text-xs text-slate-600">
                <li>
                  <Link to="/" className="hover:text-[#157f3d] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <a href="#diagnostics" className="hover:text-[#157f3d] transition-colors">
                    Crop guide
                  </a>
                </li>
                <li>
                  <a href="#metrics" className="hover:text-[#157f3d] transition-colors">
                    Weather
                  </a>
                </li>
                <li>
                  <a href="#cta" className="hover:text-[#157f3d] transition-colors">
                    Dashboard
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-4 space-y-2">
              <h3 className="text-xs font-bold text-slate-900">Company</h3>
              <ul className="space-y-1.5 text-xs text-slate-600">
                <li>
                  <a href="#cta" className="hover:text-[#157f3d] transition-colors">
                    About AgriSmart
                  </a>
                </li>
                <li>
                  <a href="#diagnostics" className="hover:text-[#157f3d] transition-colors">
                    Agronomy Network
                  </a>
                </li>
                <li>
                  <a href="#cta" className="hover:text-[#157f3d] transition-colors">
                    Security &amp; Compliance
                  </a>
                </li>
                <li>
                  <a href="#cta" className="hover:text-[#157f3d] transition-colors">
                    Contact Field Support
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-5 flex items-center justify-between text-[11px] text-slate-500">
            <p>© 2026 AgriSmart Global Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#cta" className="hover:text-slate-800 transition-colors">
                Privacy Policy
              </a>
              <a href="#cta" className="hover:text-slate-800 transition-colors">
                Terms of Service
              </a>
              <a href="#cta" className="hover:text-slate-800 transition-colors">
                Farm Data Rights
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer