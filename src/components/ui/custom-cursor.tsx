'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useDebugFlags } from '@/lib/debug-flags'

const query = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
function subscribe(callback: () => void) {
  const media = window.matchMedia(query)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}
function capable() { return window.matchMedia(query).matches }

export function CustomCursor() {
  const flags = useDebugFlags()
  const supported = useSyncExternalStore(subscribe, capable, () => false)
  const enabled = supported && !flags.isLite && !flags.offCursor && !flags.isTouch
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 500, damping: 40 })
  const springY = useSpring(y, { stiffness: 500, damping: 40 })
  useEffect(() => {
    if (!enabled) return
    const move = (event: PointerEvent) => { x.set(event.clientX); y.set(event.clientY) }
    const leave = () => { x.set(-100); y.set(-100); springX.jump(-100); springY.jump(-100) }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave) }
  }, [enabled, x, y, springX, springY])
  if (!enabled) return null
  return <>
    <motion.div aria-hidden="true" style={{ x, y, marginLeft: -3, marginTop: -3 }} className="pointer-events-none fixed left-0 top-0 z-[90] hidden size-1.5 rounded-full bg-white opacity-85 lg:block" />
    <motion.div aria-hidden="true" style={{ x: springX, y: springY, marginLeft: -16, marginTop: -16 }} className="pointer-events-none fixed left-0 top-0 z-[89] hidden size-8 rounded-full border border-white/40 lg:block" />
  </>
}
