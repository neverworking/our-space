import { motion } from 'framer-motion'
import HeartsBackground from './HeartsBackground'

export default function Hero({ onOpenSpace }) {
  return (
    <section id="hero" className="relative min-h-[70vh] flex items-center">
      <HeartsBackground />
      <div className="section relative">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1 className="text-4xl md:text-6xl font-extrabold tracking-tight"
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              Our Space — Where Love Feels Close
            </motion.h1>
            <motion.p className="mt-4 text-lg md:text-xl text-ink/80"
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .08 }}>
              A gentle place to pour your daily tea, keep memories, plan future brews, and fill our trust jar together.
            </motion.p>
            <motion.div className="mt-6 flex flex-wrap gap-3"
              initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: .14 }}>
              <button onClick={onOpenSpace} className="btn btn-primary">Create / Join Space</button>
              <a href="#daily" className="btn btn-ghost">Explore Sections</a>
            </motion.div>
          </div>
          <motion.div className="card p-8"
            initial={{ scale: .96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: .12 }}>
            <p className="text-ink/80">
              "Distance teaches us to treasure every message, every shared laugh, every little plan."
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <li>❤️ Shared Journal</li>
              <li>📝 Text Memories</li>
              <li>🫖 Future Brews</li>
              <li>🫶 Trust Jar</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
