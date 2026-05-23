'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Splash from './Splash'
import Navigation from './Navigation'
import Home from './Home'
import Control from './Control'
import Bug from './Bug'
import Profile from './Profile'

interface DashboardProps {
  onLogout: () => void
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [showSplash, setShowSplash] = useState(true)
  const [activeMenu, setActiveMenu] = useState('home')

  const handleLogout = () => {
    setActiveMenu('home')
    onLogout()
  }

  const renderContent = () => {
    switch (activeMenu) {
      case 'home':
        return <Home key="home" />
      case 'control':
        return <Control key="control" />
      case 'bug':
        return <Bug key="bug" />
      case 'profile':
        return <Profile key="profile" onLogout={handleLogout} />
      default:
        return <Home key="home" />
    }
  }

  return (
    <div className="min-h-screen bg-dark">
      <AnimatePresence>
        {showSplash && (
          <Splash key="splash" onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      <main className="min-h-screen bg-dark">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>

      <Navigation activeMenu={activeMenu} onMenuChange={setActiveMenu} />
    </div>
  )
}
