import {
  ArrowLeft,
  HelpCircle,
  Info,
  MessageCircle,
  Phone,
  Send,
  Users,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import BottomNav from './shared/BottomNav'

const faqItems = [
  {
    question: 'How long do deposits take?',
    answer: 'Most deposits are processed within 5-10 minutes after confirmation.',
  },
  {
    question: 'What are the withdrawal limits?',
    answer:
      'Withdrawal limits vary by account level and payment method. Contact support for details.',
  },
  {
    question: 'How do I verify my account?',
    answer:
      'Account verification is handled through our support team. Contact general support for assistance.',
  },
]

type SupportIconTheme = 'green' | 'coral' | 'purple' | 'grey'

const iconThemeClasses: Record<
  SupportIconTheme,
  { box: string; icon: string }
> = {
  green: { box: 'support-icon-box-green', icon: 'text-[#4ade80]' },
  coral: { box: 'support-icon-box-coral', icon: 'text-[#f87171]' },
  purple: { box: 'support-icon-box-purple', icon: 'text-[#a78bfa]' },
  grey: { box: 'support-icon-box-grey', icon: 'text-[#848e9c]' },
}

function SupportCard({
  icon: Icon,
  iconTheme,
  title,
  subtitle,
  children,
}: {
  icon: typeof MessageCircle
  iconTheme: SupportIconTheme
  title: string
  subtitle: string
  children: ReactNode
}) {
  const theme = iconThemeClasses[iconTheme]

  return (
    <section className="support-card">
      <div className="mb-5 flex items-start gap-3">
        <div className={`support-icon-box ${theme.box}`}>
          <Icon className={`h-5 w-5 ${theme.icon}`} strokeWidth={1.75} />
        </div>
        <div>
          <h2 className="text-base font-bold text-white">{title}</h2>
          <p className="mt-0.5 text-sm text-[#848e9c]">{subtitle}</p>
        </div>
      </div>
      {children}
    </section>
  )
}

export default function SupportPage() {
  return (
    <div className="referrals-page relative min-h-screen w-full bg-[#0a0c12] pb-24">
      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        {/* Header */}
        <header className="referrals-header mb-6 flex items-center gap-3">
          <Link
            to="/dashboard"
            className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
            aria-label="Go back to dashboard"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </Link>
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f87171]">
            <HelpCircle className="h-4 w-4 text-white" strokeWidth={2} />
          </div>
          <h1 className="text-xl font-bold text-white">Support Center</h1>
        </header>

        {/* Hero */}
        <section className="support-card mb-4 text-center">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            How Can We Help You?
          </h2>
          <p className="mx-auto mt-3 text-sm leading-relaxed text-[#848e9c] md:text-base">
            Our support team is here to assist you 24/7. Choose the appropriate
            support channel based on your needs.
          </p>
          <div className="support-notice-inner mt-5">
            <p className="text-center text-sm leading-relaxed text-[#6b7280]">
              For faster support, please include your account details and describe
              your issue clearly.
            </p>
          </div>
        </section>

        <div className="flex flex-col gap-4">
        {/* General Support */}
        <SupportCard
          icon={MessageCircle}
          iconTheme="green"
          title="General Support"
          subtitle="Account issues, technical problems"
        >
          <button
            type="button"
            className="support-btn-green flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2} />
            Contact via WhatsApp
          </button>
        </SupportCard>

        {/* Deposit Support */}
        <SupportCard
          icon={Send}
          iconTheme="coral"
          title="Deposit Support"
          subtitle="Payment methods, transaction issues"
        >
          <button
            type="button"
            className="support-btn-coral flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white"
          >
            <Send className="h-4 w-4" strokeWidth={2} />
            Deposit Support WhatsApp
          </button>
        </SupportCard>

        {/* Withdrawal Support */}
        <SupportCard
          icon={Phone}
          iconTheme="purple"
          title="Withdrawal Support"
          subtitle="Payout issues, withdrawal help"
        >
          <button
            type="button"
            className="support-btn-cyan flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" strokeWidth={2} />
            Withdrawal Support WhatsApp
          </button>
        </SupportCard>

        {/* Community & Updates */}
        <SupportCard
          icon={Users}
          iconTheme="grey"
          title="Community & Updates"
          subtitle="Join for announcements and connect"
        >
          <div className="flex flex-col gap-3">
            <button
              type="button"
              className="support-outline-red flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold"
            >
              <Send className="h-4 w-4" />
              Telegram Support
            </button>
            <button
              type="button"
              className="support-outline-red flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold"
            >
              <Send className="h-4 w-4" />
              Telegram Channel
            </button>
            <button
              type="button"
              className="support-outline-green flex w-full items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Channel
            </button>
          </div>
        </SupportCard>
        </div>

        {/* FAQ */}
        <section className="support-card mt-4">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f87171]">
              <Info className="h-4 w-4 text-white" strokeWidth={2} />
            </div>
            <h2 className="text-base font-bold text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {faqItems.map((item) => (
              <div key={item.question} className="support-faq-item">
                <h3 className="text-sm font-semibold text-white">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b7280]">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav active="support" />
    </div>
  )
}
