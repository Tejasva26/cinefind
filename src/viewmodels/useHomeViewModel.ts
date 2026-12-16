import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { OmdbError, searchMovies } from '../services/omdb'
import type { Movie } from '../types/movie'

const DEFAULT_TERM = 'Batman'

export type SearchStatus = 'loading' | 'error' | 'empty' | 'success'

interface Search {
  id: number
  term: string
}

interface Outcome {
  searchId: number
  movies: Movie[]
  error: string | null
}

export function useHomeViewModel() {
  const [query, setQuery] = useState('')
  const [search, setSearch] = useState<Search>({ id: 0, term: DEFAULT_TERM })
  const [outcome, setOutcome] = useState<Outcome | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    searchMovies(search.term, controller.signal)
      .then(({ movies }) => setOutcome({ searchId: search.id, movies, error: null }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return
        const error = err instanceof OmdbError ? err.message : 'Something went wrong while searching. Please try again.'
        setOutcome({ searchId: search.id, movies: [], error })
      })
    return () => controller.abort() // ignore stale responses when a newer search starts
  }, [search])

  // Results only count if they belong to the latest search; otherwise we are still loading.
  const current = outcome && outcome.searchId === search.id ? outcome : null
  const movies = current?.movies ?? []
  const error = current?.error ?? null
  const status: SearchStatus = !current ? 'loading' : current.error ? 'error' : movies.length === 0 ? 'empty' : 'success'

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const term = query.trim()
    if (term) setSearch((prev) => ({ id: prev.id + 1, term }))
  }

  const retry = () => setSearch((prev) => ({ id: prev.id + 1, term: prev.term }))

  return {
    query,
    setQuery,
    searchTerm: search.term,
    movies,
    status,
    error,
    handleSearch,
    retry,
  }
}
