import { GoogleGenerativeAI } from '@google/generative-ai'
import type { AnalysisResults } from '../types/analysis'
import { generateMockAnalysisResults } from './generate-mock-analysis'

const apiKey = import.meta.env.VITE_GEMINI_API_KEY

// Initialize the Gemini client if API key is present
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null
const ai = genAI ? genAI.getGenerativeModel({ model: "gemini-2.5-flash" }) : null

const PROMPT_TEMPLATE = `
You are an expert AI recruiter and ATS (Applicant Tracking System) software. 
Your task is to analyze the provided resume against the provided Job Description.

Analyze the resume objectively and extract data in the exact JSON format requested below.

Job Description:
"""
{{JOB_DESCRIPTION}}
"""

Resume Text:
"""
{{RESUME_TEXT}}
"""

Output exactly a JSON object matching this TypeScript interface:
{
  "atsScores": {
    "score": number, // Overall out of 100
    "keywordMatch": number, // out of 100
    "formatting": number, // out of 100
    "readability": number, // out of 100
    "experience": number, // out of 100
    "skills": number // out of 100
  },
  "categoryScores": [
    { "name": string, "score": number } // Example: "Frontend", "Backend"
  ],
  "skillMatches": [
    { "name": string, "match": number } // e.g. "React", 95
  ],
  "strengths": string[],
  "weaknesses": string[],
  "aiSuggestions": [
    {
      "id": string, // random unique string
      "title": string,
      "content": string,
      "priority": "high" | "medium"
    }
  ],
  "matchedKeywords": string[],
  "missingKeywords": string[],
  "recruiterFeedback": {
    "firstImpression": string,
    "strengths": string,
    "concerns": string,
    "verdict": string
  },
  "resumePreview": {
    "name": string,
    "title": string,
    "summary": string,
    "experience": [
      {
        "company": string,
        "role": string,
        "period": string,
        "bullets": string[]
      }
    ],
    "skills": string[]
  },
  "jobMatchPercentage": number, // Overall match percentage for this specific job
  "predictedAtsScore": number, // Estimated score if all suggestions are implemented
  "hiringProbability": string, // e.g. "High", "Medium", "Low"
  "careerReadinessScore": number, // out of 100
  "industryMatchScore": number, // out of 100
  "interviewReadiness": string, // e.g. "Excellent", "Needs Prep"
  "bestMatchingRoles": string[],
  "matchingIndustries": string[],
  "suggestedCareerPaths": string[],
  "resumeHeatmap": {
    "strongSections": string[], // e.g. "Experience", "Skills"
    "weakSections": string[] // e.g. "Summary", "Education"
  },
  "aiRewrite": {
    "summary": string, // A highly optimized, newly written professional summary
    "bulletPoints": [
      {
        "original": string, // Original weak bullet point from the resume
        "improved": string // Improved, metrics-driven bullet point
      }
    ]
  }
}

Respond ONLY with valid JSON. Do not include markdown formatting like \`\`\`json.
`

export async function analyzeResumeWithAI(
  resumeText: string,
  jobDescription?: string
): Promise<AnalysisResults> {
  if (!ai || !jobDescription) {
    console.warn('Gemini API key or Job Description missing. Falling back to mock data.')
    return generateMockAnalysisResults(resumeText || 'fallback')
  }

  const prompt = PROMPT_TEMPLATE
    .replace('{{JOB_DESCRIPTION}}', jobDescription)
    .replace('{{RESUME_TEXT}}', resumeText)

  try {
    const response = await ai.generateContent(prompt)
    const text = response.response.text()
    if (!text) throw new Error('No response from Gemini')

    const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    const data = JSON.parse(cleanText) as AnalysisResults
    
    // Ensure missingKeywords maps to Missing Skills logic if needed by the frontend
    return data
  } catch (error) {
    console.error('Failed to parse Gemini response:', error)
    // Fallback to mock on error so the UI doesn't completely break
    return generateMockAnalysisResults(resumeText)
  }
}
