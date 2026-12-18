
"use client";

import { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  XCircle,
  LoaderCircle,
  Film,
} from "lucide-react";

import { searchMovies } from "../services/omdb";
import type { Movie } from "../types/movie";
import { useAuth } from "../viewmodels/useAuth";

import Header from "./components/Header";
import FloatingTitles from "./components/FloatingTitles";

export default function HealthPage() {
  const user = useAuth();

  const [status, setStatus] = useState("Checking...");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function checkHealth() {
      try {
        const result = await searchMovies("Inception");

        if (result.movies.length === 0) {
          throw new Error("No movie data was returned.");
        }

        setMovies(result.movies);
        setStatus("Connected");
      } catch (err) {
        setStatus("Failed");
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      }
    }

    checkHealth();
  }, []);

  const connected = status === "Connected";
  const failed = status === "Failed";

  return (
    <div className="min-h-screen overflow-x-clip bg-zinc-950 text-stone-200">
      <FloatingTitles />

      <Header user={user} />

      <main className="relative z-10 mx-auto max-w-5xl px-5 py-16">
        {/* Page Heading */}
        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4">
            <Activity className="h-8 w-8 text-amber-300" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            CineFind Health Check
          </h1>

          <p className="mt-3 text-sm text-stone-400">
            Monitor your application's connection to the movie data service.
          </p>
        </div>

        {/* API Status Card */}
        <section className="rounded-2xl border border-white/10 bg-zinc-900/80 p-6 shadow-xl sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">
                OMDb API Status
              </h2>

              <p className="mt-1 text-sm text-stone-400">
                Live connection test
              </p>
            </div>

            {connected ? (
              <CheckCircle2 className="h-8 w-8 text-emerald-400" />
            ) : failed ? (
              <XCircle className="h-8 w-8 text-rose-400" />
            ) : (
              <LoaderCircle className="h-8 w-8 animate-spin text-amber-300" />
            )}
          </div>

          <div className="mt-6 rounded-xl bg-black/30 p-5">
            <p
              className={`text-xl font-bold ${
                connected
                  ? "text-emerald-400"
                  : failed
                    ? "text-rose-400"
                    : "text-amber-300"
              }`}
            >
              {status}
            </p>

            {error && (
              <p className="mt-2 text-sm text-rose-300">
                {error}
              </p>
            )}
          </div>
        </section>

        {/* Movie Results */}
        {movies.length > 0 && (
          <section className="mt-8">
            <div className="mb-5 flex items-center gap-3">
              <Film className="h-6 w-6 text-amber-300" />

              <div>
                <h2 className="text-xl font-semibold">
                  Successfully Fetched Movie Data
                </h2>

                <p className="text-sm text-stone-400">
                  Real results returned by the OMDb API
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {movies.map((movie) => (
                <div
                  key={movie.id}
                  className="rounded-xl border border-white/10 bg-zinc-900 p-5 transition hover:border-amber-400/40"
                >
                  <h3 className="font-semibold text-stone-100">
                    {movie.title}
                  </h3>

                  <p className="mt-2 text-sm text-stone-400">
                    Year: {movie.year}
                  </p>

                  <p className="mt-1 break-all text-xs text-stone-500">
                    Movie ID: {movie.id}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
