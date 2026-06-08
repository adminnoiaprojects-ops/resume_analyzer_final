import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Target, Eye, Zap, Layers, ArrowRight } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { CircularProgress } from '../components/charts/CircularProgress'
import { PageTransition, staggerContainer, staggerItem } from '../components/ui/Animations'
import { useAnalyses } from '../hooks/useAnalyses'
import { getAnalysisDate } from '../lib/analyses'
import { formatDate } from '../lib/utils'

const iconMap = {
  target: Target,
  eye: Eye,
  zap: Zap,
  layers: Layers,
}

export function DashboardPage() {
  const { user } = useAuth()
  const { analyses, loading } = useAnalyses(4)
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'there'

  const completed = analyses.filter((a) => a.status === 'completed')
  const latest = completed[0]
  const avgScore =
    completed.length > 0
      ? Math.round(completed.reduce((sum, a) => sum + (a.score ?? 0), 0) / completed.length)
      : null

  const allSkills = completed.flatMap((a) => a.results?.skillMatches || [])
  const skillFrequency = allSkills.reduce((acc, skill) => {
    acc[skill.name] = (acc[skill.name] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  const topSkill = Object.entries(skillFrequency).sort((a, b) => b[1] - a[1])[0]?.[0] || '—'

  const dashboardStats = [
    {
      label: 'ATS Score',
      value: latest?.score?.toString() ?? '—',
      change: completed.length > 0 ? `${completed.length} total` : 'No data',
      icon: 'target' as const,
    },
    {
      label: 'Analyses',
      value: completed.length.toString(),
      change: 'All time',
      icon: 'eye' as const,
    },
    {
      label: 'Avg Score',
      value: avgScore !== null ? `${avgScore}%` : '—',
      change: 'Across resumes',
      icon: 'zap' as const,
    },
    {
      label: 'Top Skill',
      value: topSkill,
      change: 'Most matched',
      icon: 'layers' as const,
    },
  ]

  return (
    <PageTransition>
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-light tracking-tight md:text-3xl">
          Welcome back, {displayName}
        </h1>
        <p className="mt-1 text-white/50">Here&apos;s how your resumes are performing</p>
      </motion.div>

      <motion.div
        className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {dashboardStats.map((stat) => {
          const Icon = iconMap[stat.icon]
          return (
            <motion.div key={stat.label} variants={staggerItem}>
              <Card hover className="relative overflow-hidden">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-white/50">{stat.label}</p>
                    <p className="mt-1 text-3xl font-light">{stat.value}</p>
                    <p className="mt-1 text-xs text-white/40">{stat.change}</p>
                  </div>
                  <div className="rounded-xl bg-white/5 p-2.5">
                    <Icon size={18} className="text-white/60" />
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-medium">Recent Analyses</h2>
        <Link to="/dashboard/history" className="text-sm text-white/40 hover:text-white/70">
          View all
        </Link>
      </div>

      {loading ? (
        <div className="flex h-32 items-center justify-center">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        </div>
      ) : completed.length === 0 ? (
        <Card className="py-12 text-center">
          <p className="mb-4 text-white/50">No analyses yet. Upload your first resume!</p>
          <Link to="/dashboard/upload">
            <Button size="sm">Analyze Resume</Button>
          </Link>
        </Card>
      ) : (
        <motion.div
          className="grid gap-4 md:grid-cols-2"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {completed.map((resume) => (
            <motion.div key={resume.id} variants={staggerItem}>
              <Card hover className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <CircularProgress
                    value={resume.score ?? 0}
                    size={56}
                    strokeWidth={3}
                    animated={false}
                  />
                  <div>
                    <p className="font-medium">{resume.name}</p>
                    <p className="text-sm text-white/40">{formatDate(getAnalysisDate(resume))}</p>
                  </div>
                </div>
                <Link to={`/dashboard/results/${resume.id}`}>
                  <Button variant="ghost" size="sm">
                    View
                    <ArrowRight size={14} />
                  </Button>
                </Link>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      )}

      <motion.div
        className="mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h3 className="font-medium">Ready for your next analysis?</h3>
            <p className="text-sm text-white/50">Upload a new resume to get fresh insights</p>
          </div>
          <Link to="/dashboard/upload">
            <Button>
              Analyze Resume
              <ArrowRight size={16} />
            </Button>
          </Link>
        </Card>
      </motion.div>
    </PageTransition>
  )
}

export function TemplatesPage() {
  const templates = [
    { name: 'Modern Minimal', category: 'Tech' },
    { name: 'Executive Pro', category: 'Leadership' },
    { name: 'Creative Edge', category: 'Design' },
    { name: 'Classic ATS', category: 'General' },
  ]

  return (
    <PageTransition>
      <h1 className="mb-2 text-2xl font-light tracking-tight">Templates</h1>
      <p className="mb-8 text-white/50">Premium resume templates — coming soon</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {templates.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card hover className="aspect-[3/4] flex flex-col justify-end">
              <div className="mb-auto flex-1 rounded-xl bg-white/[0.03] p-4">
                <div className="space-y-2">
                  <div className="h-2 w-1/2 rounded bg-white/10" />
                  <div className="h-1.5 w-full rounded bg-white/5" />
                  <div className="h-1.5 w-3/4 rounded bg-white/5" />
                  <div className="mt-4 h-1.5 w-full rounded bg-white/5" />
                  <div className="h-1.5 w-2/3 rounded bg-white/5" />
                </div>
              </div>
              <div className="mt-4">
                <p className="font-medium">{t.name}</p>
                <p className="text-sm text-white/40">{t.category}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageTransition>
  )
}
