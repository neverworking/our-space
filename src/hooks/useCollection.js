import { useEffect, useMemo, useState } from 'react'
import { nanoid } from 'nanoid'
import { db } from '../lib/firebase'
import {
  collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy, serverTimestamp
} from 'firebase/firestore'

export function useCollection(spaceId, name, shape = {}) {
  const [items, setItems] = useState([])
  const [online, setOnline] = useState(Boolean(db))
  const storageKey = useMemo(() => `our-space:${spaceId}:${name}`, [spaceId, name])

  useEffect(() => {
    const raw = localStorage.getItem(storageKey)
    if (raw) { try { setItems(JSON.parse(raw)) } catch {} }
  }, [storageKey])

  useEffect(() => {
    if (!db || !spaceId) return
    const q = query(collection(db, 'spaces', spaceId, name), orderBy('createdAt','desc'))
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setItems(data)
      setOnline(true)
      localStorage.setItem(storageKey, JSON.stringify(data))
    }, () => setOnline(false))
    return () => unsub()
  }, [spaceId, name, storageKey])

  const addItem = async (payload) => {
    const item = { id: nanoid(10), ...payload, createdAt: new Date().toISOString() }
    setItems(p => [item, ...p])
    const current = JSON.parse(localStorage.getItem(storageKey) || '[]')
    localStorage.setItem(storageKey, JSON.stringify([item, ...current]))
    if (db && spaceId) {
      try {
        await addDoc(collection(db, 'spaces', spaceId, name), { ...payload, createdAt: serverTimestamp() })
      } catch { setOnline(false) }
    }
  }

  const deleteItem = async (id) => {
    setItems(p => p.filter(x => x.id !== id))
    const cur = JSON.parse(localStorage.getItem(storageKey) || '[]').filter(x => x.id !== id)
    localStorage.setItem(storageKey, JSON.stringify(cur))
    if (db && spaceId) {
      try { await deleteDoc(doc(db, 'spaces', spaceId, name, id)) } catch { setOnline(false) }
    }
  }

  return { items, addItem, deleteItem, online }
}
