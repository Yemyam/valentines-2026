import Scrapbook from './components/Scrapbook.tsx'

function App() {
  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-gradient-to-br from-[#fce4ec] via-[#fdf6ec] to-[#f3e5f5]">
      {/* Soft background decorations */}
      <div className="pointer-events-none absolute inset-0">
        {/* Large blurred circles for depth */}
        <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-blush/20 blur-3xl" />
        <div className="absolute -right-16 -bottom-16 h-72 w-72 rounded-full bg-lavender/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-48 w-48 rounded-full bg-peach/15 blur-3xl" />

        {/* Tiny scattered hearts */}
        {[
          { top: '8%', left: '12%', size: 12, delay: 0, rotate: -15 },
          { top: '15%', right: '18%', size: 10, delay: 0.5, rotate: 20 },
          { top: '75%', left: '8%', size: 14, delay: 1, rotate: -8 },
          { top: '82%', right: '10%', size: 11, delay: 1.5, rotate: 12 },
          { top: '45%', left: '5%', size: 9, delay: 2, rotate: -25 },
          { top: '55%', right: '6%', size: 13, delay: 0.8, rotate: 30 },
        ].map((h, i) => (
          <div
            key={i}
            className="animate-float absolute text-rose-soft/40"
            style={{
              top: h.top,
              left: h.left,
              right: h.right,
              fontSize: h.size,
              animationDelay: `${h.delay}s`,
              ['--base-rotate' as string]: `${h.rotate}deg`,
            }}
          >
            &#x2764;
          </div>
        ))}

        {/* Sparkle dots */}
        {[
          { top: '20%', left: '25%', delay: 0 },
          { top: '30%', right: '20%', delay: 0.7 },
          { top: '70%', left: '15%', delay: 1.2 },
          { top: '60%', right: '25%', delay: 0.3 },
        ].map((s, i) => (
          <div
            key={`s-${i}`}
            className="animate-sparkle absolute h-1.5 w-1.5 rounded-full bg-kraft/30"
            style={{
              top: s.top,
              left: s.left,
              right: s.right,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>

      <Scrapbook />
    </div>
  )
}

export default App
