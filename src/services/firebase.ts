import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const env = import.meta.env
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
}

// Without config the app still runs; only accounts and favorites are unavailable.
const app = Object.values(config).every(Boolean) ? initializeApp(config) : null
export const auth = app && getAuth(app) // sessions persist in the browser by default
export const db = app && getFirestore(app)
export const NOT_CONFIGURED = 'Accounts are not set up yet. Add the Firebase values to .env.local and restart.'
