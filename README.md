# ResumeFlow

A premium Apple-inspired Resume Analyzer frontend MVP. Demonstrates the complete user journey with mocked data, smooth animations, and glassmorphism design — ready for future Firebase and AI integration.

## Features

- Landing page with hero animation and feature highlights
- Authentication screens (UI only)
- Dashboard with stats and recent analyses
- Resume upload flow (drag & drop + paste)
- Fake AI analysis loading sequence
- Results page with ATS score, skills match, and AI suggestions
- Detailed ATS breakdown with keyword analysis
- Resume history, settings, and premium upgrade modal
- Fully responsive mobile layout

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- React Router
- Lucide React icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## User Flow

Landing → Sign Up → Dashboard → Upload Resume → Analysis Loading → Results → ATS Breakdown

## Project Structure

```
src/
├── components/
│   ├── ui/          # Button, Card, Input, Toggle, Animations
│   ├── dashboard/   # Dashboard layout & sidebar
│   └── charts/      # Circular progress, radial charts
├── pages/           # All route pages
├── mock-data/       # Static mock analysis data
├── lib/             # Utilities
└── styles/          # Global CSS & Tailwind theme
```

## Firebase Setup

1. Enable **Authentication** (Email/Password + Google)
2. Enable **Firestore Database**
3. Enable **Storage**
4. Deploy security rules (required for uploads to work):

```bash
npx firebase login
npx firebase use YOUR_PROJECT_ID
npx firebase deploy --only firestore:rules,storage
```

Or paste the contents of `firestore.rules` and `storage.rules` into the Firebase Console (Firestore → Rules and Storage → Rules).

5. Create a Firestore composite index when prompted:
   - Collection: `analyses`
   - Fields: `userId` (Ascending), `createdAt` (Descending)

### Data flow

- Upload → Firebase Storage (`resumes/{userId}/{analysisId}/`)
- Analysis record → Firestore (`analyses` collection)
- Results saved after mock analysis completes
- Dashboard & History read from Firestore

