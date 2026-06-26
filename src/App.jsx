import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Home from './pages/Home'
import About from './pages/About'
import Calculator from './pages/Calculator'
import HowItWorks from './pages/HowItWorks'
import Brands from './pages/Brands'
import Contact from './pages/Contact'
import SkyBackground from './components/SkyBackground'
import { useScrollProgress } from './hooks/useScrollProgress'

export default function App() {
  const { scrollY, progress } = useScrollProgress()

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <SkyBackground progress={progress} />
      <Nav scrollY={scrollY} />
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Routes>
          <Route path="/"            element={<Home progress={progress} />} />
          <Route path="/about"       element={<About />} />
          <Route path="/calculator"  element={<Calculator />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/brands"      element={<Brands />} />
          <Route path="/contact"     element={<Contact />} />
        </Routes>
      </div>
    </div>
  )
}
