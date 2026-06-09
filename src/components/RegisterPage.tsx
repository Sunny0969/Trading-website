import {
  ArrowRight,
  Globe,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import LogoIcon from './shared/LogoIcon'
import StepIndicator from './shared/StepIndicator'

const inputClass =
  'w-full rounded-xl border border-white/[0.06] bg-[#0d1117] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-[#484f58] outline-none transition-colors focus:border-[#e07a5f]/40 focus:ring-1 focus:ring-[#e07a5f]/20'

export default function RegisterPage() {
  const [step, setStep] = useState(1)

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) setStep(step + 1)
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

      {/* Register form */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col items-center justify-center px-6 py-10">
        <StepIndicator currentStep={step} />

        <div className="w-full max-w-[420px] rounded-2xl border border-white/[0.06] bg-[#12151c]/80 p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-sm md:p-10">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-white">Personal Info</h1>
            <p className="mt-1 text-sm text-[#8b949e]">Step {step} of 3</p>
          </div>

          <form className="flex flex-col gap-5" onSubmit={handleContinue}>
            {step === 1 && (
              <>
                <div className="flex flex-col gap-2">
                  <label htmlFor="fullName" className="text-sm font-medium text-[#8b949e]">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>
                </div>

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

                <div className="flex flex-col gap-2">
                  <label htmlFor="referralId" className="text-sm font-medium text-[#8b949e]">
                    Referral ID
                  </label>
                  <div className="relative">
                    <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="referralId"
                      type="text"
                      placeholder="Enter referral id"
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="flex flex-col gap-2">
                  <label htmlFor="password" className="text-sm font-medium text-[#8b949e]">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="password"
                      type="password"
                      placeholder="Create a password"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="confirmPassword" className="text-sm font-medium text-[#8b949e]">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="flex flex-col gap-2">
                  <label htmlFor="mobile" className="text-sm font-medium text-[#8b949e]">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="mobile"
                      type="tel"
                      placeholder="+44"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="country" className="text-sm font-medium text-[#8b949e]">
                    Country
                  </label>
                  <div className="relative">
                    <Globe className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                    <input
                      id="country"
                      type="text"
                      placeholder="United Kingdom"
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              className="cta-gradient group mt-1 flex w-full items-center justify-center gap-1 rounded-xl px-8 py-3.5 text-base font-semibold text-white shadow-[0_0_40px_rgba(224,122,95,0.25)] transition-all hover:shadow-[0_0_50px_rgba(124,58,237,0.35)]"
            >
              {step === 3 ? 'Create Account' : 'Continue'}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#8b949e]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-white transition-colors hover:text-[#e07a5f]"
            >
              Login
            </Link>
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#8b949e]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#3fb950]" />
            <span>Your data is secured with 256-bit encryption</span>
          </div>
        </div>
      </main>
    </div>
  )
}
