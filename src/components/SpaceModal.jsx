import { useState } from 'react'
import { motion } from 'framer-motion'

export default function SpaceModal({ onClose, onSave }) {
  const [id, setId] = useState('')

  return (
    <div className="fixed inset-0 z-[60] bg-black/40 flex items-center justify-center p-4">
      <motion.div className="card w-full max-w-md p-6"
        initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <h3 className="text-xl font-semibold">Create / Join Space</h3>
        <p className="text-ink/70 mt-1 text-sm">Share the same Space Code with your partner to sync in real-time.</p>
        <input
          className="mt-4 w-full rounded-xl border px-4 py-2 outline-none focus:ring-2 focus:ring-primary"
          placeholder="e.g., rishi-anu-2025"
          value={id}
          onChange={(e) => setId(e.target.value.trim())}
        />
        <div className="mt-4 flex gap-2 justify-end">
          <button onClick={onClose} className="btn btn-ghost">Cancel</button>
          <button onClick={() => { if(id){ onSave(id); onClose(); }}} className="btn btn-primary">Use This Code</button>
        </div>
      </motion.div>
    </div>
  )
}
