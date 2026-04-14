import { useEffect, useMemo, useState } from 'react'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function Countdown({ isoDate }: Readonly<{ isoDate: string }>) {
  const target = useMemo(() => {
    const dob = new Date(isoDate)
    const month = dob.getUTCMonth()
    const day = dob.getUTCDate()

    const now = new Date()
    const year = now.getUTCFullYear()

    const candidate = Date.UTC(year, month, day, 0, 0, 0)
    const nowUtc = Date.now()

    if (candidate > nowUtc) return candidate
    return Date.UTC(year + 1, month, day, 0, 0, 0)
  }, [isoDate])

  const dobLabel = useMemo(() => {
    const dob = new Date(isoDate)
    const dd = String(dob.getUTCDate()).padStart(2, '0')
    const mm = String(dob.getUTCMonth() + 1).padStart(2, '0')
    const yyyy = dob.getUTCFullYear()
    return `${dd}-${mm}-${yyyy}`
  }, [isoDate])

  const nextLabel = useMemo(() => {
    const d = new Date(target)
    const dd = String(d.getUTCDate()).padStart(2, '0')
    const mm = String(d.getUTCMonth() + 1).padStart(2, '0')
    const yyyy = d.getUTCFullYear()
    return `${dd}-${mm}-${yyyy}`
  }, [target])
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const diff = Math.max(0, target - now)
  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return (
    <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-[0_30px_90px_rgba(255,46,122,0.15)] backdrop-blur-xl">
      <div className="text-center">
        <div className="text-sm font-semibold tracking-wide text-white/80">Countdown to Sakshi’s birthday</div>
        <div className="mt-2 font-display text-2xl text-white">Next: {nextLabel}</div>
        <div className="mt-1 text-xs text-white/70">DOB: {dobLabel}</div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {[
          { label: 'Days', value: String(days) },
          { label: 'Hours', value: pad(hours) },
          { label: 'Min', value: pad(minutes) },
          { label: 'Sec', value: pad(seconds) },
        ].map((x) => (
          <div
            key={x.label}
            className="rounded-2xl border border-white/10 bg-black/20 p-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
          >
            <div className="font-display text-2xl text-white">{x.value}</div>
            <div className="text-xs text-white/70">{x.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

