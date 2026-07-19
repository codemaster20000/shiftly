'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const router = useRouter()
  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }
      router.push('/onboarding')
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError(error.message)
        setLoading(false)
        return
      }
      router.push('/dashboard')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1F2B24] px-4 py-12">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@500&display=swap');

        @keyframes shiftly-rise {
          0% { opacity: 0; transform: translateY(16px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shiftly-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.35; }
        }

        .shiftly-font-display { font-family: 'Space Grotesk', sans-serif; }
        .shiftly-font-mono { font-family: 'IBM Plex Mono', monospace; }
        .shiftly-rise { animation: shiftly-rise 0.5s ease-out both; }
        .shiftly-pulse { animation: shiftly-pulse 1.8s ease-in-out infinite; }

        .shiftly-input {
          background: #1F2B24;
          border: 1px solid rgba(241, 239, 231, 0.14);
          color: #F1EFE7;
        }
        .shiftly-input::placeholder {
          color: rgba(241, 239, 231, 0.35);
        }
        .shiftly-input:focus {
          outline: none;
          border-color: #F2B134;
          box-shadow: 0 0 0 3px rgba(242, 177, 52, 0.15);
        }

        @media (prefers-reduced-motion: reduce) {
          .shiftly-rise, .shiftly-pulse { animation: none !important; }
        }
      `}</style>

      <div className="shiftly-rise w-full max-w-sm">
        {/* Brand mark */}
        <div className="mb-8 flex items-center justify-center gap-2">
          <span className="shiftly-pulse h-2 w-2 rounded-full bg-[#F2B134]" />
          <p className="shiftly-font-display text-lg font-semibold tracking-tight text-[#F1EFE7]">
            Shiftly
          </p>
        </div>

        <div className="rounded-lg border border-[#F1EFE7]/10 bg-[#26332C] p-8 shadow-xl">
          <p className="shiftly-font-mono text-xs uppercase tracking-[0.2em] text-[#8FA396]">
            {mode === 'login' ? 'Welcome back' : 'Get started'}
          </p>
          <h1 className="shiftly-font-display mt-2 text-2xl font-semibold text-[#F1EFE7]">
            {mode === 'login' ? 'Log in to Shiftly' : 'Create your account'}
          </h1>
          <p className="mt-2 text-sm text-[#F1EFE7]/60">
            {mode === 'login'
              ? 'Enter your details to see your schedule.'
              : 'Set up your account to build or join a team.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="email" className="shiftly-font-mono text-xs text-[#8FA396]">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="shiftly-input w-full rounded-md px-3 py-2.5 text-sm transition"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="shiftly-font-mono text-xs text-[#8FA396]">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                placeholder="••••••••"
                required
                className="shiftly-input w-full rounded-md px-3 py-2.5 text-sm transition"
              />
            </div>

            {error && (
              <p className="rounded-md bg-[#E8604C]/10 px-3 py-2 text-sm text-[#E8604C]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-md bg-[#F2B134] py-2.5 text-sm font-medium text-[#1F2B24] transition hover:brightness-105 disabled:opacity-60"
            >
              {loading ? 'Please wait...' : mode === 'login' ? 'Log in' : 'Sign up'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#F1EFE7]/60">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
              className="text-[#F2B134] underline decoration-[#F2B134]/40 underline-offset-4 transition hover:text-[#F2B134]/80"
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}