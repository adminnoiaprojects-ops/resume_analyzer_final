import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Analysis, AnalysisResults, AnalysisStatus } from '../types/analysis'

const getUserAnalysesCollection = (userId: string) => collection(db, 'users', userId, 'analyses')

export async function createAnalysis(input: {
  userId: string
  name: string
  pastedText?: string
  jobTitle?: string
  companyName?: string
  jobDescription?: string
}): Promise<string> {
  const docRef = await addDoc(getUserAnalysesCollection(input.userId), {
    userId: input.userId,
    name: input.name,
    pastedText: input.pastedText ?? null,
    jobTitle: input.jobTitle ?? null,
    companyName: input.companyName ?? null,
    jobDescription: input.jobDescription ?? null,
    status: 'processing' satisfies AnalysisStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return docRef.id
}

export async function updateAnalysisFileUrl(userId: string, analysisId: string, fileUrl: string): Promise<void> {
  await updateDoc(doc(db, 'users', userId, 'analyses', analysisId), {
    fileUrl,
    updatedAt: serverTimestamp(),
  })
}

export async function completeAnalysis(
  userId: string,
  analysisId: string,
  results: AnalysisResults
): Promise<void> {
  await updateDoc(doc(db, 'users', userId, 'analyses', analysisId), {
    status: 'completed',
    score: results.atsScores.score,
    results,
    updatedAt: serverTimestamp(),
  })
}

export async function failAnalysis(userId: string, analysisId: string): Promise<void> {
  await updateDoc(doc(db, 'users', userId, 'analyses', analysisId), {
    status: 'failed',
    updatedAt: serverTimestamp(),
  })
}

function mapAnalysis(id: string, data: Record<string, unknown>): Analysis {
  return {
    id,
    userId: data.userId as string,
    name: data.name as string,
    fileUrl: (data.fileUrl as string) || undefined,
    pastedText: (data.pastedText as string) || undefined,
    jobTitle: (data.jobTitle as string) || undefined,
    companyName: (data.companyName as string) || undefined,
    jobDescription: (data.jobDescription as string) || undefined,
    status: data.status as AnalysisStatus,
    score: (data.score as number) || undefined,
    createdAt: data.createdAt as Timestamp,
    updatedAt: data.updatedAt as Timestamp,
    results: (data.results as AnalysisResults) || undefined,
  }
}

export async function getAnalysis(userId: string, analysisId: string): Promise<Analysis | null> {
  const snapshot = await getDoc(doc(db, 'users', userId, 'analyses', analysisId))
  if (!snapshot.exists()) return null
  return mapAnalysis(snapshot.id, snapshot.data())
}

export async function getUserAnalyses(userId: string, max = 20): Promise<Analysis[]> {
  const q = query(
    getUserAnalysesCollection(userId),
    orderBy('createdAt', 'desc'),
    limit(max)
  )
  const snapshot = await getDocs(q)
  return snapshot.docs.map((d) => mapAnalysis(d.id, d.data()))
}

export function getAnalysisDate(analysis: Analysis): Date {
  if (analysis.createdAt?.toDate) {
    return analysis.createdAt.toDate()
  }
  return new Date()
}
