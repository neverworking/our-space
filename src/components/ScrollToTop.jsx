import { useEffect, useState } from 'react'
import UpIcon from '../icons/UpIcon'

export default function ScrollToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', on); on()
    return () => window.removeEventListener('scroll', on)
  }, [])

  if (!show) return null
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 p-3 rounded-full bg-primary text-white shadow-xl">
      <UpIcon className="w-5 h-5" />
    </button>
  )
}
