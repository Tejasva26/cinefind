import { useEffect, useState } from 'react'
import type { User } from 'firebase/auth'
import { addFavorite, removeFavorite, watchFavorites } from '../services/favorites'
import type { Movie } from '../types/movie'

export function useFavorites(user: User | null | undefined, onLoginNeeded: () => void) {
  const uid = user?.uid
  const [data, setData] = useState<{ uid: string; movies: Movie[]; failed: boolean } | null>(null)
  const [pending, setPending] = useState<Set<string>>(new Set())
  const [failure, setFailure] = useState<{ uid: string; text: string } | null>(null)

  useEffect(() => {
    if (!uid) return
    // The returned unsubscribe runs on logout or account change.
    return watchFavorites(
      uid,
      (movies) => setData({ uid, movies, failed: false }),
      () => setData({ uid, movies: [], failed: true }),
    )
  }, [uid])

  // Data belonging to any other account is ignored.
  const current = uid && data?.uid === uid ? data : null
  const movies = current?.movies ?? []
  const ids = new Set(movies.map((m) => m.id))
  const loading = user === undefined || (!!uid && !current)

  const toggle = async (movie: Movie) => {
    if (!uid) return onLoginNeeded()
    const key = `${uid}:${movie.id}`
    setFailure(null)
    setPending((p) => new Set(p).add(key))
    try {
      await (ids.has(movie.id) ? removeFavorite(uid, movie.id) : addFavorite(uid, movie))
    } catch {
      setFailure({ uid, text: `Could not update “${movie.title}”. Please try again.` })
    } finally {
      setPending((p) => new Set([...p].filter((k) => k !== key)))
    }
  }

  return {
    movies,
    loading,
    loadFailed: current?.failed ?? false,
    error: failure && failure.uid === uid ? failure.text : null,
    isFavorite: (id: string) => ids.has(id),
    isBusy: (id: string) => loading || pending.has(`${uid}:${id}`),
    toggle,
  }
}
export type Favorites = ReturnType<typeof useFavorites>
