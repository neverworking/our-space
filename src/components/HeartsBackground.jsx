import { useMemo } from 'react'
import { motion } from 'framer-motion'
import HeartIcon from '../icons/HeartIcon'

export default function HeartsBackground() {
  const hearts = useMemo(() => Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 14 + Math.random() * 24,
    delay: Math.random() * 6,
    dur: 8 + Math.random() * 10,
    opacity: 0.25 + Math.random() * 0.35
  })), [])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute bottom-[-40px]"
          style={{ left: `${h.left}%` }}
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: '-110vh', opacity: [0, h.opacity, 0] }}
          transition={{ duration: h.dur, delay: h.delay, repeat: Infinity, ease: 'linear' }}
        >
          <HeartIcon className="text-primary/70" />
        </motion.div>
      ))}
    </div>
  )
}
