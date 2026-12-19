import type { useHomeViewModel } from '../viewmodels/useHomeViewModel'
import type { Favorites } from '../viewmodels/useFavorites'
import MovieCard from './components/MovieCard'
import MovieCardSkeleton from './components/MovieCardSkeleton'
import SearchBar from './components/SearchBar'
import StatusMessage from './components/StatusMessage'

const gridClass = 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'

interface HomePageProps {
  home: ReturnType<typeof useHomeViewModel>
  favorites: Favorites
}

export default function HomePage({ home, favorites }: HomePageProps) {
  const {
  query,
  setQuery,
  searchTerm,
  movies,
  status,
  error,
  handleSearch,
  retry,
  suggestions,
  selectSuggestion,
} = home

  return (
    <>
        <section className="bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.16),transparent_60%)] px-4 pb-16 pt-16 text-center sm:px-6 sm:pt-24">
          <h1 className="mx-auto max-w-3xl font-serif text-4xl font-bold tracking-tight text-stone-50 sm:text-6xl">
            Discover Your Next Favorite Movie
          </h1>
          <p className="mx-auto mb-10 mt-5 max-w-xl text-base text-stone-400 sm:text-lg">
            Search thousands of movies and series, save the ones you love, and build a watchlist that is always ready for movie night.
          </p>
         <SearchBar
  value={query}
  onChange={setQuery}
  onSubmit={handleSearch}
  suggestions={suggestions}
  onSelectSuggestion={selectSuggestion}
/>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6" aria-labelledby="explore-heading" aria-busy={status === 'loading'}>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="explore-heading" className="font-serif text-2xl font-semibold text-stone-50 sm:text-3xl">
              Explore Movies
            </h2>
            <p className="text-sm text-stone-400">Showing results for “{searchTerm}”</p>
          </div>

          {status === 'loading' && (
            <>
              <span className="sr-only" role="status">Loading movies…</span>
              <div className={gridClass}>
                {Array.from({ length: 8 }, (_, i) => (
                  <MovieCardSkeleton key={i} />
                ))}
              </div>
            </>
          )}

          {status === 'error' && (
            <StatusMessage
              tone="error"
              title="We couldn’t load movies"
              message={error ?? 'Something went wrong. Please try again.'}
              action={
                <button
                  type="button"
                  onClick={retry}
                  className="rounded-xl bg-amber-400 px-5 py-2.5 font-semibold text-zinc-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
                >
                  Try again
                </button>
              }
            />
          )}

          {status === 'empty' && (
            <StatusMessage
              title="No results found"
              message={`Nothing matched “${searchTerm}”. Check the spelling or try a different title.`}
            />
          )}

          {status === 'success' && (
            <div className={gridClass}>
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isFavorite={favorites.isFavorite(movie.id)}
                  busy={favorites.isBusy(movie.id)}
                  onToggleFavorite={favorites.toggle}
                />
              ))}
            </div>
          )}
        </section>
    </>
  )
}
