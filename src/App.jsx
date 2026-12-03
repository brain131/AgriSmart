import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CropGuides from './pages/CropGuides'
import Weather from './pages/Weather'
function App() {
  return (
    <BrowserRouter>
      <div className="w-full min-h-screen flex flex-col bg-[#eaf7ea] text-slate-900 overflow-x-hidden">
        <Navbar />
        <main className="w-full flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/CropGuides" element={<CropGuides />} />
            <Route path="/Weather" element={<Weather />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App