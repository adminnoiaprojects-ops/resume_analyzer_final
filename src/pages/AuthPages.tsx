import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useState } from 'react'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  GoogleAuthProvider,
  GithubAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from 'firebase/auth'
import type { ConfirmationResult } from 'firebase/auth'
import { auth } from '../lib/firebase'
import { getAuthErrorMessage } from '../lib/auth-errors'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { GlowBackground } from '../components/ui/Animations'

interface AuthLayoutProps {
  title: string
  subtitle: string
  children: React.ReactNode
  footer: React.ReactNode
  error?: string
  success?: string
}

function AuthLayout({ title, subtitle, children, footer, error, success }: AuthLayoutProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-black px-4">
      <GlowBackground />
      <motion.div
        className="glass-strong relative z-10 w-full max-w-md rounded-3xl p-8"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" className="mb-8 inline-block text-lg font-medium tracking-tight">
          ResumeFlow
        </Link>
        <h1 className="mb-2 text-2xl font-light tracking-tight">{title}</h1>
        <p className="mb-8 text-sm text-white/50">{subtitle}</p>
        {error && (
          <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
            {success}
          </div>
        )}
        {children}
        <div className="mt-6 text-center text-sm text-white/40">{footer}</div>
      </motion.div>
    </div>
  )
}

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [isPhoneMode, setIsPhoneMode] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null)

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (!(window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
        })
      }
      const result = await signInWithPhoneNumber(auth, phoneNumber, (window as any).recaptchaVerifier)
      setConfirmationResult(result)
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!confirmationResult) return
    setError('')
    setLoading(true)
    try {
      await confirmationResult.confirm(otp)
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError('')
    setLoading(true)
    try {
      const provider = new GoogleAuthProvider()
      provider.setCustomParameters({ prompt: 'select_account' })
      await signInWithPopup(auth, provider)
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleGithubSignIn = async () => {
    setError('')
    setLoading(true)
    try {
      await signInWithPopup(auth, new GithubAuthProvider())
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue to your dashboard"
      error={error}
      footer={
        <>
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="text-white/70 hover:text-white">
            Sign up
          </Link>
        </>
      }
    >
      <div id="recaptcha-container"></div>
      
      {isPhoneMode ? (
        confirmationResult ? (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <Input
              label="OTP Code"
              id="otp"
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>
            <Button variant="outline" type="button" className="w-full" onClick={() => setConfirmationResult(null)}>
              Back
            </Button>
          </form>
        ) : (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <Input
              label="Phone Number"
              id="phone"
              type="tel"
              placeholder="+1234567890"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </Button>
            <Button variant="outline" type="button" className="w-full" onClick={() => setIsPhoneMode(false)}>
              Back to Email
            </Button>
          </form>
        )
      ) : (
        <>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-white/40 hover:text-white/70">
                Forgot password?
              </Link>
            </div>
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Signing in...' : 'Continue'}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-white/30">or continue with</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="flex flex-col gap-3">
            <Button variant="outline" type="button" className="w-full" disabled={loading} onClick={handleGoogleSignIn}>
              Continue with Google
            </Button>
            <Button variant="outline" type="button" className="w-full" disabled={loading} onClick={handleGithubSignIn}>
              Continue with GitHub
            </Button>
            <Button variant="outline" type="button" className="w-full" disabled={loading} onClick={() => setIsPhoneMode(true)}>
              Continue with Phone Number
            </Button>
          </div>
        </>
      )}
    </AuthLayout>
  )
}

export function SignUpPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [isPhoneMode, setIsPhoneMode] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null)

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (!(window as any).recaptchaVerifier) {
        (window as any).recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible',
        })
      }
      const result = await signInWithPhoneNumber(auth, phoneNumber, (window as any).recaptchaVerifier)
      setConfirmationResult(result)
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!confirmationResult) return
    setError('')
    setLoading(true)
    try {
      await confirmationResult.confirm(otp)
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError('')
    setLoading(true)
    try {
      const provider = new GoogleAuthProvider()
      provider.setCustomParameters({ prompt: 'select_account' })
      await signInWithPopup(auth, provider)
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleGithubSignIn = async () => {
    setError('')
    setLoading(true)
    try {
      await signInWithPopup(auth, new GithubAuthProvider())
      navigate('/dashboard')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start analyzing your resume in seconds"
      error={error}
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="text-white/70 hover:text-white">
            Log in
          </Link>
        </>
      }
    >
      <div id="recaptcha-container"></div>
      
      {isPhoneMode ? (
        confirmationResult ? (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <Input
              label="OTP Code"
              id="otp"
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </Button>
            <Button variant="outline" type="button" className="w-full" onClick={() => setConfirmationResult(null)}>
              Back
            </Button>
          </form>
        ) : (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <Input
              label="Phone Number"
              id="phone"
              type="tel"
              placeholder="+1234567890"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </Button>
            <Button variant="outline" type="button" className="w-full" onClick={() => setIsPhoneMode(false)}>
              Back to Email
            </Button>
          </form>
        )
      ) : (
        <>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input label="Full Name" id="name" type="text" placeholder="Alex Morgan" />
            <Input
              label="Email"
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-white/30">or continue with</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="flex flex-col gap-3">
            <Button variant="outline" type="button" className="w-full" disabled={loading} onClick={handleGoogleSignIn}>
              Continue with Google
            </Button>
            <Button variant="outline" type="button" className="w-full" disabled={loading} onClick={handleGithubSignIn}>
              Continue with GitHub
            </Button>
            <Button variant="outline" type="button" className="w-full" disabled={loading} onClick={() => setIsPhoneMode(true)}>
              Continue with Phone Number
            </Button>
          </div>
        </>
      )}
    </AuthLayout>
  )
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      await sendPasswordResetEmail(auth, email)
      setSuccess('Reset link sent! Check your email.')
    } catch (err) {
      setError(getAuthErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Reset password"
      subtitle="Enter your email and we'll send you a reset link"
      error={error}
      success={success}
      footer={
        <>
          Remember your password?{' '}
          <Link to="/login" className="text-white/70 hover:text-white">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit" className="w-full" size="lg" disabled={loading}>
          {loading ? 'Sending...' : 'Send Reset Link'}
        </Button>
      </form>
    </AuthLayout>
  )
}
