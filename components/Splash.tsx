'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

interface SplashProps {
  onComplete: () => void
}

export default function Splash({ onComplete }: SplashProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 300)
          return 100
        }
        return prev + Math.random() * 30
      })
    }, 300)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-dark flex flex-col items-center justify-center z-50">
      {/* Video Placeholder */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        className="w-full h-full flex items-center justify-center bg-gradient-to-br from-dark-secondary to-dark-tertiary"
      >
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Rotating border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 border-2 border-transparent border-t-accent border-r-accent rounded-full"
          />
          
          {/* Center text */}
          <div className="text-center z-10">
            <h1 className="gradient-text text-5xl font-bold mb-4">NIXUS</h1>
            <p className="text-gray-400 mb-8">Loading...</p>
          </div>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-20 w-64 h-2 bg-dark-tertiary rounded-full overflow-hidden"
      >
        <motion.div
          animate={{ width: `${progress}%` }}
          className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
        />
      </motion.div>

      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="fixed bottom-10 text-gray-500 text-sm"
      >
        {Math.floor(progress)}%
      </motion.p>
    </div>
  )
}
