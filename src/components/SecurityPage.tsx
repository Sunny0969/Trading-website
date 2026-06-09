import { ArrowLeft, Mail, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SecurityPage() {
  return (
    <div className="referrals-page relative min-h-screen w-full bg-[#0a0c12] pb-10">
      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        <header className="referrals-header mb-6 flex items-center gap-3">
          <Link
            to="/menu"
            className="flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
            aria-label="Go back to menu"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </Link>
          <Shield className="h-6 w-6 text-[#f87171]" strokeWidth={1.75} />
          <h1 className="text-xl font-bold text-white">Security Settings</h1>
        </header>

        <section className="security-card">
          <div className="mb-5 flex items-start gap-3">
            <div className="security-icon-box security-icon-box-purple">
              <Shield className="h-5 w-5 text-[#a78bfa]" strokeWidth={1.75} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Two-Factor Authentication
              </h2>
              <p className="mt-0.5 text-sm text-[#848e9c]">
                Add an extra layer of security
              </p>
            </div>
          </div>

          <div className="security-email-row mb-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="security-icon-box security-icon-box-blue">
                <Mail className="h-5 w-5 text-[#4fd1ed]" strokeWidth={1.75} />
              </div>
              <span className="text-sm font-medium text-white">Email 2FA</span>
            </div>
            <span className="security-disabled-badge rounded-full px-3 py-1 text-xs font-semibold">
              Disabled
            </span>
          </div>

          <div className="security-info-box mb-5">
            <p className="text-sm leading-relaxed text-[#848e9c]">
              Enable two-factor authentication to add an extra layer of security.
              You will receive a verification code via email during login.
            </p>
          </div>

          <button
            type="button"
            className="security-enable-btn w-full rounded-xl py-3.5 text-sm font-semibold text-[#1a1a1a]"
          >
            Enable 2FA
          </button>
        </section>
      </div>
    </div>
  )
}
