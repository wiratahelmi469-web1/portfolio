'use client'

import { useEffect, useState } from 'react'

export default function CursorGlow() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  })

  useEffect(() => {
    const updateMouse = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    window.addEventListener('mousemove', updateMouse)

    return () =>
      window.removeEventListener(
        'mousemove',
        updateMouse
      )
  }, [])

  return (
    <div
      className="
        fixed
        pointer-events-none
        z-0
        w-96
        h-96
        rounded-full
        blur-3xl
      "
      style={{
        left: position.x - 180,
        top: position.y - 180,
        background:
          'rgba(99,102,241,.15)',
      }}
    />
  )
}