import { useEffect, useState } from 'react'
import { getUserAnalyses, getAnalysis } from '../lib/analyses'
import { useAuth } from '../contexts/AuthContext'
import type { Analysis } from '../types/analysis'

export function useAnalyses(max = 20) {
  const { user } = useAuth()
  const [analyses, setAnalyses] = useState<Analysis[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) {
      setAnalyses([])
      setLoading(false)
      return
    }

    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getUserAnalyses(user!.uid, max)
        if (!cancelled) setAnalyses(data)
      } catch {
        if (!cancelled) setError('Failed to load analyses.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [user, max])

  return { analyses, loading, error }
}

export function useAnalysis(analysisId: string | undefined) {
  const { user } = useAuth()
  const [analysis, setAnalysis] = useState<Analysis | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!analysisId || !user) {
      setLoading(false)
      return
    }

    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')
      try {
        const data = await getAnalysis(user!.uid, analysisId!)
        if (!cancelled) {
          if (!data) setError('Analysis not found.')
          setAnalysis(data)
        }
      } catch {
        if (!cancelled) setError('Failed to load analysis.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [analysisId])

  return { analysis, loading, error }
}
