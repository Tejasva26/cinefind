
import { toMovie } from '../models/movieMapper'
import type { Movie } from '../types/movie'
import type { OmdbSearchResponse } from '../types/omdb'

/** Error with a message that is safe to show to the user. */
export class OmdbError extends Error {}

export async function searchMovies(
  query: string,
  signal?: AbortSignal,
  page = 1,
): Promise<{ movies: Movie[]; totalResults: number }> {
  const trimmedQuery = query.trim()

  if (!trimmedQuery) {
    return { movies: [], totalResults: 0 }
  }

  const params = new URLSearchParams({
    s: trimmedQuery,
    page: String(page),
  })

  let response: Response

  try {
    response = await fetch(`/api/omdb?${params.toString()}`, {
      signal,
    })
  } catch (err) {
    if (signal?.aborted) throw err

    throw new OmdbError(
      'Could not reach the movie service. Check your internet connection and try again.',
    )
  }

  let data: OmdbSearchResponse

  try {
    data = (await response.json()) as OmdbSearchResponse
  } catch {
    throw new OmdbError(
      'The movie service returned an unexpected response. Please try again.',
    )
  }

 if (!response.ok) {
  const errorMessage =
    data.Response === 'False'
      ? data.Error
      : 'Movie search failed. Please try again.'

  throw new OmdbError(errorMessage)
}

  if (data.Response === 'True') {
    return {
      movies: data.Search.map(toMovie),
      totalResults:
        Number(data.totalResults) || data.Search.length,
    }
  }

  switch (data.Error) {
    case 'Movie not found!':
      return { movies: [], totalResults: 0 }

    case 'Too many results.':
      throw new OmdbError(
        'That search is too broad. Try a longer or more specific title.',
      )

    case 'Invalid API key!':
      throw new OmdbError(
        'The movie service configuration is invalid. Please try again later.',
      )

    default:
      throw new OmdbError(
        data.Error || 'OMDb could not complete the search.',
      )
  }
}