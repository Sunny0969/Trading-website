import { ArrowLeft, Gift } from 'lucide-react'
import { Link } from 'react-router-dom'
import BottomNav from './shared/BottomNav'

type PlanItem = {
  label: string
  value: string
  color: 'cyan' | 'green' | 'red'
}

type PlanSectionProps = {
  title: string
  subtitle: string
  rows: [PlanItem, PlanItem][]
  footerNote: string
}

const colorMap = {
  cyan: 'text-[#4fd1ed]',
  green: 'text-[#4ade80]',
  red: 'text-[#f87171]',
}

const investmentRows: [PlanItem, PlanItem][] = [
  [
    { label: '$10-$499', value: '8%', color: 'cyan' },
    { label: '$500-$1999', value: '10%', color: 'green' },
  ],
  [
    { label: '$2000-$4999', value: '14%', color: 'red' },
    { label: '$5000-$20,000', value: '8%', color: 'cyan' },
  ],
  [
    { label: '$20,000-$50,000', value: '20%', color: 'green' },
    { label: '$50,000-max', value: '22%', color: 'red' },
  ],
]

const referralLevelRows: [PlanItem, PlanItem][] = [
  [
    { label: 'Level 1', value: '6%', color: 'cyan' },
    { label: 'Level 2', value: '5%', color: 'green' },
  ],
  [
    { label: 'Level 3', value: '4%', color: 'red' },
    { label: 'Level 4', value: '3%', color: 'cyan' },
  ],
  [
    { label: 'Level 5', value: '2%', color: 'green' },
    { label: 'Level 6', value: '1%', color: 'red' },
  ],
]

function PlanCell({ label, value, color }: PlanItem) {
  return (
    <div className={`flex items-center justify-between text-sm font-semibold md:text-base ${colorMap[color]}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

function PlanSection({ title, subtitle, rows, footerNote }: PlanSectionProps) {
  return (
    <div className="mb-5">
      <section className="rounded-2xl border border-[#1f2a3a] bg-[#11141b] p-5">
        <div className="mb-5 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4ade80]/15">
            <Gift className="h-5 w-5 text-[#4ade80]" strokeWidth={1.75} />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">{title}</h2>
            <p className="mt-0.5 text-sm text-[#6b7280]">{subtitle}</p>
          </div>
        </div>

        <div className="divide-y divide-[#1f2a3a] rounded-xl border border-[#1f2a3a] bg-[#0d1117] px-4">
          {rows.map((row, index) => (
            <div key={index} className="grid grid-cols-2 gap-6 py-4">
              <PlanCell {...row[0]} />
              <PlanCell {...row[1]} />
            </div>
          ))}
        </div>
      </section>
      <p className="mt-3 text-center text-sm text-[#6b7280]">{footerNote}</p>
    </div>
  )
}

export default function InvestmentsPage() {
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
          <Gift className="h-6 w-6 text-[#4ade80]" strokeWidth={1.75} />
          <h1 className="text-xl font-bold text-white">Investment & Referrals Plans</h1>
        </header>

        <PlanSection
          title="Profit on Investments"
          subtitle="Generate profits from your active investment portfolio."
          rows={investmentRows}
          footerNote="Earn returns based on your investment performance."
        />

        <PlanSection
          title="Referral Profit Bonus"
          subtitle="Earn from your referrals investments earnings"
          rows={referralLevelRows}
          footerNote="Commissions are earned automatically on every qualifying transaction"
        />

        <PlanSection
          title="Referral Invest Bonus"
          subtitle="Earn when your referrals make investments"
          rows={referralLevelRows}
          footerNote="Commissions are earned automatically on every qualifying transaction"
        />

        <p className="mt-2 pb-4 text-center text-sm text-[#6b7280]">
          Share your link and watch your earnings grow with every successful referral
        </p>
      </div>

      <BottomNav active="home" />
    </div>
  )
}
