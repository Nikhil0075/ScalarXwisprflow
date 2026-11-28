/** Rising sun over a bridge (setu). */
export default function Logo({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <defs>
        <radialGradient id="sun" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFE08A" />
          <stop offset="55%" stopColor="#FF9A1F" />
          <stop offset="100%" stopColor="#FF5A3C" />
        </radialGradient>
      </defs>
      {[-60, -30, 0, 30, 60].map((a) => (
        <rect key={a} x="22.5" y="3" width="3" height="7" rx="1.5" fill="#FF9A1F" transform={`rotate(${a} 24 27)`} />
      ))}
      <circle cx="24" cy="27" r="11" fill="url(#sun)" />
      <path d="M5 39 Q24 22 43 39" fill="none" stroke="#3B1F0E" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 33.5v6M18 29.5v10M24 28v11.5M30 29.5v10M36 33.5v6" stroke="#3B1F0E" strokeWidth="2" strokeLinecap="round" />
      <path d="M3 41h42" stroke="#3B1F0E" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
