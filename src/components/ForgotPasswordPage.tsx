import { Key, Lock, Mail, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import LogoIcon from './shared/LogoIcon'

const inputClass =
  'w-full rounded-xl border border-white/[0.06] bg-[#0d1117] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-[#484f58] outline-none transition-colors focus:border-[#e07a5f]/40 focus:ring-1 focus:ring-[#e07a5f]/20'

function ForgotStepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-3">
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
          currentStep >= 1
            ? 'step-icon-active text-white shadow-[0_0_16px_rgba(224,122,95,0.35)]'
            : 'border border-white/[0.1] bg-[#1a1d24] text-[#484f58]'
        }`}
      >
        1
      </div>
      <div
        className={`h-px w-16 ${
          currentStep >= 2
            ? 'bg-gradient-to-r from-[#e07a5f]/50 to-[#7c3aed]/50'
            : 'bg-white/[0.1]'
        }`}
      />
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
          currentStep >= 2
            ? 'step-icon-active text-white shadow-[0_0_16px_rgba(124,58,237,0.35)]'
            : 'border border-white/[0.1] bg-[#1a1d24] text-[#58a6ff]'
        }`}
      >
        2
      </div>
    </div>
  )
}

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) setStep(2)
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0B0E14]">
      <BackgroundBubbles variant="login" />
      <BackgroundLines />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1920px] items-center justify-between px-8 py-6 md:px-16">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <LogoIcon />
          <span className="text-xl font-semibold tracking-tight text-white">
            Claude52
          </span>
        </Link>
        <Link
          to="/login"
          className="login-gradient rounded-lg px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Login
        </Link>
      </header>

      {/* Forgot password card */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col items-center justify-center px-6 py-10">
        <div className="w-full max-w-[420px] rounded-2xl border border-white/[0.06] bg-[#12151c]/80 p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-sm md:p-10">
          {/* Key icon */}
          <div className="mb-5 flex justify-center">
            <div className="forgot-key-icon flex h-12 w-12 items-center justify-center rounded-xl">
              <Key className="h-5 w-5 text-[#d946ef]" />
            </div>
          </div>

          <div className="mb-6 text-center">
            <h1 className="text-2xl font-bold text-white">Forgot Password</h1>
            <p className="mt-2 text-sm text-[#8b949e]">
              Enter your email to receive a reset code
            </p>
          </div>

          <ForgotStepIndicator currentStep={step} />

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-[#8b949e]">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
            </div>

            {step === 2 && (
              <>
                <div className="flex flex-col gap-2">
                  <label htmlFor="resetCode" className="text-sm font-medium text-[#8b949e]">
                    Reset Code
                  </label>
                  <input
                    id="resetCode"
                    type="text"
                    placeholder="0 : 0 : 0 : 0"
                    className="w-full rounded-xl border border-white/[0.06] bg-[#0d1117] px-4 py-3.5 text-center text-sm tracking-[0.35em] text-white placeholder:text-[#484f58] placeholder:tracking-[0.35em] outline-none transition-colors focus:border-[#e07a5f]/40 focus:ring-1 focus:ring-[#e07a5f]/20"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="newPassword" className="text-sm font-medium text-[#8b949e]">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="newPassword"
                      type="password"
                      placeholder="Enter new password"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="confirmNewPassword" className="text-sm font-medium text-[#8b949e]">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="confirmNewPassword"
                      type="password"
                      placeholder="Confirm new password"
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              className="cta-gradient mt-1 w-full rounded-xl px-8 py-3.5 text-base font-semibold text-white shadow-[0_0_40px_rgba(224,122,95,0.25)] transition-all hover:shadow-[0_0_50px_rgba(124,58,237,0.35)]"
            >
              {step === 1 ? 'Send Reset Code' : 'Reset Password'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#8b949e]">
            Remember your password?{' '}
            <Link
              to="/login"
              className="font-medium text-white transition-colors hover:text-[#e07a5f]"
            >
              Login
            </Link>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-col items-center px-6 pb-10">
        <div className="flex items-center gap-2 text-sm text-[#8b949e]">
          <ShieldCheck className="h-4 w-4 text-[#3fb950]" />
          <span>Secure encrypted connection</span>
        </div>
      </footer>
    </div>
  )
}
