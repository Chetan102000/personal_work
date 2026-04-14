import { motion } from 'framer-motion'
import { Typewriter } from 'react-simple-typewriter'
import { useEffect, useMemo, useRef, useState } from 'react'
import Confetti from 'react-confetti'
import { fetchMemories, fetchMessages, postResponse, type MemoryDto } from './lib/api'
import FloatingHearts from './components/FloatingHearts'
import HeartCursor from './components/HeartCursor'
import LoadingScreen from './components/LoadingScreen'
import Countdown from './components/Countdown'
import PasscodeGate, { isGateUnlocked } from './components/PasscodeGate'
import { journeyYears, proposalLine, specialMessage, thingsILove } from './content/loveContent'

function useWindowSize() {
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight })
  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return size
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export default function App() {
  const { w, h } = useWindowSize()
  const [loading, setLoading] = useState(true)
  const [unlocked, setUnlocked] = useState(() => isGateUnlocked())
  const [memories, setMemories] = useState<MemoryDto[]>([])
  const [messages, setMessages] = useState<{ id: number; text: string }[]>([])

  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const [saidYes, setSaidYes] = useState(false)
  const [successText, setSuccessText] = useState<string | null>(null)

  const [noPos, setNoPos] = useState({ x: 0, y: 0 })
  const [noBounced, setNoBounced] = useState(false)

  const currentMessage = useMemo(() => {
    if (messages.length === 0) return null
    return messages[0]
  }, [messages])

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        const [mems, msgs] = await Promise.all([fetchMemories(), fetchMessages()])
        if (!alive) return
        setMemories(mems)
        setMessages(msgs)
      } finally {
        if (alive) setTimeout(() => setLoading(false), 700)
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  async function toggleMusic() {
    const audio = audioRef.current
    if (!audio) return
    try {
      if (musicOn) {
        audio.pause()
        setMusicOn(false)
        return
      }

      await audio.play()
      setMusicOn(true)
    } catch {
      setMusicOn(false)
    }
  }

  async function onYes() {
    await postResponse('YES')
    setSaidYes(true)
    setSuccessText('She said YES. And my whole universe became forever.')
  }

  function bounceNo() {
    const x = clamp(Math.round((Math.random() - 0.5) * 360), -220, 220)
    const y = clamp(Math.round((Math.random() - 0.5) * 220), -160, 160)
    setNoPos({ x, y })
    setNoBounced(true)
  }

  function onNoClick() {
    void postResponse('NO')
  }

  const [slide, setSlide] = useState(0)
  useEffect(() => {
    if (memories.length === 0) return
    const t = setInterval(() => setSlide((s) => (s + 1) % memories.length), 5000)
    return () => clearInterval(t)
  }, [memories.length])

  if (!unlocked) return <PasscodeGate onUnlock={() => setUnlocked(true)} />
  if (loading) return <LoadingScreen text="Preparing something beautiful for Sakshi…" />

  return (
    <div className="relative min-h-screen overflow-hidden">
      <HeartCursor />

      {saidYes && <Confetti width={w} height={h} recycle={false} numberOfPieces={900} />}

      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,90,152,0.35),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(255,0,76,0.25),transparent_55%),linear-gradient(135deg,#05030a,#10041a,#2b0520)]" />

      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-pink-500/20 blur-[90px]" />
        <div className="absolute right-[-260px] top-40 h-[560px] w-[560px] rounded-full bg-rose-500/20 blur-[110px]" />
        <div className="absolute left-1/2 top-[55%] h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-fuchsia-400/15 blur-[120px]" />
      </div>

      <FloatingHearts />

      <audio ref={audioRef} src="/music.mp3" loop preload="auto">
        <track kind="captions" src="/captions.vtt" srcLang="en" label="captions" default />
      </audio>

      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto flex w-[min(1100px,92vw)] items-center justify-between py-3">
          <div className="font-display text-lg text-white/90">For Sakshi</div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                document.getElementById('proposal')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/90 transition hover:bg-white/15"
            >
              Jump to proposal
            </button>
            <button
              onClick={toggleMusic}
              className="rounded-full border border-white/15 bg-gradient-to-r from-pink-500/70 to-rose-500/70 px-4 py-2 text-sm font-semibold text-white shadow-[0_18px_60px_rgba(255,46,122,0.25)] transition hover:from-pink-500/90 hover:to-rose-500/90"
            >
              {musicOn ? 'Pause music' : 'Play music'}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-[min(1100px,92vw)] py-10">
        <section className="relative overflow-hidden rounded-[34px] border border-white/15 bg-white/10 p-7 shadow-[0_50px_160px_rgba(255,46,122,0.18)] backdrop-blur-2xl md:p-10">
          <div className="absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_30%_10%,black,transparent_60%)]">
            <div className="absolute left-[-40px] top-[-40px] h-56 w-56 rounded-full bg-pink-400/30 blur-[50px]" />
          </div>

          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="text-xs font-semibold tracking-[0.25em] text-white/70">A CINEMATIC LOVE NOTE</div>

            <div className="mt-3 font-display text-4xl text-white md:text-6xl">
              <span className="glow-text">I Love You Sakshi ❤️</span>
            </div>

            <div className="mt-4 text-white/85 md:text-lg">
              <span className="text-white/70">Message: </span>
              <span className="font-semibold text-white">
                <Typewriter
                  words={[
                    'You are my favorite feeling.',
                    'You are my calm in every storm.',
                    'You are my today… and my forever.',
                  ]}
                  loop
                  typeSpeed={55}
                  deleteSpeed={30}
                  delaySpeed={1200}
                />
              </span>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              <div className="md:col-span-2">
                <div className="rounded-3xl border border-white/10 bg-black/20 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]">
                  <div className="text-sm font-semibold text-white/80">Special Message</div>
                  <div className="mt-2 text-white/85 leading-relaxed">{specialMessage}</div>

                  {currentMessage && (
                    <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-white/80">
                      <div className="text-xs font-semibold tracking-wide text-white/70">From the backend</div>
                      <div className="mt-1 italic">“{currentMessage.text}”</div>
                    </div>
                  )}
                </div>
              </div>

              <Countdown isoDate="2003-01-11T00:00:00.000Z" />
            </div>
          </motion.div>
        </section>

        <section className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-[34px] border border-white/15 bg-white/10 p-7 backdrop-blur-2xl">
            <div className="font-display text-2xl text-white">Our Journey</div>
            <div className="mt-5 space-y-4">
              {journeyYears.map((j, idx) => (
                <motion.div
                  key={j.year}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="relative rounded-3xl border border-white/10 bg-black/20 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                >
                  <div className="flex items-baseline justify-between">
                    <div className="text-sm font-semibold text-white/85">{j.year}</div>
                    <div className="text-xs text-white/60">{j.title}</div>
                  </div>
                  <div className="mt-2 text-white/80">{j.text}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[34px] border border-white/15 bg-white/10 p-7 backdrop-blur-2xl">
            <div className="font-display text-2xl text-white">Things I Love About You</div>
            <div className="mt-5 grid gap-3">
              {thingsILove.map((t, idx) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.45, delay: idx * 0.03 }}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                >
                  <span className="mr-2 text-pink-200/90">❤</span>
                  {t}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-10 overflow-hidden rounded-[34px] border border-white/15 bg-white/10 p-7 text-center backdrop-blur-2xl">
          <div className="font-display text-2xl text-white">Our Memories</div>
          <div className="mt-1 text-sm text-white/70">Not photos. Just love.</div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 10 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-6 grid w-[min(720px,92vw)] place-items-center rounded-3xl border border-white/15 bg-black/20 p-10 shadow-[0_40px_140px_rgba(255,46,122,0.18)]"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              className="grid h-28 w-28 place-items-center rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,rgba(255,255,255,0.15)),linear-gradient(135deg,#ff2e7a,#ff6aa2,#ff3d63)] shadow-[0_30px_120px_rgba(255,46,122,0.35)]"
            >
              <div className="text-5xl text-white">❤</div>
            </motion.div>

            <div className="mt-5 text-white/85">
              {memories.length > 0 ? (
                <div className="italic">“{memories[slide]?.description || 'Every moment with you matters.'}”</div>
              ) : (
                <div className="italic">“Every moment with you matters.”</div>
              )}
            </div>
          </motion.div>
        </section>

        <section id="proposal" className="mt-10 overflow-hidden rounded-[34px] border border-white/15 bg-white/10 p-8 text-center shadow-[0_50px_160px_rgba(255,46,122,0.18)] backdrop-blur-2xl md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-xs font-semibold tracking-[0.25em] text-white/70">THE QUESTION</div>
            <div className="mt-4 font-display text-3xl text-white md:text-6xl">
              <span className="glow-text">{proposalLine}</span>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">
              <button
                onClick={onYes}
                className="w-[min(360px,88vw)] rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-lg font-bold text-white shadow-[0_30px_100px_rgba(255,46,122,0.35)] transition hover:scale-[1.02] active:scale-[0.99] md:w-auto"
              >
                YES ❤️
              </button>

              <motion.button
                onMouseEnter={bounceNo}
                onMouseMove={bounceNo}
                onFocus={bounceNo}
                onClick={onNoClick}
                animate={noBounced ? { x: noPos.x, y: noPos.y } : { x: 0, y: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                className="w-[min(360px,88vw)] rounded-full border border-white/15 bg-black/30 px-8 py-4 text-lg font-semibold text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] hover:bg-black/40 md:w-auto"
              >
                NO 💔
              </motion.button>
            </div>

            {successText && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-auto mt-8 w-[min(720px,92vw)] rounded-3xl border border-white/15 bg-white/10 p-5 text-white/90 backdrop-blur-xl"
              >
                <div className="font-display text-2xl">Forever, Sakshi.</div>
                <div className="mt-1">{successText}</div>
              </motion.div>
            )}
          </motion.div>
        </section>

        <footer className="py-10 text-center text-xs text-white/50">
          Built with love. Backend: Spring Boot + MySQL. Frontend: React + Tailwind + Framer Motion.
        </footer>
      </main>
    </div>
  )
}

