import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCollection } from '../hooks/useCollection'
import MemoryIcon from '../icons/MemoryIcon'

export default function Memories({ spaceId }) {
  const { items, addItem, deleteItem } = useCollection(spaceId, 'memories', { title:'', note:'', date:'' })
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [date, setDate] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addItem({ title: title.trim(), note: note.trim(), date })
    setTitle(''); setNote(''); setDate('')
  }

  return (
    <section id="memories" className="section">
      <div className="flex items-center gap-2 mb-6">
        <MemoryIcon />
        <h2 className="text-2xl md:text-3xl font-bold">Memories</h2>
      </div>

      <form onSubmit={submit} className="grid md:grid-cols-[1fr,1fr,160px] gap-3">
        <input className="rounded-xl border px-4 py-3" placeholder="Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <input className="rounded-xl border px-4 py-3" placeholder="Short note" value={note} onChange={(e)=>setNote(e.target.value)} />
        <div className="flex gap-3">
          <input type="date" className="rounded-xl border px-4 py-3 flex-1" value={date} onChange={(e)=>setDate(e.target.value)} />
          <button className="btn btn-primary">Add</button>
        </div>
      </form>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence>
          {items.map((it) => (
            <motion.div key={it.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="card p-4">
              <h4 className="font-semibold">{it.title}</h4>
              <p className="text-ink/80 mt-1">{it.note}</p>
              <div className="mt-3 flex justify-between text-xs text-ink/60">
                <span>{it.date || '—'}</span>
                <button onClick={() => deleteItem(it.id)} className="underline">delete</button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
