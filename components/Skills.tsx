'use client'

import {
  Database,
  Code,
  Figma
} from 'lucide-react'

export default function Skills() {

  const skills = [
    'Laravel',
    'PHP',
    'MySQL',
    'Tailwind',
    'UI/UX',
    'Git'
  ]

  return (
    <section className="py-32">

      <h2 className="text-center text-4xl font-bold mb-16">
        Skills
      </h2>

      <div className="
        grid
        md:grid-cols-3
        gap-8
        max-w-5xl
        mx-auto
      ">
        {skills.map(skill => (
          <div
            key={skill}
            className="
              p-8
              rounded-3xl
              bg-white/5
              hover:bg-white/10
              transition
            "
          >
            {skill}
          </div>
        ))}
      </div>

    </section>
  )
}