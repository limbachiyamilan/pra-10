import { useEffect, useState } from "react"

const DigitalClock = () => {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => {
      clearInterval(timer)
    }
  }, [])

  const hours = currentTime.getHours()
  const minutes = currentTime.getMinutes()
  const seconds = currentTime.getSeconds()

  const period = hours >= 12 ? "PM" : "AM"

  const formattedHours = hours % 12 || 12
  const formattedMinutes = String(minutes).padStart(2, "0")
  const formattedSeconds = String(seconds).padStart(2, "0")

  const day = currentTime.toLocaleDateString("en-IN", {
    weekday: "long",
  })

  const date = currentTime.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">

      <div className="w-full max-w-2xl rounded-3xl bg-white p-8 text-center shadow-xl">

        {/* Header */}
        <div className="mb-8">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
            🕐
          </div>

          <p className="mt-5 text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Practical 10
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-800">
            Digital Clock
          </h1>

          <p className="mt-2 text-slate-500">
            Live clock using React useEffect
          </p>

        </div>

        {/* Clock */}
        <div className="rounded-3xl bg-slate-900 px-5 py-10 shadow-inner">

          <div className="flex items-center justify-center gap-2 sm:gap-4">

            <div>
              <p className="text-4xl font-bold tracking-wider text-white sm:text-6xl">
                {String(formattedHours).padStart(2, "0")}
              </p>

              <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
                Hours
              </p>
            </div>

            <span className="pb-6 text-3xl font-bold text-indigo-400 sm:text-5xl">
              :
            </span>

            <div>
              <p className="text-4xl font-bold tracking-wider text-white sm:text-6xl">
                {formattedMinutes}
              </p>

              <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
                Minutes
              </p>
            </div>

            <span className="pb-6 text-3xl font-bold text-indigo-400 sm:text-5xl">
              :
            </span>

            <div>
              <p className="text-4xl font-bold tracking-wider text-white sm:text-6xl">
                {formattedSeconds}
              </p>

              <p className="mt-2 text-xs uppercase tracking-widest text-slate-400">
                Seconds
              </p>
            </div>

            <div className="ml-2 self-start rounded-lg bg-indigo-500 px-3 py-2 text-sm font-bold text-white">
              {period}
            </div>

          </div>

        </div>

        {/* Date */}
        <div className="mt-6 rounded-2xl bg-slate-50 p-5">

          <p className="text-lg font-bold text-slate-800">
            {day}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {date}
          </p>

        </div>

        {/* Status */}
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500">

          <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

          Live • Updates every second

        </div>

      </div>

    </div>
  )
}

export default DigitalClock