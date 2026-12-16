
type VercelRequest = {
  method?: string
  query: {
    s?: string | string[]
    page?: string | string[]
  }
}

type VercelResponse = {
  status: (code: number) => VercelResponse
  setHeader: (name: string, value: string) => void
  json: (data: unknown) => void
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      Response: 'False',
      Error: 'Method not allowed.',
    })
  }

  const apiKey = process.env.OMDB_API_KEY

  if (!apiKey) {
    return res.status(500).json({
      Response: 'False',
      Error: 'Movie search is temporarily unavailable.',
    })
  }

  const searchTerm = typeof req.query.s === 'string'
    ? req.query.s.trim()
    : ''

  const pageValue = typeof req.query.page === 'string'
    ? req.query.page
    : '1'

  const page = Number(pageValue)

  if (!searchTerm || searchTerm.length > 100) {
    return res.status(400).json({
      Response: 'False',
      Error: 'Please enter a valid movie title.',
    })
  }

  if (!Number.isInteger(page) || page < 1 || page > 100) {
    return res.status(400).json({
      Response: 'False',
      Error: 'Invalid page number.',
    })
  }

  const params = new URLSearchParams({
    apikey: apiKey,
    s: searchTerm,
    page: String(page),
  })

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?${params.toString()}`,
    )

    const data: unknown = await response.json()

    res.setHeader(
      'Cache-Control',
      'public, s-maxage=60, stale-while-revalidate=300',
    )

    return res.status(response.status).json(data)
  } catch {
    return res.status(502).json({
      Response: 'False',
      Error: 'Could not reach the movie service. Please try again.',
    })
  }
}