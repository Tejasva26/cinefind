import { collection, deleteDoc, doc, onSnapshot, orderBy, query, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from './firebase'
import type { Movie } from '../types/movie'

const favorites = (uid: string) => collection(db!, 'users', uid, 'favorites')

export function watchFavorites(uid: string, onData: (movies: Movie[]) => void, onError: () => void) {
  return onSnapshot(
    query(favorites(uid), orderBy('addedAt', 'desc')),
    (snap) => onData(snap.docs.map((d) => d.data() as Movie)),
    onError,
  )
}

// The IMDb ID is the document ID, so a movie cannot be saved twice.
export const addFavorite = (uid: string, { id, title, year, type, poster }: Movie) =>
  setDoc(doc(favorites(uid), id), { id, title, year, type, poster, addedAt: serverTimestamp() })

export const removeFavorite = (uid: string, id: string) => deleteDoc(doc(favorites(uid), id))
