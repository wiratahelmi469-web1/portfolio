'use client'

import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center">

      <div className="text-center">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="
            inline-block
            px-4
            py-2
            rounded-full
            border
            border-indigo-500/30
            bg-indigo-500/10
            mb-8
          "
        >
          🚀 Available for Collaboration
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            text-7xl
            md:text-9xl
            font-black
            leading-none
            bg-gradient-to-r
            from-white
            via-indigo-300
            to-cyan-300
            bg-clip-text
            text-transparent
          "
        >
          Helmi Wirata
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .5 }}
          className="
            mt-8
            text-xl
            text-slate-400
          "
        >
          Information Systems Student • Entrepreneur • Laravel Developer
        </motion.p>

      </div>

    </section>
  )
}