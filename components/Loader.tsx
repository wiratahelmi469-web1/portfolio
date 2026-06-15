'use client'

import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{
        delay: 1.5,
        duration: 1,
      }}
      className="
        fixed
        inset-0
        bg-black
        flex
        items-center
        justify-center
        z-[999]
      "
    >
      <h1
        className="
          text-5xl
          font-black
        "
      >
        Raja.
      </h1>
    </motion.div>
  )
}