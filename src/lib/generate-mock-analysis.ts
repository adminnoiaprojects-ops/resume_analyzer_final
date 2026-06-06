import {
  atsScores,
  categoryScores,
  skillMatches,
  strengths,
  weaknesses,
  aiSuggestions,
  matchedKeywords,
  missingKeywords,
  recruiterFeedback,
  resumePreview,
} from '../mock-data'
import type { AnalysisResults } from '../types/analysis'

function hashString(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash)
}

function varyScore(base: number, seed: number, range = 8): number {
  const offset = seed % range
  return Math.min(100, Math.max(55, base - 4 + offset))
}

export function generateMockAnalysisResults(seed: string): AnalysisResults {
  const hash = hashString(seed)
  const score = varyScore(atsScores.score, hash)

  return {
    atsScores: {
      score,
      keywordMatch: varyScore(atsScores.keywordMatch, hash + 1),
      formatting: varyScore(atsScores.formatting, hash + 2),
      readability: varyScore(atsScores.readability, hash + 3),
      experience: varyScore(atsScores.experience, hash + 4),
      skills: varyScore(atsScores.skills, hash + 5),
    },
    categoryScores: categoryScores.map((cat, i) => ({
      name: cat.name,
      score: varyScore(cat.score, hash + i * 3),
    })),
    skillMatches: skillMatches.map((skill, i) => ({
      name: skill.name,
      match: varyScore(skill.match, hash + i * 2),
    })),
    strengths,
    weaknesses,
    aiSuggestions,
    matchedKeywords,
    missingKeywords,
    recruiterFeedback,
    resumePreview,
  }
}
