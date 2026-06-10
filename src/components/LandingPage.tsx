import {
  ArrowRight,
  Server,
  Shield,
  TrendingUp,
  UserPlus,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import LogoIcon from './shared/LogoIcon'

const features = [
  {
    icon: Server,
    iconBg: 'bg-[#e07a5f]',
    iconColor: 'text-white',
    title: 'Enterprise GPU Infrastructure',
    description: 'NVIDIA H200 & A200 datacenters',
  },
  {
    icon: TrendingUp,
    iconBg: 'bg-[#3fb950]',
    iconColor: 'text-white',
    title: 'Automated Daily Returns',
    description: 'Profits credited every 24 hours',
  },
  {
    icon: UserPlus,
    iconBg: 'bg-[#8b5cf6]',
    iconColor: 'text-white',
    title: '6-Level Referral Program',
    description: 'Earn up to 22% from your network',
  },
]

export default function LandingPage() {
  return (
    <div className="relative flex min-h-[1200px] w-full flex-col overflow-hidden bg-[#0B0E14]">
      <BackgroundBubbles variant="landing" />
      <BackgroundLines />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1920px] items-center justify-between px-8 py-6 md:px-16">
        <div className="flex items-center gap-3">
          <LogoIcon />
          <span className="text-xl font-semibold tracking-tight text-white">
            Claude52
          </span>
        </div>
        <Link
          to="/login"
          className="login-gradient rounded-lg px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Login
        </Link>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-1 flex-col items-center justify-center px-6 pb-16 pt-8">
        <div className="flex w-full max-w-[640px] flex-col items-center text-center">
          {/* Status badge */}
          <div className="mb-8 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#3fb950]" />
            <span className="text-sm font-medium text-[#e07a5f]/90">
              AI-Powered Returns
            </span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-[56px] lg:leading-[1.1]">
            Invest in the Future of
            <br />
            <span className="gradient-text">AI Computing</span>
          </h1>

          {/* Subheadline */}
          <p className="mb-10 max-w-[520px] text-base leading-relaxed text-[#8b949e] md:text-[17px]">
            Join a growing network of investors participating in AI-driven GPU
            datacenter infrastructure, designed to support next-generation
            computing and potential performance-based returns.
          </p>

          {/* Features */}
          <div className="mb-10 flex w-full max-w-[420px] flex-col gap-5">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-start gap-4 text-left">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md ${feature.iconBg}`}
                >
                  <feature.icon className={`h-5 w-5 ${feature.iconColor}`} />
                </div>
                <div>
                  <p className="text-[15px] font-semibold text-white">
                    {feature.title}
                  </p>
                  <p className="text-sm text-[#8b949e]">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <Link
            to="/login"
            className="cta-gradient group mb-6 flex w-full max-w-[420px] items-center justify-center gap-2 rounded-xl px-8 py-4 text-base font-semibold text-white shadow-[0_0_40px_rgba(224,122,95,0.25)] transition-all hover:shadow-[0_0_50px_rgba(124,58,237,0.35)]"
          >
            Get Started Now
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Secondary link */}
          <p className="text-sm text-[#8b949e]">
            Already have an account?{' '}
            <Link
              to="/login"
              className="font-medium text-white underline underline-offset-2 hover:text-[#e07a5f]"
            >
              Login
            </Link>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1920px] flex-col items-center gap-3 px-6 pb-10">
        <div className="flex items-center gap-2 text-sm text-[#8b949e]">
          <Shield className="h-4 w-4 text-[#3fb950]" />
          <span>256-bit SSL Encrypted • Secure Payments</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-[#8b949e]">
          <Link to="/privacy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-white">
            Terms And Conditions
          </Link>
        </div>
      </footer>
    </div>
  )
}
