'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { projects } from '@/data/projects'

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-40"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2
          className="
            text-5xl
            font-bold
            text-center
            mb-20
          "
        >
          Featured Projects
        </h2>

        <div className="grid lg:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <motion.div
              key={project.title}

              initial={{
                opacity: 0,
                y: 50
              }}

              whileInView={{
                opacity: 1,
                y: 0
              }}

              transition={{
                delay: index * 0.2
              }}

              whileHover={{
                y: -10
              }}

              className="
                group
                rounded-3xl
                overflow-hidden
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
              "
            >

              <div className="relative h-72">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="
                    object-cover
                    transition
                    duration-500
                    group-hover:scale-105
                  "
                />

              </div>

              <div className="p-8">

                <h3
                  className="
                    text-2xl
                    font-bold
                    mb-4
                  "
                >
                  {project.title}
                </h3>

                <p
                  className="
                    text-slate-400
                    mb-6
                  "
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">

                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        px-3
                        py-1
                        rounded-full
                        bg-indigo-500/20
                        text-sm
                      "
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="flex gap-4">

                  <a
                    href={project.demo}
                    className="
                      px-5
                      py-2
                      rounded-full
                      bg-indigo-600
                    "
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    className="
                      px-5
                      py-2
                      rounded-full
                      border
                      border-white/20
                    "
                  >
                    GitHub
                  </a>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  )
}