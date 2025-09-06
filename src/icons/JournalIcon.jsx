export default function JournalIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="3" width="14" height="18" rx="2"/>
      <path d="M8 7h6M8 11h6M8 15h4"/>
      <path d="M18 3v14a2 2 0 0 0 2 2"/>
    </svg>
  )
}
