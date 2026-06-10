import { ArrowLeft, Receipt } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import BottomNav from './shared/BottomNav'
import {
  filterMeta,
  filterTabs,
  getEntriesForFilter,
  parseTxFilter,
  type TransactionEntry,
  type TxFilter,
} from './transactions/transactionsData'
import { CoinIcon, getCoin } from './wallet/walletShared'

const statusClassMap = {
  Pending: 'tx-status-pending',
  Approved: 'tx-status-approved',
  Rejected: 'tx-status-rejected',
  Deposited: 'tx-status-deposited',
} as const

function CryptoTimelineRow({
  entry,
}: {
  entry: Extract<TransactionEntry, { entryType: 'crypto' }>
}) {
  const coin = getCoin(entry.coin)

  return (
    <div className="tx-timeline-row">
      <div className="tx-row-inner tx-crypto-row font-anta">
        <div className="tx-timeline-bubble tx-timeline-bubble-coin">
          <CoinIcon coin={coin} size="sm" />
        </div>

        <div className="tx-crypto-primary">
          <p className="text-sm font-semibold text-white">
            {entry.amount}
            <span className="font-normal text-[#6b7280]"> {entry.type}</span>
          </p>
          <p className="mt-1 text-xs text-[#6b7280]">Date {entry.date}</p>
        </div>

        {entry.kind === 'standard' ? (
          <>
            <p className="tx-crypto-meta text-xs text-[#6b7280]">
              Network <span className="text-white">{entry.network}</span>
            </p>
            <p className="tx-crypto-meta tx-crypto-address text-xs text-[#6b7280]">
              Address <span className="text-white">{entry.address}</span>
            </p>
          </>
        ) : (
          <>
            <p className="tx-crypto-meta text-xs text-[#6b7280]">
              Sender ID <span className="text-white">{entry.senderId}</span>
            </p>
            <p className="tx-crypto-meta text-xs text-[#6b7280]">
              Receiver ID <span className="text-white">{entry.receiverId}</span>
            </p>
          </>
        )}

        <p className="tx-crypto-meta tx-crypto-txid text-xs text-[#6b7280]">
          TxID <span className="text-white">{entry.txId}</span>
        </p>

        <span
          className={`tx-crypto-status text-sm font-semibold ${statusClassMap[entry.status]}`}
        >
          {entry.status}
        </span>
      </div>
    </div>
  )
}

function MetaField({
  label,
  value,
}: {
  label: string
  value?: string
}) {
  if (!value) return <span className="tx-meta-field" aria-hidden="true" />

  return (
    <p className="tx-meta-field text-xs text-[#6b7280]">
      {label}: <span className="text-white">{value}</span>
    </p>
  )
}

function ProfitTimelineRow({
  entry,
}: {
  entry: Extract<TransactionEntry, { entryType: 'profit' }>
}) {
  return (
    <div className="tx-timeline-row tx-timeline-row-plain">
      <div className="tx-row-inner tx-meta-grid font-anta">
        <div className="tx-meta-primary">
          <p className="text-sm font-semibold text-white">{entry.amount}</p>
          <p className="mt-1 text-xs text-[#6b7280]">Date {entry.date}</p>
        </div>

        {entry.variant === 'referral' ? (
          <>
            <MetaField label="Referral ID" value={entry.referralId} />
            <MetaField label="Referral Level" value={entry.referralLevel} />
            <MetaField
              label="Referral Investment"
              value={entry.referralInvestment}
            />
            <MetaField label="Referral Profit" value={entry.referralProfit} />
          </>
        ) : (
          <>
            <MetaField label="Your investment" value={entry.yourInvestment} />
            <MetaField
              label="Profit percentage"
              value={entry.profitPercentage}
            />
            <MetaField
              label="bonus percentage"
              value={entry.bonusPercentage}
            />
            <span className="tx-meta-field" aria-hidden="true" />
          </>
        )}
      </div>
    </div>
  )
}

