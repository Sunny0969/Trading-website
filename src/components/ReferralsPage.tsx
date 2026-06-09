import {
  ArrowLeft,
  ChevronDown,
  Filter,
  TrendingUp,
  User,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import BottomNav from './shared/BottomNav'

const statsGrid = [
  { value: '0', label: 'Total', color: 'text-[#4fd1ed]' },
  { value: '0', label: 'Direct', color: 'text-[#4ade80]' },
  { value: '0', label: 'Indirect', color: 'text-[#f87171]' },
  { value: '$0', label: 'Total Com.', color: 'text-[#4fd1ed]' },
  { value: '$0', label: 'Direct Com.', color: 'text-[#4ade80]' },
  { value: '$0', label: 'Indirect Com.', color: 'text-[#f87171]' },
  { value: '$0', label: 'Total Invest.', color: 'text-[#4fd1ed]' },
  { value: '$0', label: 'Direct Invest.', color: 'text-[#4ade80]' },
  { value: '$0', label: 'Indirect Invest.', color: 'text-[#f87171]' },
]

const inputClass =
  'w-full rounded-lg border border-[#1f2a3a] bg-[#0d1117] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#4fd1ed]/40'

export default function ReferralsPage() {
  return (
    <div className="referrals-page relative min-h-screen w-full bg-[#0a0c12] pb-24">
      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        {/* Header */}
        <header className="referrals-header mb-6 flex items-center gap-3 border-b border-dashed border-[#4fd1ed]/30 pb-4">
          <Link
            to="/dashboard"
            className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
            aria-label="Go back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </Link>
          <Users className="h-6 w-6 text-[#f87171]" strokeWidth={1.75} />
          <h1 className="text-xl font-bold text-white">Referrals</h1>
        </header>

        {/* Referral Statistics */}
        <section className="referrals-card mb-5 rounded-2xl border border-[#1f2a3a] bg-[#11141b] p-5">
          <div className="mb-5 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4ade80]/15">
              <User className="h-5 w-5 text-[#4ade80]" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Referral Statistics</h2>
              <p className="mt-0.5 text-sm text-[#6b7280]">Your network performance</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {statsGrid.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center rounded-xl border border-[#1f2a3a] bg-[#0d1117] px-2 py-4 text-center"
              >
                <span className={`text-xl font-bold md:text-2xl ${stat.color}`}>
                  {stat.value}
                </span>
                <span className="mt-1 text-xs text-white md:text-sm">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Filters */}
        <section className="referrals-card mb-5 rounded-2xl border border-[#1f2a3a] bg-[#11141b] p-5">
          <div className="mb-5 flex items-center gap-3">
            <Filter className="h-5 w-5 text-[#4fd1ed]" strokeWidth={1.75} />
            <h2 className="text-base font-bold text-white">Filters</h2>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label htmlFor="level" className="text-sm text-[#6b7280]">
                Level
              </label>
              <div className="relative">
                <select id="level" className={`${inputClass} appearance-none pr-10`}>
                  <option>All Levels</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="investment" className="text-sm text-[#6b7280]">
                Investment
              </label>
              <div className="relative">
                <select id="investment" className={`${inputClass} appearance-none pr-10`}>
                  <option>All</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <label htmlFor="emailSearch" className="text-sm text-[#6b7280]">
              Search by Email
            </label>
            <input
              id="emailSearch"
              type="email"
              placeholder="Enter email..."
              className={inputClass}
            />
          </div>
        </section>

        {/* Referral List */}
        <section className="referrals-card rounded-2xl border border-[#1f2a3a] bg-[#11141b] p-5">
          <div className="mb-5 flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4fd1ed]/15">
              <TrendingUp className="h-5 w-5 text-[#4fd1ed]" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Referral List</h2>
              <p className="mt-0.5 text-sm text-[#6b7280]">Your network members</p>
            </div>
          </div>

          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-[#1f2a3a] bg-[#0d1117] py-12">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#1f2a3a] bg-[#11141b]">
              <Users className="h-8 w-8 text-[#6b7280]" strokeWidth={1.5} />
            </div>
            <p className="text-sm text-[#6b7280]">No referrals found</p>
          </div>
        </section>
      </div>

      <BottomNav active="home" />
    </div>
  )
}
