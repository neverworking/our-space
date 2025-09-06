import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCollection } from '../hooks/useCollection'
import PlanIcon from '../icons/PlanIcon'

export default function FutureBrews({ spaceId }) {
  const { items, addItem, deleteItem } = useCollection(spaceId, 'plans', { title:'', when:'', note:'' })
  const [title, setTitle] = useState('')
  const [when, setWhen] = useState('')
  const [note, setNote] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addItem({ title: title.trim(), when, note })
    setTitle(''); setWhen(''); setNote('')
  }

  return (
    <section id="plans" className="section">
      <div className="flex items-center gap-2 mb-6">
        <PlanIcon />
        <h2 className="text-2xl md:text-3xl font-bold">Future Brews</h2>
      </div>

      <form onSubmit={submit} className="grid md:grid-cols-[1fr,160px,1fr,120px] gap-3">
        <input className="rounded-xl border px-4 py-3" placeholder="Plan title" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <input className="rounded-xl border px-4 py-3" placeholder="When" value={when} onChange={(e)=>setWhen(e.target.value)} />
        <input className="rounded-xl border px-4 py-3" placeholder="Short note" value={note} onChange={(e)=>setNote(e.target.value)} />
        <button className="btn btn-primary">Add</button>
      </form>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <motion.div key={it.id} whileHover={{ y:-4, scale:1.01 }} whileTap={{ scale:.98 }}
            className="card p-4">
            <h4 className="font-semibold">{it.title}</h4>
            <p className="text-sm text-ink/60">{it.when}</p>
            <p className="mt-2 text-ink/80">{it.note}</p>
            <div className="mt-3 text-right">
              <button onClick={() => deleteItem(it.id)} className="text-xs underline">delete</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
