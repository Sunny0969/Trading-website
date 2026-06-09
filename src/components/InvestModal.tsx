import { TrendingUp, Wallet } from 'lucide-react'
import { useEffect } from 'react'

type InvestModalProps = {
  isOpen: boolean
  onClose: () => void
}

export default function InvestModal({ isOpen, onClose }: InvestModalProps) {
  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="invest-modal-wrapper w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="invest-modal-title"
      >
        <div className="invest-modal font-anta">
          <h2
            id="invest-modal-title"
            className="mb-6 text-center text-lg text-white"
          >
            Invest in Claude52
          </h2>

          <p className="mb-3 text-sm text-white">Slect Wallet</p>
          <div className="mb-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              className="invest-wallet-option flex items-center gap-2 rounded-lg border px-3 py-3 text-left"
            >
              <Wallet className="h-4 w-4 shrink-0 text-[#f87171]" strokeWidth={1.75} />
              <span className="text-sm text-[#848e9c]">Deposit $0.00</span>
            </button>
            <button
              type="button"
              className="invest-wallet-option flex items-center gap-2 rounded-lg border px-3 py-3 text-left"
            >
              <TrendingUp
                className="h-4 w-4 shrink-0 text-[#4ade80]"
                strokeWidth={1.75}
              />
              <span className="text-sm text-[#848e9c]">Earnings $0.00</span>
            </button>
          </div>

          <p className="mb-3 text-sm text-white">Investment Amount</p>
          <input
            type="text"
            placeholder="Enter Amount"
            className="invest-amount-input mb-3 w-full rounded-lg border px-4 py-3 text-sm text-white outline-none"
          />

          <div className="mb-6 flex items-center justify-between text-sm">
            <span className="text-[#848e9c]">Investment Limit</span>
            <span className="text-white">$10-$20,00000</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              className="invest-cancel-btn rounded-lg border py-3 text-sm font-medium text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              className="invest-now-btn rounded-lg py-3 text-sm font-medium text-white"
            >
              Invest now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
