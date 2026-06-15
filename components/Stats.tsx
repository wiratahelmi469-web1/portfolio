'use client'

import CountUp from 'react-countup'

export default function Stats() {
  return (
    <section className="py-40">

      <div className="
        max-w-6xl
        mx-auto
        grid
        md:grid-cols-3
        gap-10
      ">

        <div className="text-center">
          <h1 className="text-6xl font-bold">
            <CountUp end={15} />
          </h1>

          <p>Projects</p>
        </div>

        <div className="text-center">
          <h1 className="text-6xl font-bold">
            <CountUp end={100} />
          </h1>

          <p>Commits</p>
        </div>

        <div className="text-center">
          <h1 className="text-6xl font-bold">
            <CountUp end={2} />
          </h1>

          <p>Semester</p>
        </div>

      </div>

    </section>
  )
}