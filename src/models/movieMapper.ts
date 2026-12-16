import type { Movie, MovieType } from '../types/movie'
import type { OmdbSearchItem } from '../types/omdb'

const knownTypes: MovieType[] = ['movie', 'series', 'episode', 'game']

/** Converts an OMDb search item into the app's Movie model. */
export function toMovie(item: OmdbSearchItem): Movie {
  const type = knownTypes.find((t) => t === item.Type) ?? 'movie'
  const hasPoster = item.Poster && item.Poster !== 'N/A'
  return {
    id: item.imdbID,
    title: item.Title,
    year: item.Year,
    type,
    poster: hasPoster ? item.Poster : null,
  }
}
