import { motion } from 'framer-motion'

export default function LoadingScreen({ text }: Readonly<{ text: string }>) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[radial-gradient(ellipse_at_top,rgba(255,90,152,0.35),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(255,0,76,0.25),transparent_55%),linear-gradient(135deg,#0b0613,#12051c,#2b0620)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-[min(92vw,520px)] rounded-3xl border border-white/15 bg-white/10 p-8 text-center shadow-[0_40px_120px_rgba(255,0,76,0.25)] backdrop-blur-xl"
      >
        <motion.div
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto mb-4 h-12 w-12 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fff,rgba(255,255,255,0.25)),linear-gradient(135deg,#ff2e7a,#ff6aa2,#ff3d63)] shadow-[0_16px_60px_rgba(255,46,122,0.45)]"
        />
        <div className="font-display text-2xl text-white">Loading love…</div>
        <div className="mt-2 text-sm text-white/80">{text}</div>
      </motion.div>
    </div>
  )
}

