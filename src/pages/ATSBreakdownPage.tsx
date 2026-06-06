import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, UserCheck } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { RadialChart } from '../components/charts/CircularProgress'
import { PageTransition } from '../components/ui/Animations'
import { useAnalysis } from '../hooks/useAnalyses'

export function ATSBreakdownPage() {
  const { analysisId } = useParams<{ analysisId: string }>()
  const { analysis, loading, error } = useAnalysis(analysisId)

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
      </div>
    )
  }

  if (error || !analysis?.results) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="mb-4 text-white/50">{error || 'Breakdown not available.'}</p>
        <Link to="/dashboard/history">
          <Button variant="outline" size="sm">View History</Button>
        </Link>
      </div>
    )
  }

  const { categoryScores, matchedKeywords, missingKeywords, recruiterFeedback } = analysis.results

  return (
    <PageTransition>
      <div className="mb-8">
        <Link to={`/dashboard/results/${analysisId}`}>
          <Button variant="ghost" size="sm" className="mb-4 -ml-2">
            <ArrowLeft size={16} />
            Back to Results
          </Button>
        </Link>
        <h1 className="text-2xl font-light tracking-tight">ATS Breakdown</h1>
        <p className="text-white/50">{analysis.name}</p>
      </div>

      <Card className="mb-6">
        <h3 className="mb-6 font-medium">Category Scores</h3>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {categoryScores.map((cat, i) => (
            <RadialChart key={cat.name} score={cat.score} name={cat.name} delay={i * 0.15} />
          ))}
        </div>
      </Card>

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="mb-4 font-medium">Matched Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {matchedKeywords.map((kw, i) => (
              <motion.span
                key={kw}
                className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm text-white/70"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                {kw}
              </motion.span>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="mb-4 font-medium">Missing Keywords</h3>
          <div className="flex flex-wrap gap-2">
            {missingKeywords.map((kw, i) => (
              <motion.span
                key={kw}
                className="rounded-full border border-dashed border-white/10 px-3 py-1.5 text-sm text-white/40"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                {kw}
              </motion.span>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <UserCheck size={20} />
          </div>
          <div>
            <h3 className="font-medium">Recruiter Simulation</h3>
            <p className="text-sm text-white/40">Mock first-pass review feedback</p>
          </div>
        </div>
        <div className="space-y-4">
          {[
            { label: 'First Impression', text: recruiterFeedback.firstImpression },
            { label: 'Strengths', text: recruiterFeedback.strengths },
            { label: 'Concerns', text: recruiterFeedback.concerns },
            { label: 'Verdict', text: recruiterFeedback.verdict },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              className="rounded-xl bg-white/[0.03] p-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="mb-1 text-xs font-medium tracking-wider text-white/40 uppercase">
                {item.label}
              </p>
              <p className="text-sm leading-relaxed text-white/70">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </Card>
    </PageTransition>
  )
}
