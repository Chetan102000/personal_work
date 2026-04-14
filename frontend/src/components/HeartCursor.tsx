import { useEffect } from 'react'

export default function HeartCursor() {
  useEffect(() => {
    let raf = 0
    let last = 0
    const handler = (e: MouseEvent) => {
      const now = Date.now()
      if (now - last < 22) return
      last = now

      const el = document.createElement('div')
      el.className = 'heart-cursor'
      el.style.left = `${e.clientX}px`
      el.style.top = `${e.clientY}px`
      document.body.appendChild(el)

      raf = globalThis.setTimeout(() => el.remove(), 700) as unknown as number
    }
    globalThis.addEventListener('mousemove', handler)
    return () => {
      globalThis.removeEventListener('mousemove', handler)
      if (raf) globalThis.clearTimeout(raf)
    }
  }, [])

  return null
}

