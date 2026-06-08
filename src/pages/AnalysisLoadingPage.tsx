import { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FloatingParticles } from '../components/ui/Animations'
import { loadingSteps } from '../mock-data'
import { completeAnalysis, failAnalysis, getAnalysis } from '../lib/analyses'
import { analyzeResumeWithAI } from '../lib/gemini'
import { useAuth } from '../contexts/AuthContext'

export function AnalysisLoadingPage() {
  const { analysisId } = useParams<{ analysisId: string }>()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const completedRef = useRef(false)

  useEffect(() => {
    if (!analysisId) {
      navigate('/dashboard/upload')
      return
    }

    const stepDuration = 1200
    const totalSteps = loadingSteps.length

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= totalSteps - 1) {
          clearInterval(stepInterval)
          return prev
        }
        return prev + 1
      })
    }, stepDuration)

    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 1, 100))
    }, 60)

    return () => {
      clearInterval(stepInterval)
      clearInterval(progressInterval)
    }
  }, [analysisId, navigate])

  useEffect(() => {
    if (!analysisId || !user || progress < 100 || completedRef.current) return

    completedRef.current = true

    async function finalize() {
      try {
        const analysis = await getAnalysis(user!.uid, analysisId!)
        if (!analysis) {
          setError('Analysis not found. Check that Firestore rules are published.')
          return
        }

        if (analysis.status === 'completed' && analysis.results) {
          navigate(`/dashboard/results/${analysisId}`)
          return
        }

        const results = await analyzeResumeWithAI(
          analysis.pastedText || analysis.name, 
          analysis.jobDescription
        )
        await completeAnalysis(user!.uid, analysisId!, results)
        navigate(`/dashboard/results/${analysisId}`)
      } catch (err) {
        console.error('Analysis finalize failed:', err)
        try {
          await failAnalysis(user!.uid, analysisId!)
        } catch {
          // ignore cleanup failure
        }
        setError('Analysis failed. Check Firestore rules are published, then try again.')
      }
    }

    finalize()
  }, [analysisId, progress, navigate, user])

  const radius = 80
  const circumference = 2 * Math.PI * radius

  if (error) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <p className="mb-4 text-red-300">{error}</p>
        <button
          onClick={() => navigate('/dashboard/upload')}
          className="text-sm text-white/50 hover:text-white"
        >
          Back to upload
        </button>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-[80vh] flex-col items-center justify-center">
      <FloatingParticles />

      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative mb-10">
          <svg width={200} height={200} className="-rotate-90">
            <circle
              cx={100}
              cy={100}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={3}
            />
            <motion.circle
              cx={100}
              cy={100}
              r={radius}
              fill="none"
              stroke="white"
              strokeWidth={3}
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: circumference - (progress / 100) * circumference }}
              transition={{ duration: 0.3 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-light">{progress}%</span>
          </div>
        </div>

        <h2 className="mb-2 text-xl font-light tracking-tight">Analyzing your resume</h2>
        <p className="mb-10 text-sm text-white/40">This usually takes a few seconds</p>

        <div className="w-full max-w-sm space-y-3">
          {loadingSteps.map((step, i) => (
            <motion.div
              key={step}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-500 ${
                i <= currentStep ? 'bg-white/[0.06]' : 'bg-transparent'
              }`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: i <= currentStep ? 1 : 0.3, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div
                className={`h-2 w-2 rounded-full transition-all duration-500 ${
                  i < currentStep
                    ? 'bg-white'
                    : i === currentStep
                      ? 'bg-white animate-pulse'
                      : 'bg-white/20'
                }`}
              />
              <span
                className={`text-sm transition-colors duration-500 ${
                  i <= currentStep ? 'text-white/80' : 'text-white/30'
                }`}
              >
                {step}
                {i === currentStep && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    ...
                  </motion.span>
                )}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
