import type { CSSProperties } from 'react'

// Decorative background "traffic": every title keeps to its own horizontal lane, so titles never
// overlap. Even lanes drive left to right, odd lanes right to left, each at a slightly different speed.
interface TrafficTitle {
  text: string
  size: string
  opacity: number
  duration: number // seconds to cross the screen: longer = slower
  progress: number // 0-1: where on its lane the title starts, so they are spread out from the first frame
  gold?: boolean
}

// Full class strings so Tailwind can detect them. Array order = lane order, top to bottom.
const titles: TrafficTitle[] = [
  { text: 'Inception', size: 'text-3xl sm:text-5xl', opacity: 0.1, duration: 120, progress: 0.15, gold: true },
  { text: 'Interstellar', size: 'text-2xl sm:text-4xl', opacity: 0.08, duration: 105, progress: 0.7 },
  { text: 'Dangal', size: 'text-xl sm:text-3xl', opacity: 0.12, duration: 95, progress: 0.4, gold: true },
  { text: '3 Idiots', size: 'text-2xl sm:text-4xl', opacity: 0.07, duration: 135, progress: 0.85 },
  { text: 'The Dark Knight', size: 'text-3xl sm:text-6xl', opacity: 0.06, duration: 150, progress: 0.3 },
  { text: 'Avatar', size: 'text-2xl sm:text-5xl', opacity: 0.09, duration: 110, progress: 0.6, gold: true },
  { text: 'Oppenheimer', size: 'text-2xl sm:text-4xl', opacity: 0.08, duration: 140, progress: 0.05 },
  { text: 'Titanic', size: 'text-xl sm:text-3xl', opacity: 0.12, duration: 100, progress: 0.5, gold: true },
  { text: 'Jawan', size: 'text-xl sm:text-3xl', opacity: 0.1, duration: 90, progress: 0.9 },
  { text: 'Sholay', size: 'text-2xl sm:text-4xl', opacity: 0.07, duration: 125, progress: 0.25, gold: true },
]

export default function FloatingTitles() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden">
      {titles.map((t, lane) => {
        const leftToRight = lane % 2 === 0
        return (
          <span
            key={t.text}
            className={`absolute left-0 whitespace-nowrap font-serif font-semibold will-change-transform motion-reduce:animate-none motion-reduce:[translate:var(--rest-x)] ${t.size} ${
              leftToRight ? 'animate-drift-ltr' : 'animate-drift-rtl'
            } ${t.gold ? 'text-amber-300' : 'text-stone-100'}`}
            style={
              {
                top: `${4 + lane * 9.5}%`,
                opacity: t.opacity,
                animationDuration: `${t.duration}s`,
                animationDelay: `-${t.progress * t.duration}s`,
                '--rest-x': `${8 + ((lane * 37) % 60)}vw`, // static spot, used only with reduced motion
              } as CSSProperties
            }
          >
            {t.text}
          </span>
        )
      })}
    </div>
  )
}
