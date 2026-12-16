import { useState, type FormEvent } from 'react'
import { submitAuth } from '../../viewmodels/useAuth'

const input = 'mt-1 h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 text-stone-50 focus:border-amber-400/60 focus:outline-none'

export default function AuthForm() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const login = mode === 'login'

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await submitAuth(mode, email.trim(), password)
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4 text-left">
      <h2 className="font-serif text-2xl font-semibold text-stone-50">{login ? 'Log in' : 'Create your account'}</h2>
      <label className="block text-sm">
        Email
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
      </label>
      <label className="block text-sm">
        Password
        <input type="password" required minLength={6} autoComplete={login ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} className={input} />
      </label>
      {error && <p role="alert" className="text-sm text-rose-400">{error}</p>}
      <button type="submit" disabled={busy} className="h-11 w-full rounded-xl bg-amber-400 font-semibold text-zinc-950 hover:bg-amber-300 disabled:opacity-60">
        {busy ? 'Please wait…' : login ? 'Log in' : 'Sign up'}
      </button>
      <button type="button" disabled={busy} onClick={() => { setMode(login ? 'signup' : 'login'); setError('') }} className="w-full text-sm text-amber-300 hover:underline">
        {login ? 'New here? Create an account' : 'Already registered? Log in'}
      </button>
    </form>
  )
}
