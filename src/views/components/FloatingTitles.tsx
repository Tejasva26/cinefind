
import type { CSSProperties } from 'react'

interface TrafficTitle {
  text: string
  size: string
  opacity: number
  duration: number
  progress: number
  gold?: boolean
}

const titles: TrafficTitle[] = [
  { text: 'Inception', size: 'text-3xl sm:text-5xl', opacity: 0.1, duration: 90, progress: 0.15, gold: true },
  { text: 'Interstellar', size: 'text-2xl sm:text-4xl', opacity: 0.08, duration: 79, progress: 0.7 },
  { text: 'Dangal', size: 'text-xl sm:text-3xl', opacity: 0.12, duration: 71, progress: 0.4, gold: true },
  { text: '3 Idiots', size: 'text-2xl sm:text-4xl', opacity: 0.07, duration: 101, progress: 0.85 },
  { text: 'The Dark Knight', size: 'text-3xl sm:text-6xl', opacity: 0.06, duration: 113, progress: 0.3 },
  { text: 'Avatar', size: 'text-2xl sm:text-5xl', opacity: 0.09, duration: 83, progress: 0.6, gold: true },
  { text: 'Oppenheimer', size: 'text-2xl sm:text-4xl', opacity: 0.08, duration: 105, progress: 0.05 },
  { text: 'Titanic', size: 'text-xl sm:text-3xl', opacity: 0.12, duration: 75, progress: 0.5, gold: true },
  { text: 'Jawan', size: 'text-xl sm:text-3xl', opacity: 0.1, duration: 68, progress: 0.9 },
  { text: 'Sholay', size: 'text-2xl sm:text-4xl', opacity: 0.07, duration: 94, progress: 0.25, gold: true },
]

export default function FloatingTitles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-[61px] bottom-0 z-0 select-none overflow-hidden"
    >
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
                '--rest-x': `${8 + ((lane * 37) % 60)}vw`,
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
