import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import DailyTea from './components/DailyTea'
import Memories from './components/Memories'
import FutureBrews from './components/FutureBrews'
import LoveNotes from './components/LoveNotes'
import TrustJar from './components/TrustJar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import SpaceModal from './components/SpaceModal'

export default function App() {
  const [spaceId, setSpaceId] = useState(localStorage.getItem('our-space:currentSpace') || '')
  const [modalOpen, setModalOpen] = useState(!spaceId)

  useEffect(() => {
    if (spaceId) localStorage.setItem('our-space:currentSpace', spaceId)
  }, [spaceId])

  return (
    <div>
      <Header spaceId={spaceId} onOpenSpace={() => setModalOpen(true)} />
      <Hero onOpenSpace={() => setModalOpen(true)} />
      <DailyTea spaceId={spaceId} />
      <Memories spaceId={spaceId} />
      <FutureBrews spaceId={spaceId} />
      <LoveNotes />
      <TrustJar spaceId={spaceId} />
      <Footer />
      <ScrollToTop />
      {modalOpen && <SpaceModal onClose={() => setModalOpen(false)} onSave={setSpaceId} />}
    </div>
  )
}
