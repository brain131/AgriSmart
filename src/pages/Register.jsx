import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ChevronDown,
  IdCard,
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  Eye,
  EyeOff,
  Circle,
  Check,
} from 'lucide-react'

import IMG from '../assets/Login.jpeg'
import { registerUser, saveUserProfile } from '../firebase'

function Register() {
  const [role, setRole] = useState('farmer')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [agreed, setAgreed] = useState(true)
  const [statusMessage, setStatusMessage] = useState('')
  const [isError, setIsError] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatusMessage('')
    setIsError(false)

    if (!agreed) {
      setIsError(true)
      setStatusMessage('Please accept the terms and conditions.')
      return
    }

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setIsError(true)
      setStatusMessage('Please complete all required fields.')
      return
    }

    if (password.length < 6) {
      setIsError(true)
      setStatusMessage('Password must contain at least 6 characters.')
      return
    }

    if (password !== confirmPassword) {
      setIsError(true)
      setStatusMessage('Passwords do not match.')
      return
    }

    setLoading(true)

    try {
      const userCredential = await registerUser(email.trim(), password)
      const user = userCredential.user

      await saveUserProfile(user.uid, {
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role, // 'farmer' or 'agronomist'
      })

      setStatusMessage('Registration successful! Redirecting to your dashboard...')
    } catch (error) {
      console.error(error)
      setIsError(true)

      if (error.code === 'auth/email-already-in-use') {
        setStatusMessage('This email is already registered.')
      } else if (error.code === 'auth/invalid-email') {
        setStatusMessage('Please enter a valid email address.')
      } else if (error.code === 'auth/weak-password') {
        setStatusMessage('Please use a stronger password.')
      } else if (error.code === 'permission-denied') {
        setStatusMessage('Firestore permission denied. Check your security rules.')
      } else {
        setStatusMessage(error.message || 'Registration failed.')
      }
      setLoading(false)
    }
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

          {/* Right / Bottom Registration Form Card */}
          <section className="lg:col-span-5 bg-white rounded-2xl border border-emerald-900/10 p-6 sm:p-8 lg:p-9 flex flex-col justify-center shadow-sm">
            <div className="w-full max-w-md mx-auto space-y-4">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">
                  Create your farm account
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Enter your credentials to access live field telemetry and AI agronomist controls.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {/* Account Role */}
                <div className="space-y-1">
                  <label
                    htmlFor="register-role"
                    className="block text-[11px] font-bold text-slate-700"
                  >
                    Account Role
                  </label>
                  <div className="relative">
                    <IdCard className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      id="register-role"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full appearance-none pl-10 pr-9 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs sm:text-sm font-medium text-slate-800 outline-none focus:border-[#157f3d] cursor-pointer"
                    >
                      <option value="farmer">Farmer</option>
                      <option value="agronomist">Agronomist</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Full Name / Agronomist Name */}
                <div className="space-y-1">
                  <label
                    htmlFor="register-name"
                    className="block text-[11px] font-bold text-slate-700"
                  >
                    Full Name / Agronomist Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="register-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Brian Obare"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#157f3d]"
                    />
                  </div>
                </div>

                {/* Email & Phone Number */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label
                      htmlFor="register-email"
                      className="block text-[11px] font-bold text-slate-700"
                    >
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="register-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="smartfarm45@gmail.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#157f3d]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="register-phone"
                      className="block text-[11px] font-bold text-slate-700"
                    >
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="register-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+254 712 345 678"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-[#157f3d]"
                      />
                    </div>
                  </div>
                </div>

                {/* Password & Confirm Password */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label
                      htmlFor="register-password"
                      className="block text-[11px] font-bold text-slate-700"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="register-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-label="Password"
                        className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs text-slate-800 outline-none focus:border-[#157f3d]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="w-6 h-6 rounded-md flex items-center justify-center text-slate-500 hover:text-slate-800 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label
                      htmlFor="register-confirm-password"
                      className="block text-[11px] font-bold text-slate-700"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <ShieldCheck className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="register-confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        aria-label="Confirm Password"
                        className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-[#eef9ee] border border-emerald-900/10 text-xs text-slate-800 outline-none focus:border-[#157f3d]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                        }
                        className="w-6 h-6 rounded-md flex items-center justify-center text-slate-500 hover:text-slate-800 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                      >
                        {showConfirmPassword ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <Circle className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Terms & Data Sharing Checkbox */}
                <div className="pt-0.5">
                  <label className="inline-flex items-start gap-2.5 cursor-pointer select-none">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={agreed}
                      onClick={() => setAgreed((prev) => !prev)}
                      className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center border shrink-0 transition-colors ${
                        agreed
                          ? 'bg-[#0d6e32] border-[#0d6e32] text-white'
                          : 'bg-white border-slate-300 text-transparent'
                      }`}
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </button>
                    <span className="text-[11px] leading-snug text-slate-600">
                      I agree to the{' '}
                      <a
                        href="#terms"
                        onClick={(e) => e.preventDefault()}
                        className="font-semibold text-[#157f3d] hover:underline"
                      >
                        Terms of Service
                      </a>
                      ,{' '}
                      <a
                        href="#privacy"
                        onClick={(e) => e.preventDefault()}
                        className="font-semibold text-[#157f3d] hover:underline"
                      >
                        Privacy Policy
                      </a>
                      , and Farm Data Sharing Protocols.
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded-xl bg-[#0b662e] hover:bg-[#085224] disabled:opacity-50 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {statusMessage && (
                <p
                  className={`text-xs font-medium text-center ${
                    isError ? 'text-red-600' : 'text-[#0d6e32]'
                  }`}
                >
                  {statusMessage}
                </p>
              )}

              <div className="pt-1 text-center text-xs text-slate-500">
                <span>Already have an AgriSmart account? </span>
                <Link
                  to="/login"
                  className="font-bold text-[#0d6e32] hover:text-[#085224]"
                >
                  Log in here
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Register