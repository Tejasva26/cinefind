
import { useCallback, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './viewmodels/useAuth'
import { useFavorites } from './viewmodels/useFavorites'
import { useHomeViewModel } from './viewmodels/useHomeViewModel'
import AuthForm from './views/components/AuthForm'
import FloatingTitles from './views/components/FloatingTitles'
import Header from './views/components/Header'
import FavoritesPage from './views/FavoritesPage'
import HealthPage from './views/HealthPage'
import HomePage from './views/HomePage'

function App() {
  const user = useAuth()
  const [prompt, setPrompt] = useState(false)
  const favorites = useFavorites(user, useCallback(() => setPrompt(true), []))
  const home = useHomeViewModel()

  if (prompt && user) setPrompt(false)

  return (
    <BrowserRouter>
      <div className="min-h-screen overflow-x-clip bg-zinc-950 text-stone-200">
        <FloatingTitles />
        <Header user={user} />
        <main className="relative z-10">
          {favorites.error && (
            <p role="alert" className="fixed inset-x-4 bottom-4 z-30 mx-auto max-w-md rounded-xl bg-rose-950 p-3 text-center text-sm">
              {favorites.error}
            </p>
          )}

          <Routes>
            <Route path="/" element={<HomePage home={home} favorites={favorites} />} />
            <Route path="/favorites" element={<FavoritesPage favorites={favorites} loggedIn={!!user} />} />
            <Route path="/health" element={<HealthPage />} />
            <Route path="/auth" element={user ? <Navigate to="/" replace /> : <div className="mx-auto max-w-sm px-4 py-16"><AuthForm /></div>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {prompt && !user && (
          <dialog ref={(d) => { if (d && !d.open) d.showModal() }} onClose={() => setPrompt(false)} aria-label="Log in to save favorites" className="m-auto w-[min(24rem,92vw)] rounded-2xl border border-white/10 bg-zinc-900 p-6 text-stone-200 backdrop:bg-black/70">
            <p className="mb-4 text-sm text-stone-400">Log in or sign up to save favorites.</p>
            <AuthForm />
            <button type="button" onClick={() => setPrompt(false)} className="mt-3 w-full text-sm text-stone-400 hover:text-stone-50">Close</button>
          </dialog>
        )}
      </div>
    </BrowserRouter>
  )
}

export default App
