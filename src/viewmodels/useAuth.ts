import { useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, type User } from 'firebase/auth'
import { auth, NOT_CONFIGURED } from '../services/firebase'

const messages: Record<string, string> = {
  'auth/email-already-in-use': 'An account with this email already exists. Log in instead.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/weak-password': 'Use a password with at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Wait a little and try again.',
  'auth/network-request-failed': 'Network error. Check your connection.',
  'auth/operation-not-allowed': 'Enable Email/Password sign-in in the Firebase Console.',
}

export async function submitAuth(mode: 'login' | 'signup', email: string, password: string) {
  if (!auth) throw new Error(NOT_CONFIGURED)
  const action = mode === 'login' ? signInWithEmailAndPassword : createUserWithEmailAndPassword
  try {
    await action(auth, email, password)
  } catch (err) {
    throw new Error(messages[(err as { code?: string }).code ?? ''] ?? 'Could not sign you in. Please try again.', { cause: err })
  }
}

export const logout = () => (auth ? signOut(auth) : Promise.resolve())

/** undefined = still restoring the session, null = logged out. */
export function useAuth() {
  const [user, setUser] = useState<User | null | undefined>(auth ? undefined : null)
  useEffect(() => (auth ? onAuthStateChanged(auth, setUser) : undefined), [])
  return user
}
