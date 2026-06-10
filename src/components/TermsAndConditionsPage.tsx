import { ArrowRight, Check, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import LogoIcon from './shared/LogoIcon'

const policyHighlights = [
  'Secure and encrypted access for account activity',
  'Prohibited misuse of platform features or referral abuse',
  'Intellectual property protection for system design and content',
  'Term updates may apply with continued platform use',
]

const infoSections = [
  {
    title: 'Introduction',
    body: 'Claude52 provides AI-powered computing and investment platform services designed to connect users with technology infrastructure opportunities.',
  },
  {
    title: 'Platform services',
    body: 'Users may access dashboard features, investment plans, referral programs, and account management tools subject to these terms.',
  },
  {
    title: 'Rewards and plan activity',
    body: 'Plan returns and rewards are subject to platform rules, availability, and market conditions as outlined in plan documentation.',
  },
]

const faqItems = [
  {
    question: 'How are rewards managed?',
    answer:
      'Rewards are credited according to active plan terms and platform cycle schedules.',
  },
  {
    question: 'What happens if my account is restricted?',
    answer:
      'Accounts may be restricted for policy violations. Contact support for review and next steps.',
  },
  {
    question: 'Can terms change over time?',
    answer:
      'Yes. Terms may be updated with notice, and continued use of the platform constitutes acceptance.',
  },
]

export default function TermsAndConditionsPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0B0E14]">
      <BackgroundBubbles variant="landing" />
      <BackgroundLines />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-6 md:px-10">
        <Link to="/" className="flex items-center gap-3 transition-opacity hover:opacity-90">
          <LogoIcon />
          <span className="text-xl font-semibold tracking-tight text-white">
            Claude52
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-sm font-medium text-white transition-colors hover:text-[#e07a5f]"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="login-gradient rounded-lg px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Create Account
          </Link>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-[1200px] flex-1 px-6 pb-16 md:px-10">
        {/* Hero */}
        <section className="mb-10 max-w-[720px]">
          <div className="mb-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#3fb950]" />
            <span className="text-sm font-medium text-[#e07a5f]">
              Terms And Conditions
            </span>
          </div>
          <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-[42px]">
            Claude52 Terms And Conditions
          </h1>
          <p className="mb-8 max-w-[600px] text-base leading-relaxed text-[#8b949e]">
            Please read these terms carefully before using Claude52. By accessing
            our platform, you agree to be bound by these terms and conditions.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/register"
              className="cta-gradient group flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(224,122,95,0.2)] transition-all hover:shadow-[0_0_40px_rgba(124,58,237,0.3)]"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="#terms-content"
              className="rounded-xl border border-white/10 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/20 hover:bg-white/[0.03]"
            >
              Read Terms
            </a>
          </div>
        </section>

        {/* Policy highlights */}
        <section className="mb-10 grid gap-4 sm:grid-cols-2">
          {policyHighlights.map((text) => (
            <div key={text} className="terms-policy-card">
              <div className="terms-policy-check">
                <Check className="h-3.5 w-3.5 text-[#3fb950]" strokeWidth={3} />
              </div>
              <p className="text-sm leading-relaxed text-[#c9d1d9]">{text}</p>
            </div>
          ))}
        </section>

        {/* Info columns */}
        <section
          id="terms-content"
          className="mb-10 grid gap-4 md:grid-cols-3"
        >
          {infoSections.map((section) => (
            <div key={section.title} className="terms-info-card">
              <h2 className="mb-3 text-base font-bold text-white">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#8b949e]">
                {section.body}
              </p>
            </div>
          ))}
        </section>

        {/* Important notice */}
        <section className="terms-notice mb-12">
          <div className="flex items-start gap-4">
            <div className="terms-notice-icon">
              <Shield className="h-5 w-5 text-[#e07a5f]" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="mb-2 text-base font-bold text-white">
                Important Platform Notice
              </h2>
              <p className="text-sm leading-relaxed text-[#8b949e]">
                Claude52 operates as a technology platform. Users are responsible
                for understanding the risks associated with digital platforms.
                Nothing on this platform constitutes financial advice.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-16">
          <h2 className="mb-6 text-xl font-bold text-white">
            Frequently Asked Questions
          </h2>
          <div className="terms-faq-list">
            {faqItems.map((item) => (
              <div key={item.question} className="terms-faq-item">
                <h3 className="mb-2 text-sm font-bold text-white">
                  {item.question}
                </h3>
                <p className="text-sm leading-relaxed text-[#8b949e]">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <div className="legal-page-footer-line" aria-hidden="true" />

      {/* Footer */}
      <footer className="relative z-10 bg-[#0a0c10]/60">
        <div className="mx-auto w-full max-w-[1200px] px-6 py-12 md:px-10">
          <div className="mb-10 grid gap-10 md:grid-cols-3">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <LogoIcon />
                <span className="text-lg font-semibold text-white">Claude52</span>
              </div>
              <p className="max-w-[280px] text-sm leading-relaxed text-[#8b949e]">
                Claude52 is an AI-powered infrastructure platform connecting
                investors with next-generation computing opportunities.
              </p>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold text-white">Account</h3>
              <ul className="flex flex-col gap-2.5 text-sm text-[#8b949e]">
                <li>
                  <Link to="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/register"
                    className="transition-colors hover:text-white"
                  >
                    Create Account
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="transition-colors hover:text-white"
                  >
                    Login
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold text-white">Legal</h3>
              <ul className="flex flex-col gap-2.5 text-sm text-[#8b949e]">
                <li>
                  <Link
                    to="/privacy"
                    className="transition-colors hover:text-white"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="transition-colors hover:text-white"
                  >
                    Terms And Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="terms-disclaimer mb-8">
            <p className="text-xs leading-relaxed text-[#6e7681]">
              <span className="font-semibold text-[#8b949e]">Important:</span>{' '}
              Claude52 is a technology platform. All investments carry risk.
              Past performance does not guarantee future results. Users should
              conduct their own research before participating.
            </p>
          </div>

          <div className="flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] pt-6 text-xs text-[#6e7681] sm:flex-row sm:items-center">
            <span>© 2024 Claude52. All rights reserved.</span>
            <span className="text-[#6e7681]">
              Advanced AI Computing Platform
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
