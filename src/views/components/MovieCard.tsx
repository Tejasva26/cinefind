import { useState } from 'react'
import { Film, Heart } from 'lucide-react'
import type { Movie } from '../../types/movie'

// Full class strings so Tailwind can detect them.
const posterTones = [
  'from-amber-500/70 to-rose-900',
  'from-indigo-500/70 to-slate-900',
  'from-teal-500/60 to-emerald-950',
  'from-fuchsia-500/60 to-violet-950',
  'from-sky-500/60 to-indigo-950',
  'from-orange-500/70 to-red-950',
]

const typeLabels: Record<Movie['type'], string> = {
  movie: 'Movie',
  series: 'Series',
  episode: 'Episode',
  game: 'Game',
}

interface MovieCardProps {
  movie: Movie
  isFavorite: boolean
  busy: boolean
  onToggleFavorite: (movie: Movie) => void
}

export default function MovieCard({ movie, isFavorite, busy, onToggleFavorite }: MovieCardProps) {
  const [posterFailed, setPosterFailed] = useState(false)
  const tone = posterTones[[...movie.id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % posterTones.length]
  const showPoster = movie.poster !== null && !posterFailed

  return (
    // Hover-to-float: lift + slight scale + amber glow. Translate/scale only (no rotation or perspective).
    // Tailwind's hover: variant only applies on devices that can really hover, so touch screens stay still.
    <article
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 transition-[translate,scale,border-color,box-shadow] duration-300 ease-out hover:z-10 hover:-translate-y-3 hover:scale-[1.03] hover:border-amber-400/50 hover:shadow-[0_0_32px_rgba(251,191,36,0.22),0_24px_48px_-12px_rgba(0,0,0,0.8)] motion-reduce:transition-[border-color,box-shadow] motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100"
    >
      {/* The gradient is also the fallback when a poster is missing or fails to load. */}
      <div className={`relative aspect-[2/3] bg-gradient-to-br ${tone}`}>
        {showPoster ? (
          <img
            src={movie.poster ?? undefined}
            alt={`${movie.title} poster`}
            loading="lazy"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setPosterFailed(true)}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <>
            <Film className="absolute right-4 top-4 size-6 text-white/30" aria-hidden />
            <span aria-hidden className="absolute bottom-3 left-4 font-serif text-8xl font-bold leading-none text-white/20">
              {movie.title.charAt(0)}
            </span>
          </>
        )}
        <button
          type="button"
          onClick={() => onToggleFavorite(movie)}
          disabled={busy}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Remove ${movie.title} from favorites` : `Add ${movie.title} to favorites`}
          className="disabled:opacity-50 absolute left-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-zinc-950/60 backdrop-blur transition-colors hover:bg-zinc-950/80 focus-visible:outline-2 focus-visible:outline-amber-300"
        >
          <Heart className={`size-5 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-white'}`} aria-hidden />
        </button>
      </div>
      <div className="space-y-2 p-4">
        <h3 className="truncate font-serif text-lg font-semibold text-stone-50" title={movie.title}>
          {movie.title}
        </h3>
        <div className="flex items-center justify-between text-sm text-stone-400">
          <span>{movie.year}</span>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
            {typeLabels[movie.type]}
          </span>
        </div>
      </div>
    </article>
  )
}
