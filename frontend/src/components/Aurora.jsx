/**
 * Ambient warm-gradient glow made of a few blurred radial blobs.
 *
 * Purely decorative and pointer-inert. The drift animation lives inside the
 * `prefers-reduced-motion: no-preference` guard in the stylesheet, so it holds
 * still for anyone who opted out. Colours are amber -> orange to match the
 * signature gradient.
 */
export default function Aurora({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="animate-aurora absolute -top-[20%] left-[8%] h-[42rem] w-[42rem] rounded-full opacity-70 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,158,11,0.28) 0%, rgba(234,88,12,0.10) 45%, transparent 70%)',
        }}
      />
      <div
        className="animate-aurora absolute right-[2%] top-[6%] h-[34rem] w-[34rem] rounded-full opacity-60 blur-[110px]"
        style={{
          animationDelay: '-6s',
          background:
            'radial-gradient(circle, rgba(249,115,22,0.24) 0%, rgba(251,191,36,0.08) 50%, transparent 72%)',
        }}
      />
      <div
        className="animate-aurora absolute bottom-[-15%] left-[38%] h-[30rem] w-[30rem] rounded-full opacity-40 blur-[130px]"
        style={{
          animationDelay: '-11s',
          background:
            'radial-gradient(circle, rgba(234,88,12,0.20) 0%, transparent 68%)',
        }}
      />
    </div>
  )
}
