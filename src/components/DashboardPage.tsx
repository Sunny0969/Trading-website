import {
  ChevronsUp,
  Copy,
  CreditCard,
  Receipt,
  Share2,
  TrendingUp,
  User,
  Users,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import BottomNav from './shared/BottomNav'
import GradientIconButton from './shared/GradientIconButton'

function GradientZapIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="quickAccessZap" x1="4" y1="2" x2="20" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4ec3e0" />
          <stop offset="1" stopColor="#67e8f9" />
        </linearGradient>
      </defs>
      <path
        d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
        stroke="url(#quickAccessZap)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CyanSparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3L13.2 9.2L19 10.5L13.2 11.8L12 18L10.8 11.8L5 10.5L10.8 9.2L12 3Z"
        fill="#00c2ff"
      />
      <path
        d="M17.5 5.5L17.9 7.1L19.5 7.5L17.9 7.9L17.5 9.5L17.1 7.9L15.5 7.5L17.1 7.1L17.5 5.5Z"
        fill="#00c2ff"
      />
      <circle cx="8" cy="15" r="1" fill="#00c2ff" />
    </svg>
  )
}

function SparkleCluster({ side = 'left' }: { side?: 'left' | 'right' }) {
  const isLeft = side === 'left'

  if (!isLeft) {
    return (
      <div className="flex w-[45px] shrink-0 items-center justify-center overflow-visible">
        <CyanSparkle className="h-14 w-14" />
      </div>
    )
  }

  return (
    <div className="relative h-12 w-[90px] shrink-0 overflow-visible">
      <CyanSparkle className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2" />
      <CyanSparkle className="absolute bottom-0 left-0 h-8 w-8" />
      <CyanSparkle className="absolute bottom-1 left-10 h-6 w-6" />
    </div>
  )
}

const quickAccessItems = [
  { label: 'Investments', icon: TrendingUp, path: '/plans' },
  { label: 'Referrals', icon: Users, path: '/referrals' },
  { label: 'Transactions', icon: Receipt, path: '/transactions' },
  { label: 'Levels', icon: ChevronsUp, path: '/investments' },
]

const actionCards = [
  {
    title: 'Deposit',
    subtitle: 'Add Funds',
    icon: CreditCard,
    className: 'dashboard-card-deposit',
  },
  {
    title: 'Invest',
    subtitle: 'AI Plans',
    icon: CreditCard,
    className: 'dashboard-card-invest',
  },
  {
    title: 'Withdraw',
    subtitle: 'Cash Out',
    icon: Wallet,
    className: 'dashboard-card-withdraw',
  },
]

export default function DashboardPage() {
  const referralLink = 'https://www.claude52.ai/register?ref=c1ctysq26y900'

  return (
    <div className="relative min-h-screen w-full bg-[#0B0E14] pb-24">

      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        {/* Header */}
        <header className="mb-8 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e07a5f]/20">
            <User className="h-4 w-4 text-[#e07a5f]" />
          </div>
          <span className="text-lg font-semibold text-white">Claude52</span>
        </header>

        {/* Live Earnings */}
        <section className="mb-6 text-center">
          <h1 className="live-earnings-title mb-4 text-2xl font-bold md:text-3xl">
            Live Earnings
          </h1>
          <p className="text-sm text-[#d1d1d1]">Current Balance</p>
          <p className="live-earnings-balance mt-1 text-4xl font-bold tracking-tight md:text-5xl">
            $0.00000000
          </p>
          <div className="cycle-timer mx-auto mt-5 inline-flex items-center rounded-[5px] border border-[#2a3142] bg-[#1a1f2b] px-6 py-2.5 text-sm">
            <span className="text-[#9ca3af]">Next cycle:</span>
            <span className="ml-2 flex items-center gap-1.5 font-bold text-white">
              <span>00</span>
              <span className="cycle-colon-first">:</span>
              <span>00</span>
              <span className="cycle-colon-second">:</span>
              <span>00</span>
            </span>
          </div>
        </section>

        {/* Start Earning CTA */}
        <button
          type="button"
          className="start-earning-btn mb-6 flex w-full items-center justify-center gap-3 overflow-visible text-base font-bold text-black md:gap-4 md:text-lg"
        >
          <SparkleCluster side="left" />
          Start Earning Now
          <SparkleCluster side="right" />
        </button>

        {/* Referral Link */}
        <div className="mb-6 flex w-full items-center gap-4 rounded-xl border border-white/[0.06] bg-[#12151c]/80 px-5 py-4">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <Users
              className="h-6 w-6 shrink-0 text-[#f87171]"
              strokeWidth={1.75}
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">Your Referral Link</p>
              <p className="mt-0.5 truncate text-sm text-[#6e7681]">{referralLink}</p>
            </div>
          </div>
          <div className="flex shrink-0 gap-3">
            <GradientIconButton
              icon={Copy}
              label="Copy referral link"
              onClick={() => navigator.clipboard.writeText(referralLink)}
            />
            <GradientIconButton icon={Share2} label="Share referral link" />
          </div>
        </div>

        {/* Deposit & Earnings stats */}
        <div className="mb-6 grid w-full grid-cols-2 gap-4">
          <div className="flex items-center justify-between rounded-xl border border-[#2dd4bf]/25 bg-[#12151c]/80 px-5 py-4">
            <div className="flex items-center gap-3">
              <Wallet className="h-5 w-5 text-[#e07a5f]" />
              <span className="text-sm text-[#8b949e]">Deposit</span>
            </div>
            <span className="text-base font-semibold text-white">00.50</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#2dd4bf]/25 bg-[#12151c]/80 px-5 py-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-[#3fb950]" />
              <span className="text-sm text-[#8b949e]">Earnings</span>
            </div>
            <span className="text-base font-semibold text-white">00.00</span>
          </div>
        </div>

        {/* Action cards */}
        <div className="mb-6 grid w-full grid-cols-3 gap-2.5 md:gap-3">
          {actionCards.map((card) => (
            <button
              key={card.title}
              type="button"
              className={`${card.className} dashboard-action-card flex flex-col items-center justify-center px-2 py-3 text-center transition-opacity hover:opacity-95 md:px-3 md:py-3.5`}
            >
              <div className="dashboard-action-icon mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg md:mb-2 md:h-9 md:w-9">
                <card.icon className="h-4 w-4 text-white" strokeWidth={1.75} />
              </div>
              <span className="dashboard-action-title text-xs font-bold text-white md:text-sm">
                {card.title}
              </span>
              <span className="dashboard-action-subtitle mt-0.5 text-[10px] font-normal text-white/90 md:text-xs">
                {card.subtitle}
              </span>
            </button>
          ))}
        </div>

        {/* Quick Access */}
        <section className="quick-access-section w-full rounded-2xl border border-[#1a2533] bg-[#0c111b] p-5 md:p-6">
          <div className="mb-4 flex items-center gap-3">
            <GradientZapIcon />
            <h2 className="text-base font-bold tracking-tight text-white">
              Quick Access
            </h2>
          </div>
          <ul className="flex flex-col gap-3">
            {quickAccessItems.map((item) => (
              <li key={item.label}>
                <Link
                  to={item.path}
                  className="quick-access-item flex w-full items-center gap-4 rounded-xl border border-[#1f2a3a] bg-[#0d1117] px-4 py-3 transition-colors hover:bg-[#141b22]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#141b22]">
                    <item.icon
                      className="h-5 w-5 text-[#f88b7f]"
                      strokeWidth={1.75}
                    />
                  </div>
                  <span className="text-sm font-semibold text-white">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <BottomNav active="home" />
    </div>
  )
}
