import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Target,
  Brain,
  Search,
  Lightbulb,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { MotionCard } from '../components/ui/Card'
import { CircularProgress, ProgressBar } from '../components/charts/CircularProgress'
import { GlowBackground, fadeInUp, staggerContainer, staggerItem } from '../components/ui/Animations'
import { testimonials } from '../mock-data'

const features = [
  {
    icon: Target,
    title: 'ATS Scoring',
    description: 'Get instant compatibility scores against applicant tracking systems used by top companies.',
  },
  {
    icon: Brain,
    title: 'AI Insights',
    description: 'Receive intelligent recommendations powered by advanced language models.',
  },
  {
    icon: Search,
    title: 'Keyword Analysis',
    description: 'Discover matched and missing keywords to optimize for your target roles.',
  },
  {
    icon: Lightbulb,
    title: 'Resume Suggestions',
    description: 'Actionable improvements to make your resume stand out to recruiters.',
  },
]

export function LandingPage() {
  const [testimonialIndex, setTestimonialIndex] = useState(0)

  return (
    <div className="relative min-h-screen bg-black text-white">
      <GlowBackground />

      {/* Nav */}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="text-lg font-medium tracking-tight">ResumeFlow</span>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm text-white/50 transition-colors hover:text-white">
            Log in
          </Link>
          <Link to="/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-32">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 text-sm font-light tracking-widest text-white/40 uppercase">
            Resume Intelligence Platform
          </p>
          <h1 className="text-gradient mb-6 text-5xl font-light tracking-tight md:text-7xl lg:text-8xl">
            Your Resume.
            <br />
            Reimagined.
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg font-light text-white/50">
            AI-powered resume analysis that helps you beat ATS systems, impress recruiters, and land your dream job.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/dashboard/upload">
              <Button size="lg">
                Analyze Resume
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="lg">
                Try Demo
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Mock Dashboard Preview */}
        <motion.div
          className="relative mx-auto mt-20 max-w-4xl"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="glass-strong rounded-3xl p-8 shadow-[0_20px_80px_rgba(255,255,255,0.05)]"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="mb-6 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-white/20" />
              <div className="h-3 w-3 rounded-full bg-white/15" />
              <div className="h-3 w-3 rounded-full bg-white/10" />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="flex flex-col items-center justify-center rounded-2xl bg-white/[0.03] p-6">
                <CircularProgress value={82} size={120} strokeWidth={4} sublabel="" />
                <p className="mt-2 text-sm text-white/50">ATS Score</p>
              </div>
              <div className="space-y-4 rounded-2xl bg-white/[0.03] p-6 md:col-span-2">
                <ProgressBar label="JavaScript" value={92} delay={0.5} />
                <ProgressBar label="React" value={88} delay={0.6} />
                <ProgressBar label="Communication" value={75} delay={0.7} />
                <ProgressBar label="Leadership" value={68} delay={0.8} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-32">
        <motion.div className="mb-16 text-center" {...fadeInUp}>
          <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
            Everything you need to optimize
          </h2>
          <p className="text-white/50">Powerful tools designed for modern job seekers</p>
        </motion.div>

        <motion.div
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={staggerItem}>
              <MotionCard className="h-full">
                <feature.icon size={24} className="mb-4 text-white/60" />
                <h3 className="mb-2 font-medium">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-white/50">{feature.description}</p>
              </MotionCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Mock Analysis Preview */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
              See your resume through a recruiter&apos;s eyes
            </h2>
            <p className="mb-8 text-white/50 leading-relaxed">
              Our analysis engine evaluates formatting, keywords, experience relevance, and readability — giving you a comprehensive view of how your resume performs.
            </p>
            <Link to="/dashboard/upload">
              <Button>
                Start Analysis
                <ArrowRight size={16} />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            className="glass rounded-3xl p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-4">
              {['Strong technical skills section', 'Good formatting & structure', 'Add measurable achievements'].map(
                (text, i) => (
                  <motion.div
                    key={text}
                    className="flex items-start gap-3 rounded-xl bg-white/[0.03] p-4"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 }}
                  >
                    <div
                      className={`mt-0.5 h-2 w-2 rounded-full ${i < 2 ? 'bg-white/60' : 'bg-white/30'}`}
                    />
                    <span className="text-sm text-white/70">{text}</span>
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-32">
        <h2 className="mb-12 text-center text-3xl font-light tracking-tight">
          Loved by job seekers
        </h2>
        <div className="relative mx-auto max-w-2xl">
          <motion.div
            key={testimonialIndex}
            className="glass rounded-3xl p-10 text-center"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <p className="mb-6 text-lg font-light leading-relaxed text-white/70">
              &ldquo;{testimonials[testimonialIndex].quote}&rdquo;
            </p>
            <p className="font-medium">{testimonials[testimonialIndex].author}</p>
            <p className="text-sm text-white/40">{testimonials[testimonialIndex].role}</p>
          </motion.div>
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() => setTestimonialIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
              className="rounded-full p-2 text-white/40 transition-colors hover:bg-white/5 hover:text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === testimonialIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setTestimonialIndex((i) => (i + 1) % testimonials.length)}
              className="rounded-full p-2 text-white/40 transition-colors hover:bg-white/5 hover:text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 mx-auto max-w-6xl px-6 py-32 text-center">
        <motion.div
          className="glass-strong rounded-3xl px-8 py-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
            Ready to transform your resume?
          </h2>
          <p className="mx-auto mb-8 max-w-md text-white/50">
            Join thousands of professionals who have improved their job search with ResumeFlow.
          </p>
          <Link to="/signup">
            <Button size="lg">
              Get Started Free
              <ArrowRight size={18} />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
          <span className="text-sm font-medium">ResumeFlow</span>
          <div className="flex gap-8 text-sm text-white/40">
            <a href="#" className="transition-colors hover:text-white/70">Privacy</a>
            <a href="#" className="transition-colors hover:text-white/70">Terms</a>
            <a href="#" className="transition-colors hover:text-white/70">Contact</a>
          </div>
          <p className="text-xs text-white/30">&copy; 2026 ResumeFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