function ReferralBonusTimelineRow({
  entry,
}: {
  entry: Extract<TransactionEntry, { entryType: 'referral-bonus' }>
}) {
  return (
    <div className="tx-timeline-row tx-timeline-row-plain">
      <div className="tx-row-inner tx-meta-grid font-anta">
        <div className="tx-meta-primary">
          <p className="text-sm font-semibold text-white">{entry.amount}</p>
          <p className="mt-1 text-xs text-[#6b7280]">Date {entry.date}</p>
        </div>
        <MetaField label="Referral ID" value={entry.referralId} />
        <MetaField label="Referral Level" value={entry.referralLevel} />
        <MetaField
          label="Referral Investment"
          value={entry.referralInvestment}
        />
        <MetaField label="bonus percentage" value={entry.bonusPercentage} />
      </div>
    </div>
  )
}

function ReferralTeamTimelineRow({
  entry,
}: {
  entry: Extract<TransactionEntry, { entryType: 'referral-team' }>
}) {
  return (
    <div className="tx-timeline-row tx-timeline-row-plain">
      <div className="tx-row-inner tx-meta-grid font-anta">
        <div className="tx-meta-primary">
          <p className="text-sm font-semibold text-white">{entry.amount}</p>
          <p className="mt-1 text-xs text-[#6b7280]">Date {entry.date}</p>
        </div>
        <MetaField label="Member ID" value={entry.memberId} />
        <MetaField label="Team Level" value={entry.teamLevel} />
        <MetaField label="Team Investment" value={entry.teamInvestment} />
        <MetaField label="Team Bonus" value={entry.teamBonus} />
      </div>
    </div>
  )
}

function TransactionRow({ entry }: { entry: TransactionEntry }) {
  switch (entry.entryType) {
    case 'crypto':
      return <CryptoTimelineRow entry={entry} />
    case 'profit':
      return <ProfitTimelineRow entry={entry} />
    case 'referral-bonus':
      return <ReferralBonusTimelineRow entry={entry} />
    case 'referral-team':
      return <ReferralTeamTimelineRow entry={entry} />
  }
}

export default function TransactionsPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const activeFilter = parseTxFilter(searchParams.get('filter'))
  const [page, setPage] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [activeFilter])

  const entries = getEntriesForFilter(activeFilter)
  const meta = filterMeta[activeFilter]

  function setFilter(filter: TxFilter) {
    setPage(1)
    if (filter === 'all') {
      navigate('/transactions')
    } else {
      navigate(`/transactions?filter=${filter}`)
    }
  }

  return (
    <div className="wallet-page relative min-h-screen w-full overflow-hidden bg-[#0b0c10] pb-24">
      <BackgroundBubbles variant="wallet" />
      <BackgroundLines />

      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        {/* Header */}
        <header className="mb-5 flex items-center gap-3">
          <Link
            to="/dashboard"
            className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
            aria-label="Go back"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </Link>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e07a5f]/20">
            <Receipt className="h-4 w-4 text-[#e07a5f]" strokeWidth={1.75} />
          </div>
          <h1 className="font-anta text-xl font-bold text-white">
            {meta.pageTitle}
          </h1>
        </header>

        {/* Filter tabs */}
        <div className="tx-filter-bar mb-6 overflow-x-auto">
          <div className="tx-filter-inner flex min-w-max gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`tx-filter-btn font-anta whitespace-nowrap px-4 py-2 text-sm ${
                  activeFilter === tab.id ? 'tx-filter-btn-active' : ''
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transaction list */}
        <section className="tx-list-section">
          <h2 className="font-anta tx-section-title mb-5 text-sm font-bold text-white">
            {meta.sectionTitle}
          </h2>

          <div className="tx-timeline-list">
            {entries.map((entry) => (
              <TransactionRow key={entry.id} entry={entry} />
            ))}
          </div>

          {/* Pagination */}
          <div className="tx-pagination mt-10 flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`tx-page-btn font-anta ${page === num ? 'tx-page-btn-active' : ''}`}
              >
                {num}
              </button>
            ))}
          </div>
        </section>
      </div>

      <BottomNav active="wallet" />
    </div>
  )
}
