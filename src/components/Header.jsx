import { motion } from 'framer-motion'
import HeartIcon from '../icons/HeartIcon'

const nav = [
  { id: 'hero', label: 'Home' },
  { id: 'daily', label: 'Daily Tea' },
  { id: 'memories', label: 'Memories' },
  { id: 'plans', label: 'Future Brews' },
  { id: 'notes', label: 'Love Notes' },
  { id: 'trust', label: 'Trust Jar' }
]

export default function Header({ onOpenSpace, spaceId }) {
  return (
    <header className="sticky-header">
      <div className="container-max flex items-center justify-between py-3">
        <motion.a href="#hero" className="flex items-center gap-2 font-semibold"
          initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <HeartIcon className="w-6 h-6 text-primary" />
          <span>Our Space</span>
        </motion.a>
        <nav className="hidden md:flex items-center gap-4">
          {nav.map((n, i) => (
            <motion.a key={n.id} href={`#${n.id}`} className="px-3 py-2 rounded-xl hover:bg-white"
              initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: i * 0.03 }}>
              {n.label}
            </motion.a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={onOpenSpace} className="btn btn-primary">{spaceId ? `Space: ${spaceId}` : 'Create / Join Space'}</button>
        </div>
      </div>
    </header>
  )
}
