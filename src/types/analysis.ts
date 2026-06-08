import type { Timestamp } from 'firebase/firestore'

export type AnalysisStatus = 'processing' | 'completed' | 'failed'

export interface AtsScores {
  score: number
  keywordMatch: number
  formatting: number
  readability: number
  experience: number
  skills: number
}

export interface CategoryScore {
  name: string
  score: number
}

export interface SkillMatch {
  name: string
  match: number
}

export interface AiSuggestion {
  id: string
  title: string
  content: string
  priority: 'high' | 'medium'
}

export interface RecruiterFeedback {
  firstImpression: string
  strengths: string
  concerns: string
  verdict: string
}

export interface ResumeExperience {
  company: string
  role: string
  period: string
  bullets: string[]
}

export interface ResumePreview {
  name: string
  title: string
  summary: string
  experience: ResumeExperience[]
  skills: string[]
}

export interface AnalysisResults {
  atsScores: AtsScores
  categoryScores: CategoryScore[]
  skillMatches: SkillMatch[]
  strengths: string[]
  weaknesses: string[]
  aiSuggestions: AiSuggestion[]
  matchedKeywords: string[]
  missingKeywords: string[]
  recruiterFeedback: RecruiterFeedback
  resumePreview: ResumePreview
  jobMatchPercentage?: number
  predictedAtsScore?: number
  hiringProbability?: string
  careerReadinessScore?: number
  industryMatchScore?: number
  interviewReadiness?: string
  bestMatchingRoles?: string[]
  matchingIndustries?: string[]
  suggestedCareerPaths?: string[]
  resumeHeatmap?: {
    strongSections: string[]
    weakSections: string[]
  }
  aiRewrite?: {
    summary: string
    bulletPoints: {
      original: string
      improved: string
    }[]
  }
}

export interface Analysis {
  id: string
  userId: string
  name: string
  fileUrl?: string
  pastedText?: string
  jobTitle?: string
  companyName?: string
  jobDescription?: string
  status: AnalysisStatus
  score?: number
  createdAt: Timestamp
  updatedAt: Timestamp
  results?: AnalysisResults
}

export interface AnalysisSummary {
  id: string
  name: string
  score: number
  status: AnalysisStatus
  createdAt: Timestamp
}
