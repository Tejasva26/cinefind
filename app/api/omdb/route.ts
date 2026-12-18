export async function GET(request: Request) {
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    return Response.json(
      { Response: "False", Error: "Movie search is temporarily unavailable." },
      { status: 500 }
    );
  }

  const { searchParams } = new URL(request.url);
  const searchTerm = (searchParams.get("s") ?? "").trim();
  const pageValue = searchParams.get("page") ?? "1";
  const page = Number(pageValue);

  if (!searchTerm || searchTerm.length > 100) {
    return Response.json(
      { Response: "False", Error: "Please enter a valid movie title." },
      { status: 400 }
    );
  }

  if (!Number.isInteger(page) || page < 1 || page > 100) {
    return Response.json(
      { Response: "False", Error: "Invalid page number." },
      { status: 400 }
    );
  }

  const params = new URLSearchParams({
    apikey: apiKey,
    s: searchTerm,
    page: String(page),
  });

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?${params.toString()}`
    );

    const data: unknown = await response.json();

    return Response.json(data, {
      status: response.status,
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch {
    return Response.json(
      { Response: "False", Error: "Could not reach the movie service. Please try again." },
      { status: 502 }
    );
  }
}
