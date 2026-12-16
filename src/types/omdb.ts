// Raw shapes returned by the OMDb search endpoint (?s=...).
export interface OmdbSearchItem {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string // "N/A" when missing
}

export type OmdbSearchResponse =
  | { Response: 'True'; Search: OmdbSearchItem[]; totalResults: string }
  | { Response: 'False'; Error: string }
