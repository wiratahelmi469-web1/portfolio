'use client'

import { motion } from 'framer-motion'

export default function About() {
  return (
    <section className="py-32">

      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 50 }}
        className="
          max-w-4xl
          mx-auto
          backdrop-blur-xl
          bg-white/5
          border
          border-white/10
          rounded-3xl
          p-10
        "
      >
        <h2 className="text-4xl font-bold mb-6">
          About Me
        </h2>

        <p className="text-slate-300 leading-8">
          Information Systems student at
          STT Terpadu Nurul Fikri,
          passionate about Laravel,
          UI/UX Design,
          and building digital products.
        </p>

      </motion.div>
    </section>
  )
}