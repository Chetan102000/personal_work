import { useEffect, useMemo, useState } from 'react'

type Heart = { id: string; left: number; size: number; duration: number; delay: number; opacity: number }

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

export default function FloatingHearts({ count = 18 }: Readonly<{ count?: number }>) {
  const [seed, setSeed] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setSeed((s) => s + 1), 12000)
    return () => clearInterval(t)
  }, [])

  const hearts = useMemo<Heart[]>(() => {
    return Array.from({ length: count }).map((_, i) => ({
      id: `${seed}-${i}`,
      left: rand(0, 100),
      size: rand(10, 26),
      duration: rand(7, 14),
      delay: rand(0, 6),
      opacity: rand(0.35, 0.9),
    }))
  }, [count, seed])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute bottom-[-40px] animate-float-heart select-none"
          style={{
            left: `${h.left}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            opacity: h.opacity,
            filter: 'drop-shadow(0 10px 18px rgba(255,46,122,0.22))',
          }}
        >
          <div
            className="text-pink-200/90"
            style={{
              fontSize: `${h.size}px`,
              transform: `rotate(${rand(-18, 18)}deg)`,
            }}
          >
            ❤
          </div>
        </div>
      ))}
    </div>
  )
}

