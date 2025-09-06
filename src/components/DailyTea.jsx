import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCollection } from '../hooks/useCollection'
import JournalIcon from '../icons/JournalIcon'

export default function DailyTea({ spaceId }) {
  const { items, addItem, deleteItem, online } = useCollection(spaceId, 'daily', { text: '', mood: '' })
  const [text, setText] = useState('')
  const [mood, setMood] = useState('🌤️')

  const submit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    addItem({ text: text.trim(), mood })
    setText('')
  }

  return (
    <section id="daily" className="section">
      <div className="flex items-center gap-2 mb-6">
        <JournalIcon />
        <h2 className="text-2xl md:text-3xl font-bold">Daily Tea & Our Feelings</h2>
        <span className={`ml-auto text-xs rounded-full px-2 py-1 ${online ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {online ? 'online' : 'offline'}
        </span>
      </div>
      <form onSubmit={submit} className="grid md:grid-cols-[1fr,140px,120px] gap-3">
        <input className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-primary" placeholder="Pour your tea..."
               value={text} onChange={(e) => setText(e.target.value)} />
        <select value={mood} onChange={(e)=>setMood(e.target.value)} className="rounded-xl border px-3 py-3">
          <option>😊</option><option>🥲</option><option>🌤️</option><option>🌧️</option><option>💪</option><option>🫶</option>
        </select>
        <button className="btn btn-primary">Add Entry</button>
      </form>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {items.map((it) => (
            <motion.div key={it.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="card p-4">
              <div className="text-2xl">{it.mood}</div>
              <p className="mt-2 text-ink/80">{it.text}</p>
              <div className="mt-4 flex justify-between text-xs text-ink/60">
                <span>{new Date(it.createdAt || Date.now()).toLocaleString()}</span>
                <button onClick={() => deleteItem(it.id)} className="underline">delete</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
