'use client'

import { motion } from 'framer-motion'

export default function Control() {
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
        <h1 className="gradient-text text-3xl font-bold mb-2">Control Panel</h1>
        <p className="text-gray-400">Manage your forum settings</p>
      </motion.div>

      {/* Empty State */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <div className="text-6xl mb-4">⚙️</div>
        <p className="text-gray-400 text-center">
          Control panel will be available soon
        </p>
        <p className="text-gray-500 text-sm mt-2">
          Check back later for more features
        </p>
      </motion.div>
    </motion.div>
  )
}
