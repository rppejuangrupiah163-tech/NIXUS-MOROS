'use client'

import { motion } from 'framer-motion'

const animeImages = [
  { id: 1, title: 'Naruto Uzumaki', bg: 'from-orange-600 to-orange-800' },
  { id: 2, title: 'Sasuke Uchiha', bg: 'from-purple-600 to-purple-800' },
  { id: 3, title: 'Kakashi Hatake', bg: 'from-slate-600 to-slate-800' },
  { id: 4, title: 'Itachi Uchiha', bg: 'from-red-600 to-red-800' },
  { id: 5, title: 'Madara Uchiha', bg: 'from-indigo-600 to-indigo-800' },
  { id: 6, title: 'Minato Namikaze', bg: 'from-yellow-600 to-yellow-800' },
  { id: 7, title: 'Obito Uchiha', bg: 'from-cyan-600 to-cyan-800' },
  { id: 8, title: 'Senju Hashirama', bg: 'from-green-600 to-green-800' },
]

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pb-32"
    >
      {/* Header */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-dark to-transparent p-6 mb-8">
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="space-y-2"
        >
          <h1 className="gradient-text text-3xl font-bold">NIXUS MOROS</h1>
          <p className="text-gray-400 text-sm">Anime Forum Community</p>
        </motion.div>
      </div>

      {/* Anime Gallery Grid */}
      <div className="px-4 space-y-6">
        {/* Featured Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-accent to-accent-light rounded-2xl p-6 text-white shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-2">Featured</h2>
          <p className="text-sm opacity-90">Discover the best anime characters</p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 gap-4">
          {animeImages.map((anime, index) => (
            <motion.div
              key={anime.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`bg-gradient-to-br ${anime.bg} rounded-xl p-6 text-white cursor-pointer shadow-lg hover:shadow-2xl transition`}
            >
              <div className="h-40 flex flex-col items-center justify-center">
                <div className="text-6xl mb-4">⚡</div>
                <p className="font-semibold text-center text-sm">{anime.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* More Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-dark-secondary border border-dark-tertiary rounded-xl p-6"
        >
          <h3 className="text-xl font-bold mb-4">Latest Posts</h3>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-dark-tertiary rounded-lg p-4 hover:bg-dark-tertiary/80 transition cursor-pointer">
                <p className="font-semibold mb-1">Post #{i}</p>
                <p className="text-gray-400 text-sm">Discussion about anime characters...</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
