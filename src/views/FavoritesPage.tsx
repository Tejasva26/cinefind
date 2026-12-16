import { Link } from 'react-router-dom'
import type { Favorites } from '../viewmodels/useFavorites'
import MovieCard from './components/MovieCard'
import StatusMessage from './components/StatusMessage'

export default function FavoritesPage({ favorites, loggedIn }: { favorites: Favorites; loggedIn: boolean }) {
  const { movies, loading, loadFailed } = favorites
  const link = (to: string, text: string) => <Link to={to} className="font-semibold text-amber-300 hover:underline">{text}</Link>

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="mb-6 font-serif text-3xl font-semibold text-stone-50">Your Favorites</h1>
      {loading ? (
        <p role="status">Loading favorites…</p>
      ) : !loggedIn ? (
        <StatusMessage title="Log in to see your favorites" message="Your saved movies are private to your account." action={link('/auth', 'Log in or sign up')} />
      ) : loadFailed ? (
        <StatusMessage tone="error" title="We couldn’t load your favorites" message="Check your connection and Firestore setup, then refresh." />
      ) : movies.length === 0 ? (
        <StatusMessage title="No favorites yet" message="Tap the heart on a movie to save it here." action={link('/', 'Discover movies')} />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} isFavorite busy={favorites.isBusy(m.id)} onToggleFavorite={favorites.toggle} />
          ))}
        </div>
      )}
    </section>
  )
}
