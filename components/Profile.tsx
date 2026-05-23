'use client'

import { motion } from 'framer-motion'

interface ProfileProps {
  onLogout: () => void
}

export default function Profile({ onLogout }: ProfileProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pb-32 px-4 pt-6"
    >
      {/* Header */}
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="mb-8"
      >
        <h1 className="gradient-text text-3xl font-bold mb-2">Profile</h1>
        <p className="text-gray-400">Your account information</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-dark-secondary border border-dark-tertiary rounded-2xl p-8"
      >
        {/* Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-gradient-to-br from-accent to-accent-light rounded-full flex items-center justify-center">
            <div className="text-5xl">👤</div>
          </div>
        </div>

        {/* Info */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">VantheVyR8887</h2>
          <p className="text-gray-400 text-sm">Admin Member</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-dark-tertiary rounded-lg p-4 text-center">
            <p className="text-2xl font-bold gradient-text">0</p>
            <p className="text-gray-400 text-xs mt-1">Posts</p>
          </div>
          <div className="bg-dark-tertiary rounded-lg p-4 text-center">
            <p className="text-2xl font-bold gradient-text">0</p>
            <p className="text-gray-400 text-xs mt-1">Comments</p>
          </div>
          <div className="bg-dark-tertiary rounded-lg p-4 text-center">
            <p className="text-2xl font-bold gradient-text">0</p>
            <p className="text-gray-400 text-xs mt-1">Followers</p>
          </div>
        </div>

        {/* Logout Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onLogout}
          className="w-full py-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 rounded-lg font-semibold text-red-400 transition"
        >
          Logout
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
