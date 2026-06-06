import { type FirebaseError } from 'firebase/app'

export function getUploadErrorMessage(error: unknown): string {
  const code = (error as FirebaseError)?.code

  switch (code) {
    case 'permission-denied':
      return 'Permission denied. Deploy Firestore rules from firestore.rules in the Firebase Console or run: npx firebase deploy --only firestore:rules'
    case 'storage/unauthorized':
    case 'storage/unauthenticated':
      return 'Storage access denied. Deploy storage.rules in the Firebase Console (Storage → Rules) or run: npx firebase deploy --only storage'
    case 'storage/bucket-not-found':
    case 'storage/invalid-argument':
      return 'Invalid storage bucket. Check VITE_FIREBASE_STORAGE_BUCKET in your .env file matches your Firebase project.'
    case 'unavailable':
      return 'Firebase is temporarily unavailable. Please try again in a moment.'
    default:
      if (error instanceof Error && error.message) {
        return `Upload failed: ${error.message}`
      }
      return 'Upload failed. Check Firebase configuration and security rules, then try again.'
  }
}

export function isStorageError(error: unknown): boolean {
  const code = (error as FirebaseError)?.code
  return typeof code === 'string' && code.startsWith('storage/')
}
