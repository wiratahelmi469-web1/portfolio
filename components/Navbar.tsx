'use client'

import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7 }}
      className="
        fixed
        top-4
        left-1/2
        -translate-x-1/2
        z-50
      "
    >
      <div
        className="
          backdrop-blur-2xl
          bg-white/10
          border
          border-white/20
          rounded-full
          px-8
          py-4
          flex
          gap-8
          shadow-2xl
        "
      >
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </motion.nav>
  )
}