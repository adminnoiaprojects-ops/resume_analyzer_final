import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FileText, ArrowRight, Upload } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { CircularProgress } from '../components/charts/CircularProgress'
import { PageTransition } from '../components/ui/Animations'
import { useAnalyses } from '../hooks/useAnalyses'
import { getAnalysisDate } from '../lib/analyses'
import { formatDate } from '../lib/utils'

export function HistoryPage() {
  const { analyses, loading, error } = useAnalyses()
  const completed = analyses.filter((a) => a.status === 'completed')

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="mb-2 text-red-300">{error}</p>
        <p className="text-sm text-white/40">
          Ensure Firestore is enabled and security rules are deployed.
        </p>
      </div>
    )
  }

  if (completed.length === 0) {
    return (
      <PageTransition>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white/[0.03]">
              <FileText size={32} className="text-white/30" />
            </div>
            <h2 className="mb-2 text-xl font-light">No resumes analyzed yet</h2>
            <p className="mb-6 max-w-sm text-white/50">
              Upload your first resume to start getting AI-powered insights and ATS scores.
            </p>
            <Link to="/dashboard/upload">
              <Button>
                <Upload size={16} />
                Analyze Resume
              </Button>
            </Link>
          </motion.div>
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Dashboard</h1>
          <p className="text-white/50">{completed.length} analyses total</p>
        </div>
        <Link to="/dashboard/upload">
          <Button size="sm">
            <Upload size={16} />
            New Analysis
          </Button>
        </Link>
      </div>

      <Card className="hidden overflow-hidden p-0 md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/5 text-left text-sm text-white/40">
              <th className="px-6 py-4 font-medium">Resume Name</th>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">ATS Score</th>
              <th className="px-6 py-4 font-medium">Job Match %</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {completed.map((item, i) => (
              <motion.tr
                key={item.id}
                className="border-b border-white/5 transition-colors hover:bg-white/[0.02]"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <FileText size={16} className="text-white/40" />
                    <span className="text-sm">{item.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-white/50">
                  {formatDate(getAnalysisDate(item))}
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium">{item.score ?? '—'}</span>
                  <span className="text-white/30">/100</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium">{item.results?.jobMatchPercentage ?? '—'}</span>
                  <span className="text-white/30">%</span>
                </td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-white/5 px-3 py-1 text-xs capitalize text-white/60">
                    {item.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <Link to={`/dashboard/results/${item.id}`}>
                    <Button variant="ghost" size="sm">
                      View
                      <ArrowRight size={14} />
                    </Button>
                  </Link>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div className="space-y-4 md:hidden">
        {completed.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card hover className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CircularProgress
                  value={item.score ?? 0}
                  size={48}
                  strokeWidth={3}
                  animated={false}
                />
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-white/40">{formatDate(getAnalysisDate(item))} · Job Match: {item.results?.jobMatchPercentage ?? '—'}%</p>
                </div>
              </div>
              <Link to={`/dashboard/results/${item.id}`}>
                <ArrowRight size={16} className="text-white/40" />
              </Link>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  )
}
