// src/App.jsx
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, logoutUser, watchUserRole } from './firebase'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CropGuides from './pages/CropGuides'
import Weather from './pages/Weather'
import Login from './pages/Login'
import Register from './pages/Register'
import FarmerDashboard from './pages/FarmerDashboard'
import SupportDashboard from './pages/SupportDashboard'
import CropGuideDetail from './pages/CropGuideDetail'
import AgronomyChat from './pages/AgronomyChat'
import FarmLedger from './components/FarmerLedger'

const ROLES = ['farmer', 'agronomist']
const EXAMPLES = [ {name:'Agronomy',Component:AgronomyChat}]
function App() {
  const [user, setUser] = useState(null)
  const [role, setRole] = useState(null)
  const [loading, setLoading] = useState(true)
   const [current, setCurrent] = useState(0)
  const { Component } = EXAMPLES[current]

  useEffect(() => {
    let stopWatchingRole = () => {}

    const stopWatchingAuth = onAuthStateChanged(auth, (currentUser) => {
      stopWatchingRole()
      setUser(currentUser)

      if (!currentUser) {
        setRole(null)
        setLoading(false)
        return
      }

      stopWatchingRole = watchUserRole(currentUser.uid, (newRole) => {
        setRole(newRole)
        setLoading(false)
      })
    })

    return () => {
      stopWatchingRole()
      stopWatchingAuth()
    }
  }, [])

  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-[#eaf7ea] text-slate-900">
        <p className="text-sm font-medium">Loading AgriSmart...</p>
      </div>
    )
  }

  // Logged in, waiting for Firestore role document or role is missing
  if (user && !ROLES.includes(role)) {
    return (
      <div className="w-full min-h-screen flex flex-col items-center justify-center gap-3 bg-[#eaf7ea] text-slate-900 p-4">
        <p className="text-sm font-medium">Loading your account...</p>
        <button
          type="button"
          onClick={logoutUser}
          className="px-4 py-2 rounded-lg bg-[#0b662e] text-white text-xs font-bold cursor-pointer"
        >
          Log out
        </button>
      </div>
    )
  }

  const homeDashboard =
    role === 'agronomist' ? '/SupportDashboard' : '/FarmerDashboard'

  const onlyFor = (allowedRole, page) =>
    role === allowedRole ? page : <Navigate to="/Login" replace />

  return (
    <BrowserRouter>
      <div className="w-full min-h-screen flex flex-col bg-[#eaf7ea] text-slate-900 overflow-x-hidden">
        <Navbar user={user} role={role} />
        <main className="w-full flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/CropGuides" element={<CropGuides />} />
            <Route path="/Weather" element={<Weather />} />

            {/* Auth Routes */}
            <Route
              path="/Login"
              element={user ? <Navigate to={homeDashboard} replace /> : <Login />}
            />
            <Route
              path="/Register"
              element={user ? <Navigate to={homeDashboard} replace /> : <Register />}
            />

            {/* Role-Protected Dashboards */}
            <Route
              path="/FarmerDashboard"
              element={onlyFor('farmer', <FarmerDashboard user={user} role={role} />)}
            />
            <Route
              path="/SupportDashboard"
              element={onlyFor('agronomist', <SupportDashboard user={user} role={role} />)}
            />
     <Route path="/CropGuides/:cropId" element={<CropGuideDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            <Route path="/CropGuides" element={<CropGuides />} />
       
            <Route path="/Register" element={<Register />} />
            <Route path="/FarmerLedger" element={<FarmLedger/>}></Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App