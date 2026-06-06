import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, ClipboardPaste, CheckCircle2 } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/ui/Animations'
import { useAuth } from '../contexts/AuthContext'
import { createAnalysis, updateAnalysisFileUrl } from '../lib/analyses'
import { getUploadErrorMessage } from '../lib/firebase-errors'
import { uploadResumeFile } from '../lib/storage'

export function UploadPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [dragOver, setDragOver] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const [fileName, setFileName] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [pasteContent, setPasteContent] = useState('')
  const [showPaste, setShowPaste] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) {
      setFile(dropped)
      setFileName(dropped.name)
      setUploaded(true)
      setError('')
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) {
      setFile(selected)
      setFileName(selected.name)
      setUploaded(true)
      setError('')
    }
  }

  const handlePasteSubmit = () => {
    if (pasteContent.trim()) {
      setFile(null)
      setFileName('Pasted Resume.txt')
      setUploaded(true)
      setShowPaste(false)
      setError('')
    }
  }

  const handleContinue = async () => {
    if (!user) return
    setLoading(true)
    setError('')

    try {
      const analysisId = await createAnalysis({
        userId: user.uid,
        name: fileName,
        pastedText: file ? undefined : pasteContent.trim() || undefined,
      })

      // Start analysis immediately — storage upload must not block the UI
      navigate(`/dashboard/analyzing/${analysisId}`)

      if (file) {
        uploadResumeFile(user.uid, analysisId, file)
          .then((fileUrl) => updateAnalysisFileUrl(analysisId, fileUrl))
          .catch((storageError) => {
            console.warn('Background resume upload failed; analysis continues.', storageError)
          })
      }
    } catch (err) {
      setError(getUploadErrorMessage(err))
      setLoading(false)
    }
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-2xl font-light tracking-tight">Analyze Resume</h1>
        <p className="mb-8 text-white/50">Upload or paste your resume to get started</p>

        {error && (
          <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {!showPaste ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className={`glass relative rounded-3xl border-2 border-dashed p-12 text-center transition-all duration-500 ${
                  dragOver
                    ? 'border-white/30 bg-white/[0.06]'
                    : uploaded
                      ? 'border-white/20 bg-white/[0.04]'
                      : 'border-white/10'
                }`}
                onDragOver={(e) => {
                  e.preventDefault()
                  setDragOver(true)
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                animate={uploaded ? { boxShadow: '0 0 40px rgba(255,255,255,0.08)' } : {}}
              >
                <AnimatePresence mode="wait">
                  {uploaded ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center"
                    >
                      <CheckCircle2 size={48} className="mb-4 text-white/80" />
                      <p className="mb-1 font-medium">{fileName}</p>
                      <p className="text-sm text-white/40">Ready for analysis</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center"
                    >
                      <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <Upload size={48} className="mb-4 text-white/40" />
                      </motion.div>
                      <p className="mb-2 font-medium">Drag & drop your resume</p>
                      <p className="mb-6 text-sm text-white/40">or click to browse files</p>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept=".pdf,.docx,.txt"
                          className="hidden"
                          onChange={handleFileSelect}
                        />
                        <span className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition-all duration-300 hover:bg-white/90 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                          Upload File
                        </span>
                      </label>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <p className="mt-4 text-center text-xs text-white/30">
                Supported formats: PDF, DOCX, TXT
              </p>

              <div className="mt-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-white/30">or</span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <button
                onClick={() => setShowPaste(true)}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 py-4 text-sm text-white/50 transition-all hover:border-white/20 hover:bg-white/[0.03] hover:text-white/70"
              >
                <ClipboardPaste size={18} />
                Paste resume text
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="paste"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <div className="glass rounded-3xl p-6">
                <div className="mb-4 flex items-center gap-2">
                  <FileText size={18} className="text-white/50" />
                  <span className="text-sm font-medium">Paste your resume</span>
                </div>
                <textarea
                  value={pasteContent}
                  onChange={(e) => setPasteContent(e.target.value)}
                  placeholder="Paste your resume content here..."
                  rows={12}
                  className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder:text-white/30 focus:border-white/25 focus:outline-none"
                />
                <div className="mt-4 flex gap-3">
                  <Button variant="ghost" onClick={() => setShowPaste(false)}>
                    Back
                  </Button>
                  <Button onClick={handlePasteSubmit} disabled={!pasteContent.trim()}>
                    Continue
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {uploaded && (
            <motion.div
              className="mt-8 flex justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Button size="lg" onClick={handleContinue} disabled={loading}>
                {loading ? 'Starting analysis...' : 'Start Analysis'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
