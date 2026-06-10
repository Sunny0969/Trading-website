import {
  ArrowDownToLine,
  ArrowLeft,
  ArrowUpFromLine,
  Award,
  ChevronRight,
  FileText,
  Gift,
  HelpCircle,
  LogOut,
  Newspaper,
  PieChart,
  Shield,
  Ticket,
  TrendingUp,
  User,
  Users,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import BottomNav from './shared/BottomNav'

type MenuItem = {
  label: string
  icon: LucideIcon
  color: 'red' | 'cyan' | 'green'
  path?: string
}

type MenuSection = {
  title: string
  icon: LucideIcon
  items: MenuItem[]
}

const iconColorMap = {
  red: { bg: 'bg-[#f87171]/15', text: 'text-[#f87171]' },
  cyan: { bg: 'bg-[#4fd1ed]/15', text: 'text-[#4fd1ed]' },
  green: { bg: 'bg-[#4ade80]/15', text: 'text-[#4ade80]' },
}

const menuSections: MenuSection[] = [
  {
    title: 'Transactions',
    icon: FileText,
    items: [
      { label: 'Make A Deposit', icon: ArrowDownToLine, color: 'red', path: '/deposit' },
      { label: 'Make A Withdraw', icon: ArrowUpFromLine, color: 'cyan', path: '/withdraw' },
      {
        label: 'Transaction Logs',
        icon: FileText,
        color: 'green',
        path: '/transactions',
      },
    ],
  },
  {
    title: 'Referrals & Rewards',
    icon: Gift,
    items: [
      { label: 'My Referrals', icon: Users, color: 'red', path: '/referrals' },
      { label: 'Referral Plans', icon: Gift, color: 'cyan', path: '/investments' },
      { label: 'My Ranks', icon: Award, color: 'green' },
      { label: 'My Promo Codes', icon: Ticket, color: 'red' },
    ],
  },
  {
    title: 'Account',
    icon: User,
    items: [
      { label: 'My Profile', icon: User, color: 'red' },
      { label: 'Security', icon: Shield, color: 'cyan', path: '/security' },
      { label: 'System News', icon: Newspaper, color: 'green' },
      { label: 'Help & Support', icon: HelpCircle, color: 'red', path: '/support' },
    ],
  },
  {
    title: 'Investments',
    icon: TrendingUp,
    items: [
      { label: 'Investment Plans', icon: PieChart, color: 'red', path: '/investments' },
      { label: 'My Investments', icon: TrendingUp, color: 'cyan', path: '/my-investments' },
    ],
  },
]

function MenuRow({ item }: { item: MenuItem }) {
  const colors = iconColorMap[item.color]
  const content = (
    <>
      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${colors.bg}`}>
        <item.icon className={`h-4 w-4 ${colors.text}`} strokeWidth={1.75} />
      </div>
      <span className="flex-1 text-sm text-white">{item.label}</span>
      <ChevronRight className="h-4 w-4 text-[#484f58]" />
    </>
  )

  if (item.path) {
    return (
      <Link
        to={item.path}
        className="flex w-full items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.02]"
      >
        {content}
      </Link>
    )
  }

  return (
    <button
      type="button"
      className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.02]"
    >
      {content}
    </button>
  )
}

function MenuSectionCard({ section }: { section: MenuSection }) {
  return (
    <section className="rounded-2xl border border-[#1f2a3a] bg-[#11141b]">
      <div className="flex items-center gap-2 border-b border-[#1f2a3a] px-4 py-3">
        <section.icon className="h-4 w-4 text-[#6b7280]" strokeWidth={1.75} />
        <h2 className="text-sm font-medium text-[#6b7280]">{section.title}</h2>
      </div>
      <ul>
        {section.items.map((item, index) => (
          <li key={item.label}>
            <MenuRow item={item} />
            {index < section.items.length - 1 && (
              <div className="mx-4 border-b border-[#1f2a3a]" />
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function MenuPage() {
  return (
    <div className="menu-page relative min-h-screen w-full bg-[#0a0c12] pb-24">
      <div className="menu-page-glow pointer-events-none absolute inset-0" aria-hidden="true" />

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
          <h1 className="text-xl font-bold text-white">Account</h1>
        </header>

        {/* Profile card */}
        <button
          type="button"
          className="mb-5 flex w-full items-center gap-4 rounded-2xl border border-[#1f2a3a] bg-[#11141b] px-4 py-4 text-left transition-colors hover:bg-[#141b22]"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2563eb]">
            <User className="h-6 w-6 text-white" strokeWidth={1.75} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold text-white">User</p>
            <p className="text-sm text-[#6b7280]">email@example.com</p>
            <p className="mt-1 text-xs text-[#484f58]">ID: 6a19324ab818</p>
          </div>
          <ChevronRight className="h-5 w-5 shrink-0 text-[#484f58]" />
        </button>

        {/* Balance cards */}
        <div className="mb-5 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#1f2a3a] bg-[#11141b] px-4 py-4">
            <div className="mb-2 flex items-center gap-2">
              <Wallet className="h-4 w-4 text-[#f87171]" />
              <span className="text-sm text-[#6b7280]">Deposit</span>
            </div>
            <p className="text-2xl font-bold text-white">$0.00</p>
          </div>
          <div className="rounded-2xl border border-[#1f2a3a] bg-[#11141b] px-4 py-4">
            <div className="mb-2 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#4ade80]" />
              <span className="text-sm text-[#6b7280]">Earnings</span>
            </div>
            <p className="text-2xl font-bold text-white">$0.00</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          <Link
            to="/deposit"
            className="menu-deposit-btn flex items-center justify-center rounded-xl py-3.5 text-sm font-semibold text-white"
          >
            Deposit
          </Link>
          <Link
            to="/withdraw"
            className="flex items-center justify-center rounded-xl border border-[#1f2a3a] bg-transparent py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.02]"
          >
            Withdraw
          </Link>
        </div>

        {/* Menu grid */}
        <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {menuSections.map((section) => (
            <MenuSectionCard key={section.title} section={section} />
          ))}
        </div>

        {/* Logout */}
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl border border-[#1f2a3a] bg-[#11141b] px-4 py-4 transition-colors hover:bg-[#141b22]"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f87171]/15">
            <LogOut className="h-4 w-4 text-[#f87171]" strokeWidth={1.75} />
          </div>
          <span className="flex-1 text-left text-sm font-semibold text-[#f87171]">
            Logout
          </span>
          <ChevronRight className="h-4 w-4 text-[#f87171]" />
        </button>
      </div>

      <BottomNav active="menu" />
    </div>
  )
}
