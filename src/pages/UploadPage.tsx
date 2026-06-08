import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, ClipboardPaste, CheckCircle2, Briefcase, Building, FileSignature } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/ui/Animations'
import { useAuth } from '../contexts/AuthContext'
import { createAnalysis, updateAnalysisFileUrl } from '../lib/analyses'
import { getUploadErrorMessage } from '../lib/firebase-errors'
import { uploadResumeFile } from '../lib/storage'
import { extractTextFromPDF } from '../lib/pdf'

export function UploadPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [step, setStep] = useState<1 | 2>(1)
  
  // Step 1 states
  const [dragOver, setDragOver] = useState(false)
  const [uploaded, setUploaded] = useState(false)
  const [fileName, setFileName] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [pasteContent, setPasteContent] = useState('')
  const [showPaste, setShowPaste] = useState(false)
  const [extractedText, setExtractedText] = useState('')
  const [extracting, setExtracting] = useState(false)

  // Step 2 states
  const [jobTitle, setJobTitle] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [jobDescription, setJobDescription] = useState('')
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileProcess = async (selectedFile: File) => {
    setFile(selectedFile)
    setFileName(selectedFile.name)
    setError('')
    setExtracting(true)
    
    try {
      if (selectedFile.type === 'application/pdf') {
        const text = await extractTextFromPDF(selectedFile)
        setExtractedText(text)
      } else {
        // Fallback for docx or txt if we want to add parsers later,
        // for now just proceed, maybe we let backend or gemini handle it,
        // but since we parse client side, we'll try to extract if it's txt
        if (selectedFile.name.endsWith('.txt')) {
          const text = await selectedFile.text()
          setExtractedText(text)
        }
      }
      setUploaded(true)
    } catch (err: any) {
      setError(err.message || 'Failed to extract text from file.')
      setFile(null)
      setUploaded(false)
    } finally {
      setExtracting(false)
    }
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) handleFileProcess(dropped)
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) handleFileProcess(selected)
  }

  const handlePasteSubmit = () => {
    if (pasteContent.trim()) {
      setFile(null)
      setFileName('Pasted Resume.txt')
      setExtractedText(pasteContent.trim())
      setUploaded(true)
      setShowPaste(false)
      setError('')
    }
  }

  const handleStartAnalysis = async () => {
    if (!user) return
    if (!jobDescription.trim()) {
      setError('Job Description is required.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const analysisId = await createAnalysis({
        userId: user.uid,
        name: fileName,
        pastedText: extractedText || pasteContent.trim() || undefined,
        jobTitle: jobTitle.trim(),
        companyName: companyName.trim(),
        jobDescription: jobDescription.trim(),
      })

      // Start analysis immediately
      navigate(`/dashboard/analyzing/${analysisId}`)

      if (file) {
        uploadResumeFile(user.uid, analysisId, file)
          .then((fileUrl) => updateAnalysisFileUrl(user.uid, analysisId, fileUrl))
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
        <p className="mb-8 text-white/50">
          {step === 1 ? 'Upload or paste your resume to get started' : 'Provide job details for a tailored analysis'}
        </p>

        {error && (
          <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {!showPaste ? (
                <motion.div>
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
                      {extracting ? (
                        <motion.div
                          key="extracting"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex flex-col items-center"
                        >
                          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                          <p className="text-sm font-medium">Extracting text from document...</p>
                        </motion.div>
                      ) : uploaded ? (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="flex flex-col items-center"
                        >
                          <CheckCircle2 size={48} className="mb-4 text-white/80" />
                          <p className="mb-1 font-medium">{fileName}</p>
                          <p className="text-sm text-white/40">Ready to proceed</p>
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
                              accept=".pdf,.txt"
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
                    Supported formats: PDF, TXT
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
                        Save
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {uploaded && (
                <motion.div
                  className="mt-8 flex justify-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Button size="lg" onClick={() => setStep(2)}>
                    Continue to Job Details
                  </Button>
                </motion.div>
              )}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="glass rounded-3xl p-8"
            >
              <div className="space-y-6">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
                    <Briefcase size={16} /> Job Title
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Senior Frontend Developer"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder:text-white/30 focus:border-white/25 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
                    <Building size={16} /> Company Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Tech Corp"
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder:text-white/30 focus:border-white/25 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-medium text-white/80">
                    <FileSignature size={16} /> Job Description <span className="text-red-400">*</span>
                  </label>
                  <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the target job description here. This helps our AI accurately score and analyze your resume."
                    rows={8}
                    className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder:text-white/30 focus:border-white/25 focus:outline-none"
                  />
                </div>

                <div className="mt-8 flex gap-4">
                  <Button variant="ghost" onClick={() => setStep(1)} disabled={loading}>
                    Back
                  </Button>
                  <Button 
                    className="flex-1" 
                    onClick={handleStartAnalysis} 
                    disabled={loading || !jobDescription.trim()}
                  >
                    {loading ? 'Preparing...' : 'Start AI Analysis'}
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  )
}
