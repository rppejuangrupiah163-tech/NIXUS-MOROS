'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface NavigationProps {
  activeMenu: string
  onMenuChange: (menu: string) => void
}

export default function Navigation({ activeMenu, onMenuChange }: NavigationProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState(0)

  const menus = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'control', label: 'Control', icon: '⚙️' },
    { id: 'bug', label: 'Bug', icon: '🐛' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ]

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true)
    setDragStart('clientX' in e ? e.clientX : e.touches[0].clientX)
  }

  const handleDragEnd = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return

    const dragEnd = 'clientX' in e ? e.clientX : e.changedTouches[0].clientX
    const diff = dragStart - dragEnd

    if (Math.abs(diff) > 50) {
      const currentIndex = menus.findIndex((m) => m.id === activeMenu)
      if (diff > 0 && currentIndex < menus.length - 1) {
        onMenuChange(menus[currentIndex + 1].id)
      } else if (diff < 0 && currentIndex > 0) {
        onMenuChange(menus[currentIndex - 1].id)
      }
    }

    setIsDragging(false)
  }

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-dark-secondary to-dark-tertiary border-t border-dark-tertiary"
      onMouseDown={handleDragStart}
      onMouseUp={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchEnd={handleDragEnd}
    >
      <div className="grid grid-cols-4 gap-4 px-4 py-4">
        {menus.map((menu) => (
          <motion.button
            key={menu.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onMenuChange(menu.id)}
            className={`py-3 px-2 rounded-lg font-medium transition ${
              activeMenu === menu.id
                ? 'bg-gradient-to-r from-accent to-accent-light text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <div className="text-2xl mb-1">{menu.icon}</div>
            <div className="text-xs">{menu.label}</div>
          </motion.button>
        ))}
      </div>
    </motion.nav>
  )
}
