import React, { useState } from 'react'
import {
  ArrowRight,
  ChevronDown,
  IdCard,
  Mountain,
  Lock,
  Eye,
  EyeOff,
  Check,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import IMG from '../assets/Login.jpeg'


function Login() {
  const [role, setRole] = useState('Farmer')
  const [email, setEmail] = useState('smartfarm45@gmail.com')
  const [password, setPassword] = useState('******')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberWorkstation, setRememberWorkstation] = useState(true)
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      setStatusMessage('Please enter both your email and password.')
      return
    }
    setStatusMessage(`Signed in as ${role} (${email.trim()}).`)
  }

  return (
    <div className="w-full bg-[#e8f7e8] text-slate-900">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
          {/* Left / Top Hero Banner Card */}
       <section className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-[#193824] text-white min-h-[260px] sm:min-h-[320px] lg:min-h-[560px] flex flex-col justify-between p-6 sm:p-8 lg:p-11 shadow-sm">
  <img
    src={IMG}
    alt="Aerial view of irrigated agricultural field rows"
    className="absolute inset-0 w-full h-full object-cover contrast-105 pointer-events-none"
  />
  <div
    aria-hidden="true"
    className="absolute inset-0 bg-gradient-to-b from-[#173522]/60 via-[#183823]/40 to-[#122b1b]/80 pointer-events-none"
  />

  <div className="relative z-10 max-w-lg space-y-3 pt-10 lg:pt-0">
    <h1 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
      Autonomous Precision Agriculture at Scale
    </h1>
    <p className="text-xs sm:text-sm leading-relaxed text-emerald-50/90 max-w-md">
      Empowering 45,000+ growers across 35 countries with real-time sensor meshes, predictive microclimate alerts, and AI-driven yield optimization.
    </p>
  </div>
</section>

          {/* Right / Bottom Sign-In Form Card */}
          <section className="lg:col-span-5 bg-white rounded-2xl border border-emerald-900/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-center shadow-sm">
            <div className="w-full max-w-md mx-auto space-y-5">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                  Sign in to your farm
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Enter your credentials to access live field telemetry and AI agronomist controls.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Account Role */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="account-role"
                      className="text-[11px] font-bold text-slate-700"
                    >
                      Account Role
                    </label>
                    <span className="px-2 py-0.5 rounded-full bg-[#dcfce7] text-[#157f3d] text-[10px] font-semibold">
                      Field Operator
                    </span>
                  </div>

                  <div className="relative">
                    <IdCard className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="account-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full appearance-none pl-10 pr-9 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs sm:text-sm font-medium text-slate-800 outline-none focus:border-[#157f3d] cursor-pointer"
                    >
                      <option value="Farmer">Farmer</option>
                      <option value="Agronomist">Agronomist</option>
                      <option value="Farm Manager">Farm Manager</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="login-email"
                    className="block text-[11px] font-bold text-slate-700"
                  >
                    Email
                  </label>
                  <div className="relative">
                    <Mountain className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="operator@greenvalleyfarms.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#157f3d]"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="login-password"
                      className="text-[11px] font-bold text-slate-700"
                    >
                      Password
                    </label>
                    <a
                      href="#forgot-password"
                      onClick={(e) => {
                        e.preventDefault()
                        setStatusMessage('Password reset instructions sent to your farm email.')
                      }}
                      className="text-[11px] font-semibold text-[#157f3d] hover:text-[#116932]"
                    >
                      Forgot Password?
                    </a>
                  </div>

                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-label="Password"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs sm:text-sm text-slate-800 outline-none focus:border-[#157f3d]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-800 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Remember workstation */}
                <div className="pt-0.5">
                  <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={rememberWorkstation}
                      onClick={() => setRememberWorkstation((prev) => !prev)}
                      className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                        rememberWorkstation
                          ? 'bg-[#0d6e32] border-[#0d6e32] text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </button>
                    <span className="text-xs text-slate-600">
                      Remember this field workstation
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-[#0b662e] hover:bg-[#085224] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <span>Login</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {statusMessage && (
                <p className="text-xs font-medium text-[#0d6e32] text-center">
                  {statusMessage}
                </p>
              )}

              <div className="pt-1 text-center text-xs text-slate-500">
                <span>New to AgriSmart ecosystem? </span>
                <Link
                  to="/Register"
                  className="font-bold text-[#0d6e32] hover:text-[#085224] block sm:inline mt-0.5 sm:mt-0"
                >
                  Create and register your farm here
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Login