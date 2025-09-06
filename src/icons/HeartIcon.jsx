export default function HeartIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={`heart ${className}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 21s-7-4.35-9.33-8.13C.64 9.68 2.1 6 5.5 6c2.08 0 3.37 1.01 4.06 2.06C10.25 7.01 11.54 6 13.62 6 17.02 6 18.48 9.68 21.33 12.87 19 16.65 12 21 12 21z"/>
    </svg>
  )
}
