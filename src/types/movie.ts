export type MovieType = 'movie' | 'series' | 'episode' | 'game'

export interface Movie {
  id: string
  title: string
  year: string
  type: MovieType
  /** Poster image URL, or null when OMDb has no poster. */
  poster: string | null
}
