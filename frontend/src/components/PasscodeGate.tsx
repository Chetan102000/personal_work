import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const STORAGE_KEY = 'sakshi_gate_ok_v1'

export function isGateUnlocked() {
  return localStorage.getItem(STORAGE_KEY) === '1'
}

export default function PasscodeGate({ onUnlock }: Readonly<{ onUnlock: () => void }>) {
  const correct = useMemo(() => String(import.meta.env.VITE_VIEW_PASSCODE || 'sakshi'), [])
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)

  function submit() {
    if (value.trim() === correct) {
      localStorage.setItem(STORAGE_KEY, '1')
      onUnlock()
      return
    }
    setError('Wrong passcode. Try again.')
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[radial-gradient(ellipse_at_top,rgba(255,90,152,0.35),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(255,0,76,0.25),transparent_55%),linear-gradient(135deg,#0b0613,#12051c,#2b0620)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-[min(92vw,520px)] rounded-3xl border border-white/15 bg-white/10 p-8 text-center shadow-[0_40px_120px_rgba(255,0,76,0.25)] backdrop-blur-xl"
      >
        <div className="font-display text-3xl text-white">For Sakshi only</div>
        <div className="mt-2 text-sm text-white/80">
          Enter the passcode Chetan shared with you.
        </div>

        <div className="mt-6">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit()
            }}
            placeholder="Passcode…"
            className="w-full rounded-2xl border border-white/15 bg-black/25 px-4 py-3 text-center text-white placeholder:text-white/40 outline-none ring-0 focus:border-pink-300/40"
          />
          {error && <div className="mt-2 text-xs text-rose-200/90">{error}</div>}
        </div>

        <button
          onClick={submit}
          className="mt-5 w-full rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-3 text-sm font-bold text-white shadow-[0_20px_70px_rgba(255,46,122,0.35)] transition hover:scale-[1.01] active:scale-[0.99]"
        >
          Enter
        </button>
      </motion.div>
    </div>
  )
}

