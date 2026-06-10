import { ArrowLeft, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import BottomNav from './shared/BottomNav'
import { RecentTransactions } from './wallet/walletShared'
import TransferModal from './wallet/TransferModal'

const statCards = [
  {
    label: 'Total Deposit',
    value: '$0.00000000',
    filter: 'deposits',
  },
  {
    label: 'Total Profit',
    value: '$0.00000000',
    filter: 'profits',
  },
  {
    label: 'Referral Bonus',
    value: '$0.00000000',
    filter: 'referral-bonus',
  },
  {
    label: 'Total Withdrawal',
    value: '$0.00000000',
    filter: 'withdrawals',
  },
] as const

export default function WalletPage() {
  const [transferOpen, setTransferOpen] = useState(false)

  return (
    <div className="wallet-page relative min-h-screen w-full overflow-hidden bg-[#0b0c10] pb-24">
      <BackgroundBubbles variant="wallet" />
      <BackgroundLines />

      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        {/* Header */}
        <header className="mb-6 flex items-center gap-3">
          <Link
            to="/dashboard"
            className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
            aria-label="Go back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </Link>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e07a5f]/20">
            <Wallet className="h-4 w-4 text-[#e07a5f]" strokeWidth={1.75} />
          </div>
          <h1 className="font-anta text-xl font-bold text-white">Wallet</h1>
        </header>

        {/* Balance dashboard */}
        <section className="wallet-dashboard-wrapper mb-10">
          <div className="wallet-dashboard">
            <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {statCards.map((stat) => (
                <Link
                  key={stat.label}
                  to={`/transactions?filter=${stat.filter}`}
                  className="wallet-stat-card wallet-stat-card-link"
                >
                  <p className="font-anta mb-1 text-xs text-[#848e9c]">
                    {stat.label}
                  </p>
                  <p className="font-anta text-sm font-semibold text-white md:text-base">
                    {stat.value}
                  </p>
                </Link>
              ))}
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-anta mb-1 text-sm text-[#848e9c]">
                  Current Balance
                </p>
                <p className="wallet-balance-amount font-anta text-3xl font-bold md:text-4xl">
                  $0.00000000
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/deposit"
                  className="wallet-action-btn font-anta rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Deposit
                </Link>
                <Link
                  to="/withdraw"
                  className="wallet-action-btn font-anta rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Withdraw
                </Link>
                <button
                  type="button"
                  onClick={() => setTransferOpen(true)}
                  className="wallet-action-btn font-anta rounded-xl px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Transfer
                </button>
              </div>
            </div>
          </div>
        </section>

        <RecentTransactions />
      </div>

      <BottomNav active="wallet" />
      <TransferModal
        isOpen={transferOpen}
        onClose={() => setTransferOpen(false)}
      />
    </div>
  )
}
