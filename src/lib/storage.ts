import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage } from './firebase'

const UPLOAD_TIMEOUT_MS = 15_000

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error('Upload timed out')), ms)
    ),
  ])
}

export async function uploadResumeFile(
  userId: string,
  analysisId: string,
  file: File
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  const fileRef = ref(storage, `resumes/${userId}/${analysisId}/${safeName}`)
  await withTimeout(uploadBytes(fileRef, file), UPLOAD_TIMEOUT_MS)
  return getDownloadURL(fileRef)
}

export async function uploadPastedText(
  userId: string,
  analysisId: string,
  content: string
): Promise<string> {
  const blob = new Blob([content], { type: 'text/plain' })
  const fileRef = ref(storage, `resumes/${userId}/${analysisId}/pasted-resume.txt`)
  await uploadBytes(fileRef, blob)
  return getDownloadURL(fileRef)
}
