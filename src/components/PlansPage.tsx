import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Cloud,
  DollarSign,
  Gem,
  Settings,
  TrendingUp,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import InvestModal from './InvestModal'

export default function PlansPage() {
  const [isInvestOpen, setIsInvestOpen] = useState(false)

  return (
    <div className="referrals-page relative min-h-screen w-full bg-[#0a0c12] pb-10">
      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        <header className="referrals-header mb-6 flex items-center gap-3">
          <Link
            to="/dashboard"
            className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
            aria-label="Go back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </Link>
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#2563eb]">
            <Cloud className="h-4 w-4 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-xl font-bold text-white">Cloud Plans</h1>
        </header>

        <section className="plans-card">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white">Cloud52</h2>
              <p className="mt-1 text-sm text-[#848e9c]">
                A plan to start a future
              </p>
            </div>
            <span className="plans-active-badge shrink-0 rounded-full px-3 py-1 text-xs font-semibold text-white">
              Active
            </span>
          </div>

          <div className="mb-3 grid grid-cols-2 gap-3">
            <div className="plans-stat-box">
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp
                  className="h-4 w-4 text-[#f87171]"
                  strokeWidth={1.75}
                />
                <span className="text-sm text-[#a78bfa]">Profit</span>
              </div>
              <p className="text-xl font-bold text-[#4ade80]">0.20%</p>
            </div>
            <div className="plans-stat-box">
              <div className="mb-2 flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#a78bfa]" strokeWidth={1.75} />
                <span className="text-sm text-[#a78bfa]">Duration</span>
              </div>
              <p className="text-xl font-bold text-white">2160 hours</p>
            </div>
          </div>

          <div className="plans-range-box mb-5 flex items-center justify-between gap-4">
            <div>
              <div className="mb-1 flex items-center gap-2">
                <DollarSign
                  className="h-4 w-4 text-[#f87171]"
                  strokeWidth={1.75}
                />
                <span className="text-sm text-[#848e9c]">Investment Range</span>
              </div>
              <p className="text-base font-semibold text-white">
                $1 - $10000000
              </p>
            </div>
            <span className="plans-hourly-badge flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium text-white">
              <Gem className="h-3.5 w-3.5 text-[#a78bfa]" strokeWidth={1.75} />
              Hourly
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsInvestOpen(true)}
            className="plans-invest-btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-[#1a1a1a]"
          >
            <Settings className="h-4 w-4" strokeWidth={2} />
            Invest Now
            <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </section>
      </div>

      <InvestModal isOpen={isInvestOpen} onClose={() => setIsInvestOpen(false)} />
    </div>
  )
}
