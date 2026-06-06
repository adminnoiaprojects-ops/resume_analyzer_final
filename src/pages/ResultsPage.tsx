import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Download, BarChart3, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { CircularProgress, ProgressBar } from '../components/charts/CircularProgress'
import { PageTransition, staggerContainer, staggerItem } from '../components/ui/Animations'
import { useAnalysis } from '../hooks/useAnalyses'

export function ResultsPage() {
  const { analysisId } = useParams<{ analysisId: string }>()
  const { analysis, loading, error } = useAnalysis(analysisId)
  const [expandedId, setExpandedId] = useState<string | null>('1')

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
        <p className="mb-4 text-white/50">{error || 'Results not available yet.'}</p>
        <Link to="/dashboard/history">
          <Button variant="outline" size="sm">View History</Button>
        </Link>
      </div>
    )
  }

  const { results } = analysis
  const { resumePreview, atsScores, skillMatches, strengths, weaknesses, aiSuggestions } = results

  return (
    <PageTransition>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight">Analysis Results</h1>
          <p className="text-white/50">{analysis.name}</p>
        </div>
        <div className="flex gap-3">
          <Link to={`/dashboard/results/${analysisId}/ats-breakdown`}>
            <Button variant="outline" size="sm">
              <BarChart3 size={16} />
              ATS Breakdown
            </Button>
          </Link>
          <Button variant="outline" size="sm">
            <Download size={16} />
            Download Report
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Card className="sticky top-24">
            <h3 className="mb-4 text-sm font-medium text-white/50">Resume Preview</h3>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-lg font-medium">{resumePreview.name}</p>
                <p className="text-white/50">{resumePreview.title}</p>
              </div>
              <div>
                <p className="mb-1 text-xs font-medium tracking-wider text-white/40 uppercase">Summary</p>
                <p className="leading-relaxed text-white/60">{resumePreview.summary}</p>
              </div>
              {resumePreview.experience.map((exp) => (
                <div key={exp.company}>
                  <p className="font-medium">{exp.role}</p>
                  <p className="text-white/40">{exp.company} · {exp.period}</p>
                  <ul className="mt-2 space-y-1">
                    {exp.bullets.map((b) => (
                      <li key={b} className="text-white/50 before:mr-2 before:content-['·']">{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className="mb-2 text-xs font-medium tracking-wider text-white/40 uppercase">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {resumePreview.skills.map((s) => (
                    <span key={s} className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/60">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6 lg:col-span-3">
          <Card glow className="flex flex-col items-center py-8">
            <CircularProgress
              value={atsScores.score}
              label="Overall ATS Score"
              sublabel=""
              size={180}
            />
          </Card>

          <Card>
            <h3 className="mb-4 font-medium">Skills Match</h3>
            <div className="space-y-4">
              {skillMatches.map((skill, i) => (
                <ProgressBar key={skill.name} label={skill.name} value={skill.match} delay={i * 0.1} />
              ))}
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <div className="mb-4 flex items-center gap-2">
                <CheckCircle size={18} className="text-white/60" />
                <h3 className="font-medium">Strengths</h3>
              </div>
              <motion.ul
                className="space-y-3"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
              >
                {strengths.map((s) => (
                  <motion.li key={s} variants={staggerItem} className="flex gap-2 text-sm text-white/60">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                    {s}
                  </motion.li>
                ))}
              </motion.ul>
            </Card>
            <Card>
              <div className="mb-4 flex items-center gap-2">
                <AlertCircle size={18} className="text-white/60" />
                <h3 className="font-medium">Areas to Improve</h3>
              </div>
              <motion.ul
                className="space-y-3"
                variants={staggerContainer}
                initial="initial"
                animate="animate"
              >
                {weaknesses.map((w) => (
                  <motion.li key={w} variants={staggerItem} className="flex gap-2 text-sm text-white/60">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/30" />
                    {w}
                  </motion.li>
                ))}
              </motion.ul>
            </Card>
          </div>

          <Card>
            <h3 className="mb-4 font-medium">AI Suggestions</h3>
            <div className="space-y-3">
              {aiSuggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className="overflow-hidden rounded-xl border border-white/5 bg-white/[0.02]"
                >
                  <button
                    onClick={() =>
                      setExpandedId(expandedId === suggestion.id ? null : suggestion.id)
                    }
                    className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-white/[0.03]"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          suggestion.priority === 'high'
                            ? 'bg-white/10 text-white/80'
                            : 'bg-white/5 text-white/50'
                        }`}
                      >
                        {suggestion.priority}
                      </span>
                      <span className="text-sm font-medium">{suggestion.title}</span>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`text-white/40 transition-transform ${
                        expandedId === suggestion.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {expandedId === suggestion.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <p className="border-t border-white/5 px-4 py-3 text-sm leading-relaxed text-white/50">
                          {suggestion.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}
