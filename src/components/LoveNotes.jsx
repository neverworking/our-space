import { motion } from 'framer-motion'
import QuoteIcon from '../icons/QuoteIcon'

const quotes = [
  'I’ll carry hope for you when you can’t.',
  'Across miles, you’re still my nearest thought.',
  'Our quiet is still together.',
  'Every plan we make is a bridge.',
  'Missing you is proof I loved today well.'
]

export default function LoveNotes() {
  return (
    <section id="notes" className="section">
      <div className="flex items-center gap-2 mb-6">
        <QuoteIcon />
        <h2 className="text-2xl md:text-3xl font-bold">Love Notes</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quotes.map((q, i) => (
          <motion.blockquote key={i} className="card p-5 text-lg"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .2 }}
            transition={{ delay: i * .05 }}>
            “{q}”
          </motion.blockquote>
        ))}
      </div>
    </section>
  )
}
