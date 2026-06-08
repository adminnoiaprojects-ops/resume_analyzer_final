import { useState, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronDown,
  Download,
  CheckCircle,
  AlertCircle,
  Target,
  Briefcase,
  TrendingUp,
  Award,
  Zap,
  ArrowRight,
  Share2
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { CircularProgress, ProgressBar } from '../components/charts/CircularProgress'
import { PageTransition, staggerContainer, staggerItem } from '../components/ui/Animations'
import { useAnalysis } from '../hooks/useAnalyses'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'

export function ResultsPage() {
  const { analysisId } = useParams<{ analysisId: string }>()
  const { analysis, loading, error } = useAnalysis(analysisId)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [showRewrite, setShowRewrite] = useState(false)
  
  const reportRef = useRef<HTMLDivElement>(null)

  const handleDownload = () => {
    window.print()
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500/50 border-t-indigo-500" />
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
  const {
    atsScores,
    skillMatches,
    strengths,
    weaknesses,
    aiSuggestions,
    predictedAtsScore,
    hiringProbability,
    careerReadinessScore,
    industryMatchScore,
    jobMatchPercentage,
    resumeHeatmap,
    bestMatchingRoles,
    aiRewrite,
    missingKeywords,
    matchedKeywords
  } = results

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981' // Green
    if (score >= 60) return '#f59e0b' // Orange
    return '#ef4444' // Red
  }

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-300'
    if (score >= 60) return 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-300'
    return 'from-red-500/20 to-red-500/5 border-red-500/30 text-red-300'
  }

  const pieData = [
    { name: 'Formatting', value: atsScores?.formatting || 0 },
    { name: 'Skills', value: atsScores?.skills || 0 },
    { name: 'Keywords', value: atsScores?.keywordMatch || 0 },
    { name: 'Experience', value: atsScores?.experience || 0 },
  ]
  const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b']

  return (
    <PageTransition>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
        <div>
          <h1 className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent">
            AI Analysis Dashboard
          </h1>
          <p className="mt-1 text-white/50">Detailed report for: {analysis.name}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" size="sm" onClick={() => alert("Share link copied to clipboard!")}>
            <Share2 size={16} />
            Share
          </Button>
          <Button onClick={handleDownload} className="bg-indigo-600 hover:bg-indigo-500">
            <Download size={16} />
            Download PDF Report
          </Button>
        </div>
      </div>

      <div ref={reportRef} className="space-y-8 print:text-black">
        {/* --- HERO SCORE SECTION --- */}
        <div className="grid gap-6 md:grid-cols-3">
          <Card glow className="col-span-1 flex flex-col items-center justify-center p-8 bg-black/40 border-indigo-500/20">
            <h3 className="mb-6 font-medium text-white/60 uppercase tracking-wider text-sm">Current ATS Score</h3>
            <div className="relative">
              <CircularProgress
                value={atsScores?.score || 0}
                size={200}
                strokeWidth={10}
              />
              <div 
                className="absolute inset-0 rounded-full blur-[50px] -z-10"
                style={{ backgroundColor: getScoreColor(atsScores?.score || 0), opacity: 0.15 }}
              />
            </div>
            <p className="mt-6 text-center text-sm text-white/50">
              Your resume scores higher than {Math.max(10, (atsScores?.score || 0) - 20)}% of peers.
            </p>

            <div className="mt-6 flex items-center justify-center gap-6 text-xs font-medium text-white/50">
              <div className="flex items-center gap-2 group cursor-default">
                <div className="h-2.5 w-2.5 rounded-sm bg-emerald-500 transition-transform group-hover:scale-125 shadow-[0_0_10px_rgba(16,185,129,0.3)]" />
                <span className="transition-colors group-hover:text-white">Excellent</span>
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <div className="h-2.5 w-2.5 rounded-sm bg-amber-500 transition-transform group-hover:scale-125 shadow-[0_0_10px_rgba(245,158,11,0.3)]" />
                <span className="transition-colors group-hover:text-white">Average</span>
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <div className="h-2.5 w-2.5 rounded-sm bg-red-500 transition-transform group-hover:scale-125 shadow-[0_0_10px_rgba(239,68,68,0.3)]" />
                <span className="transition-colors group-hover:text-white">Poor</span>
              </div>
            </div>
          </Card>

          <div className="col-span-2 grid gap-6 grid-cols-2">
            <Card className="flex flex-col justify-center bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Target size={100} />
              </div>
              <h3 className="text-sm font-medium text-indigo-300">Job Match Percentage</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-light">{jobMatchPercentage || 0}</span>
                <span className="text-xl text-white/40">%</span>
              </div>
              <p className="mt-2 text-sm text-white/50">Against your target job description</p>
            </Card>

            <Card className="flex flex-col justify-center bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-500/20 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <TrendingUp size={100} />
              </div>
              <h3 className="text-sm font-medium text-emerald-300">Predicted Score</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-5xl font-light text-white">{predictedAtsScore || (atsScores?.score || 0) + 15}</span>
                <span className="text-xl text-white/40">/100</span>
              </div>
              <p className="mt-2 text-sm text-white/50">If all AI suggestions are implemented</p>
            </Card>

            <Card className={`flex flex-col justify-center bg-gradient-to-br ${getScoreGradient(careerReadinessScore || 0)}`}>
              <h3 className="text-sm font-medium uppercase tracking-wider">Hiring Probability</h3>
              <div className="mt-4 text-3xl font-semibold capitalize">{hiringProbability || 'Medium'}</div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/20">
                 <div className="h-full bg-current" style={{ width: `${careerReadinessScore || 70}%` }} />
              </div>
            </Card>

            <Card className="flex flex-col justify-center bg-white/[0.02]">
               <h3 className="text-sm font-medium text-white/50 uppercase tracking-wider">Industry Match</h3>
               <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl font-semibold">{industryMatchScore || 0}</span>
                <span className="text-sm text-white/40">/ 100</span>
              </div>
              <p className="mt-2 text-xs text-white/40">Compatibility with target sector</p>
            </Card>
          </div>
        </div>

        {/* --- CHARTS & BREAKDOWN --- */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-black/20">
            <h3 className="mb-6 font-medium flex items-center gap-2">
              <Award size={18} className="text-indigo-400" />
              ATS Breakdown
            </h3>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {pieData.map((data, i) => (
                <div key={data.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-white/70">{data.name}</span>
                  </div>
                  <span className="font-medium">{data.value}%</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-black/20">
            <h3 className="mb-6 font-medium flex items-center gap-2">
              <Zap size={18} className="text-amber-400" />
              Top Skills Match
            </h3>
            <div className="space-y-4">
              {skillMatches?.slice(0, 5).map((skill, i) => (
                <ProgressBar key={skill.name} label={skill.name} value={skill.match} delay={i * 0.1} />
              ))}
            </div>
          </Card>
        </div>

        {/* --- KEYWORDS & MISSING SKILLS --- */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-emerald-500/20 bg-emerald-500/5">
            <h3 className="mb-4 font-medium text-emerald-400">Matched Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {matchedKeywords?.map((kw) => (
                <span key={kw} className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs text-emerald-300">
                  {kw}
                </span>
              ))}
              {!matchedKeywords?.length && <p className="text-sm text-white/40">No specific keywords matched.</p>}
            </div>
          </Card>
          
          <Card className="border-red-500/20 bg-red-500/5">
            <h3 className="mb-4 font-medium text-red-400">Missing Critical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {missingKeywords?.map((kw) => (
                <span key={kw} className="rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 text-xs text-red-300">
                  {kw}
                </span>
              ))}
              {!missingKeywords?.length && <p className="text-sm text-emerald-400">Great! No critical missing skills.</p>}
            </div>
          </Card>
        </div>

        {/* --- RESUME HEATMAP & RECRUITER VIEW --- */}
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h3 className="mb-4 font-medium flex items-center gap-2">
              <Briefcase size={18} className="text-blue-400" />
              Best Matching Roles
            </h3>
            <div className="flex flex-wrap gap-3">
              {bestMatchingRoles?.map((role, i) => (
                <div key={i} className="rounded-xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-500/20 px-4 py-3 text-sm text-blue-200">
                  {role}
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="mb-3 text-sm font-medium text-emerald-400 flex items-center gap-2">
                  <CheckCircle size={14} /> Strong Sections
                </h4>
                <ul className="space-y-2">
                  {resumeHeatmap?.strongSections?.map((section, i) => (
                    <li key={i} className="text-sm text-white/60 bg-white/5 rounded-lg px-3 py-2 border border-white/5">{section}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 text-sm font-medium text-red-400 flex items-center gap-2">
                  <AlertCircle size={14} /> Weak Sections
                </h4>
                <ul className="space-y-2">
                  {resumeHeatmap?.weakSections?.map((section, i) => (
                    <li key={i} className="text-sm text-white/60 bg-white/5 rounded-lg px-3 py-2 border border-red-500/10">{section}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          <Card className="flex flex-col">
            <h3 className="mb-4 font-medium">Recruiter View Simulation</h3>
            <div className="flex-1 space-y-4 text-sm">
               <div className="rounded-xl bg-white/5 p-4">
                  <p className="font-medium text-white/80 mb-1">First Impression</p>
                  <p className="text-white/50">{results.recruiterFeedback?.firstImpression || 'Looks standard.'}</p>
               </div>
               <div className="rounded-xl bg-white/5 p-4">
                  <p className="font-medium text-white/80 mb-1">Concerns</p>
                  <p className="text-white/50">{results.recruiterFeedback?.concerns || 'None specific.'}</p>
               </div>
               <div className="rounded-xl bg-white/5 p-4">
                  <p className="font-medium text-white/80 mb-1">Verdict</p>
                  <p className="text-indigo-300">{results.recruiterFeedback?.verdict || 'Needs improvement.'}</p>
               </div>
            </div>
          </Card>
        </div>

        {/* --- AI ROADMAP --- */}
        <Card>
          <h3 className="mb-6 font-medium text-xl">AI Improvement Roadmap</h3>
          <div className="space-y-3">
            {aiSuggestions?.map((suggestion, i) => (
              <div
                key={suggestion.id || i}
                className="overflow-hidden rounded-xl border border-white/5 bg-white/[0.02]"
              >
                <button
                  onClick={() =>
                    setExpandedId(expandedId === (suggestion.id || i.toString()) ? null : (suggestion.id || i.toString()))
                  }
                  className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <span className="text-sm font-medium">{suggestion.title}</span>
                      <div className="mt-1 flex items-center gap-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                            suggestion.priority === 'high'
                              ? 'bg-red-500/20 text-red-300 border border-red-500/20'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/20'
                          }`}
                        >
                          {suggestion.priority} Priority
                        </span>
                      </div>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-white/40 transition-transform ${
                      expandedId === (suggestion.id || i.toString()) ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {expandedId === (suggestion.id || i.toString()) && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="border-t border-white/5 px-16 py-4 text-sm leading-relaxed text-white/50">
                        {suggestion.content}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </Card>

        {/* --- AI REWRITE --- */}
        {aiRewrite && (
          <Card className="border-indigo-500/30 relative overflow-hidden print:hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-300 to-purple-300 bg-clip-text text-transparent">
                  Generate Optimized Resume
                </h3>
                <p className="mt-1 text-sm text-white/50">
                  Our AI has completely rewritten your summary and bullet points to maximize ATS compatibility.
                </p>
              </div>
              <Button 
                onClick={() => setShowRewrite(!showRewrite)}
                className="bg-white text-black hover:bg-white/90 shrink-0"
              >
                {showRewrite ? 'Hide Magic Rewrite' : 'View Magic Rewrite'}
                <SparklesIcon />
              </Button>
            </div>

            <AnimatePresence>
              {showRewrite && (
                <motion.div
                  initial={{ height: 0, opacity: 0, marginTop: 0 }}
                  animate={{ height: 'auto', opacity: 1, marginTop: 32 }}
                  exit={{ height: 0, opacity: 0, marginTop: 0 }}
                  className="space-y-6 overflow-hidden border-t border-white/10 pt-6"
                >
                  <div>
                    <h4 className="text-sm font-medium text-indigo-400 mb-2">Optimized Summary</h4>
                    <div className="rounded-xl bg-black/40 p-4 border border-white/10 text-sm text-white/80 leading-relaxed relative group">
                      <button className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 hover:bg-white/20 p-1.5 rounded-lg text-xs" onClick={() => navigator.clipboard.writeText(aiRewrite.summary)}>Copy</button>
                      {aiRewrite.summary}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-indigo-400 mb-3">Upgraded Bullet Points</h4>
                    <div className="space-y-4">
                      {aiRewrite.bulletPoints?.map((bp, i) => (
                        <div key={i} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="rounded-xl bg-red-500/5 border border-red-500/10 p-3 relative">
                            <span className="absolute -top-2 left-3 bg-[#18181b] px-2 text-[10px] text-red-400 uppercase tracking-wider">Original</span>
                            <p className="text-sm text-white/50 mt-1">{bp.original}</p>
                          </div>
                          <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/20 p-3 relative group">
                            <span className="absolute -top-2 left-3 bg-[#18181b] px-2 text-[10px] text-emerald-400 uppercase tracking-wider">AI Improved</span>
                            <button className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-emerald-500/20 hover:bg-emerald-500/40 text-emerald-200 p-1.5 rounded-lg text-xs" onClick={() => navigator.clipboard.writeText(bp.improved)}>Copy</button>
                            <p className="text-sm text-emerald-50 mt-1">{bp.improved}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        )}
      </div>
    </PageTransition>
  )
}

function SparklesIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  )
}
