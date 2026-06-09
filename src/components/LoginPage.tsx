import { ChevronRight, Lock, Mail, ShieldCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import LogoIcon from './shared/LogoIcon'

export default function LoginPage() {
  const navigate = useNavigate()

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0B0E14]">
      <BackgroundBubbles variant="login" />
      <BackgroundLines />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1920px] items-center justify-between px-8 py-6 md:px-16">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <LogoIcon />
          <span className="text-xl font-semibold tracking-tight text-white">
            Claude
          </span>
        </Link>
        <Link
          to="/register"
          className="login-gradient rounded-lg px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Register
        </Link>
      </header>

      {/* Login card */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col items-center justify-center px-6 py-10">
        <div className="login-card w-full max-w-[420px] rounded-2xl border border-white/[0.06] bg-[#12151c]/80 p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-sm md:p-10">
          <h1 className="mb-8 text-center text-2xl font-bold text-white">
            Welcome Back
          </h1>

          <form
            className="flex flex-col gap-5"
            onSubmit={(e) => {
              e.preventDefault()
              navigate('/dashboard')
            }}
          >
            {/* Email */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-[#8b949e]"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/[0.06] bg-[#0d1117] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-[#484f58] outline-none transition-colors focus:border-[#e07a5f]/40 focus:ring-1 focus:ring-[#e07a5f]/20"
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-[#8b949e]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6e7681]" />
                <input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-white/[0.06] bg-[#0d1117] py-3.5 pl-11 pr-4 text-sm text-white placeholder:text-[#484f58] outline-none transition-colors focus:border-[#e07a5f]/40 focus:ring-1 focus:ring-[#e07a5f]/20"
                />
              </div>
            </div>

            {/* Forgot password */}
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-[#58a6ff] transition-colors hover:text-[#79b8ff]"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="cta-gradient group mt-1 flex w-full items-center justify-center gap-1 rounded-xl px-8 py-3.5 text-base font-semibold text-white shadow-[0_0_40px_rgba(224,122,95,0.25)] transition-all hover:shadow-[0_0_50px_rgba(124,58,237,0.35)]"
            >
              Login
              <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#8b949e]">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="font-medium text-white transition-colors hover:text-[#e07a5f]"
            >
              Create Account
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
