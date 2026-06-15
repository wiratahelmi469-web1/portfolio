'use client'

import Marquee from 'react-fast-marquee'

export default function TechMarquee() {
  return (
    <Marquee speed={80}>

      <div className="mx-12">
        Laravel
      </div>

      <div className="mx-12">
        PHP
      </div>

      <div className="mx-12">
        MySQL
      </div>

      <div className="mx-12">
        Tailwind
      </div>

      <div className="mx-12">
        Next.js
      </div>

      <div className="mx-12">
        UI/UX
      </div>

    </Marquee>
  )
}