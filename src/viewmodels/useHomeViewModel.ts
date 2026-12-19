
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { OmdbError, searchMovies } from '../services/omdb'
import type { Movie } from '../types/movie'

const DEFAULT_TERMS = [
  'Inception',
  'Interstellar',
  'Avatar',
  'Gladiator',
  'Titanic',
  'Joker',
  'Avengers',
  'Harry Potter',
  'Jurassic Park',
  'The Matrix',
  'Deadpool',
  'Spider-Man',
]

const DEFAULT_TERM = 'Inception'
const SEARCH_DELAY = 400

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
  const [defaultTerm, setDefaultTerm] = useState(DEFAULT_TERM)

  const [search, setSearch] = useState<Search>({
    id: 0,
    term: DEFAULT_TERM,
  })

  const [outcome, setOutcome] = useState<Outcome | null>(null)

  // Select a random default movie after the component mounts.
  useEffect(() => {
    const randomTerm =
      DEFAULT_TERMS[Math.floor(Math.random() * DEFAULT_TERMS.length)]

    setDefaultTerm(randomTerm)
  }, [])

  // Automatically search whenever the user types at least 3 characters.
  useEffect(() => {
    const term = query.trim()

    if (!term) {
      setSearch((prev) =>
        prev.term === defaultTerm
          ? prev
          : { id: prev.id + 1, term: defaultTerm },
      )
      return
    }

    if (term.length < 3) return

    const timeout = setTimeout(() => {
      setSearch((prev) => ({ id: prev.id + 1, term }))
    }, SEARCH_DELAY)

    return () => clearTimeout(timeout)
  }, [query, defaultTerm])

  // Fetch results for the latest search.
  useEffect(() => {
    if (!search.term) return

    const controller = new AbortController()

    searchMovies(search.term, controller.signal)
      .then(({ movies }) => {
        setOutcome({
          searchId: search.id,
          movies,
          error: null,
        })
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return

        const error =
          err instanceof OmdbError
            ? err.message
            : 'Something went wrong while searching. Please try again.'

        setOutcome({
          searchId: search.id,
          movies: [],
          error,
        })
      })

    return () => controller.abort()
  }, [search])

  // Don't display results belonging to an older search.
  const current =
    outcome && outcome.searchId === search.id ? outcome : null

  const movies = current?.movies ?? []
  const error = current?.error ?? null

  const status: SearchStatus =
    !current
      ? 'loading'
      : current.error
        ? 'error'
        : movies.length === 0
          ? 'empty'
          : 'success'

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const term = query.trim()

    if (term.length >= 3) {
      setSearch((prev) => ({ id: prev.id + 1, term }))
    }
  }

  const selectSuggestion = (title: string) => {
    setQuery(title)
  }

  const retry = () => {
    if (search.term) {
      setSearch((prev) => ({ id: prev.id + 1, term: prev.term }))
    }
  }

  return {
    query,
    setQuery,
    searchTerm: search.term || query,
    movies,
    status,
    error,
    handleSearch,
    retry,
    selectSuggestion,
    suggestions: movies,
  }
}
