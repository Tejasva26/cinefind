
import { useEffect, useState } from 'react'
import { searchMovies } from '../services/omdb'
import type { Movie } from '../types/movie'

export default function HealthPage() {
  const [status, setStatus] = useState('Checking...')
  const [movies, setMovies] = useState<Movie[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    async function checkHealth() {
      try {
        const result = await searchMovies('Inception')

        if (result.movies.length === 0) {
          throw new Error('No movie data was returned.')
        }

        setMovies(result.movies)
        setStatus('Connected')
      } catch (err) {
        setStatus('Failed')
        setError(
          err instanceof Error
            ? err.message
            : 'Something went wrong.'
        )
      }
    }

    checkHealth()
  }, [])

  return (
    <main style={{ padding: '30px' }}>
      <h1>CineFind Health Check</h1>

      <h2>
        OMDb API Status: {status}
      </h2>

      {error && <p>{error}</p>}

      {movies.length > 0 && (
        <section>
          <h2>Successfully Fetched Movie Data</h2>

          {movies.map((movie) => (
            <div key={movie.id}>
              <h3>{movie.title}</h3>
              <p>Year: {movie.year}</p>
             <p>Movie ID: {movie.id}</p>
            </div>
          ))}
        </section>
      )}
    </main>
  )
}
