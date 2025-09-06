import { useMemo } from 'react'
import { useCollection } from '../hooks/useCollection'
import TrustIcon from '../icons/TrustIcon'

export default function TrustJar({ spaceId }) {
  const { items: daily } = useCollection(spaceId, 'daily', {})
  const { items: memories } = useCollection(spaceId, 'memories', {})
  const { items: plans } = useCollection(spaceId, 'plans', {})
  const total = daily.length + memories.length + plans.length
  const target = 30
  const pct = Math.min(100, Math.round((total / target) * 100))

  return (
    <section id="trust" className="section">
      <div className="flex items-center gap-2 mb-4">
        <TrustIcon />
        <h2 className="text-2xl md:text-3xl font-bold">Trust Jar</h2>
      </div>
      <p className="text-ink/70">Every entry we add fills our jar. Target: {target} entries.</p>
      <div className="mt-4 w-full h-4 rounded-full bg-white border overflow-hidden">
        <div className="h-full bg-primary transition-[width] duration-700" style={{ width: pct + '%' }} />
      </div>
      <div className="mt-2 text-sm text-ink/70">{pct}% full • {total} entries</div>
    </section>
  )
}
