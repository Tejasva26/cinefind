
import { Search, Film } from "lucide-react";
import type { FormEvent } from "react";
import type { Movie } from "../../types/movie";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  suggestions: Movie[];
  onSelectSuggestion: (title: string) => void;
}

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  suggestions,
  onSelectSuggestion,
}: SearchBarProps) {
  const showSuggestions =
    value.trim().length >= 3 && suggestions.length > 0;

  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className="relative z-20 mx-auto flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/80 p-2 shadow-2xl shadow-black/40 focus-within:border-amber-400/60 sm:flex-row"
    >
      <label htmlFor="movie-search" className="sr-only">
        Search movies
      </label>

      <div className="flex flex-1 items-center gap-3 px-3">
        <Search
          className="size-5 shrink-0 text-stone-500"
          aria-hidden
        />

        <input
          id="movie-search"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by movie or series title"
          autoComplete="off"
          className="h-12 w-full appearance-none bg-transparent text-base text-stone-50 placeholder:text-stone-500 [color-scheme:dark] focus:outline-none [&:-webkit-autofill]:[-webkit-text-fill-color:#fafaf9] [&:-webkit-autofill]:[box-shadow:0_0_0_1000px_#18181b_inset]"
        />
      </div>

      <button
        type="submit"
        className="flex h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 font-semibold text-zinc-950 transition-colors hover:bg-amber-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
      >
        <Search className="size-4" aria-hidden />
        Search
      </button>

      {showSuggestions && (
        <div className="absolute left-0 right-0 top-full mt-2 max-h-80 overflow-y-auto rounded-xl border border-white/10 bg-zinc-900 p-2 text-left shadow-2xl">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-stone-500">
            Movie suggestions
          </p>

          {suggestions.slice(0, 8).map((movie) => (
            <button
              key={movie.id}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => onSelectSuggestion(movie.title)}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-stone-200 transition-colors hover:bg-white/10 hover:text-amber-300 focus-visible:bg-white/10 focus-visible:outline-none"
            >
              <Film className="size-4 shrink-0 text-amber-400" />
              <span className="min-w-0 flex-1 truncate">
                {movie.title}
              </span>
              <span className="text-xs text-stone-500">
                {movie.year}
              </span>
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
