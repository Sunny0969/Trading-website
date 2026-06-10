import { Check, ChevronDown, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type TransferType = 'investment' | 'profit' | 'bonus'

const transferTypes: { id: TransferType; label: string }[] = [
  { id: 'investment', label: 'Investment Balance' },
  { id: 'profit', label: 'Profit' },
  { id: 'bonus', label: 'Bonus' },
]

type TransferModalProps = {
  isOpen: boolean
  onClose: () => void
}

export default function TransferModal({ isOpen, onClose }: TransferModalProps) {
  const [view, setView] = useState<'form' | 'success'>('form')
  const [selectedType, setSelectedType] = useState<TransferType | null>(null)
  const [typeOpen, setTypeOpen] = useState(false)
  const [receiver, setReceiver] = useState('')
  const [amount, setAmount] = useState('')
  const typeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) {
      setView('form')
      setSelectedType(null)
      setTypeOpen(false)
      setReceiver('')
      setAmount('')
    }
  }, [isOpen])

  useEffect(() => {
    if (!typeOpen) return

    function handleClick(event: MouseEvent) {
      if (typeRef.current && !typeRef.current.contains(event.target as Node)) {
        setTypeOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [typeOpen])

  if (!isOpen) return null

  function handleClose() {
    onClose()
  }

  function handleTransfer(e: React.FormEvent) {
    e.preventDefault()
    setView('success')
  }

  const selectedLabel =
    transferTypes.find((t) => t.id === selectedType)?.label ?? null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-5 backdrop-blur-sm"
      onClick={handleClose}
      role="presentation"
    >
      <div
        className="wallet-modal-wrapper w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="transfer-modal-title"
      >
        <div className="wallet-modal font-anta relative">
          <button
            type="button"
            onClick={handleClose}
            className="absolute right-4 top-4 text-[#6b7280] transition-colors hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          {view === 'success' ? (
            <div className="wallet-success-content py-4 text-center">
              <div className="wallet-success-icon mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full">
                <Check className="h-8 w-8 text-[#4ade80]" strokeWidth={2.5} />
              </div>
              <h2
                id="transfer-modal-title"
                className="mb-2 text-lg font-bold text-white"
              >
                Transfer Successful
              </h2>
              <p className="mb-8 text-sm leading-relaxed text-[#848e9c]">
                The transfer was processed successfully.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="wallet-submit-btn w-full rounded-xl py-3 text-sm font-semibold text-white"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleTransfer}>
              <h2
                id="transfer-modal-title"
                className="mb-6 text-center text-lg font-bold text-white"
              >
                Transfer
              </h2>

              <div ref={typeRef} className="relative mb-4">
                <label className="mb-2 block text-sm text-white">Type</label>
                <button
                  type="button"
                  onClick={() => setTypeOpen((open) => !open)}
                  className="wallet-field flex w-full items-center justify-between px-4 py-3 text-left"
                >
                  <span
                    className={`text-sm ${selectedLabel ? 'text-white' : 'text-[#848e9c]'}`}
                  >
                    {selectedLabel ?? 'Select Type'}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#6b7280] transition-transform ${typeOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {typeOpen && (
                  <div className="wallet-dropdown-wrapper absolute left-0 right-0 z-20 mt-2">
                    <div className="wallet-dropdown-panel flex flex-col gap-2">
                      {transferTypes.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => {
                            setSelectedType(type.id)
                            setTypeOpen(false)
                          }}
                          className="wallet-dropdown-item text-left text-sm text-white"
                        >
                          {type.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {selectedType && (
                <div className="wallet-balance-breakdown mb-4">
                  <div className="wallet-balance-row">
                    <span className="text-sm text-white">Investment Balance</span>
                    <span className="text-sm text-white">$0.0000000</span>
                  </div>
                  <div className="wallet-balance-row">
                    <span className="text-sm text-white">Profit</span>
                    <span className="text-sm text-white">$0.0000000</span>
                  </div>
                  <div className="wallet-balance-row">
                    <span className="text-sm text-white">Bonus</span>
                    <span className="text-sm text-white">$0.0000000</span>
                  </div>
                </div>
              )}

              <label className="mb-2 block text-sm text-white">
                Fund Receiver
              </label>
              <input
                type="text"
                value={receiver}
                onChange={(e) => setReceiver(e.target.value)}
                placeholder="Enter receiver ID"
                className="wallet-input mb-4 w-full rounded-xl border px-4 py-3 text-sm text-white outline-none placeholder:text-[#6b7280]"
              />

              <label className="mb-2 block text-sm text-white">
                Transfer Amount
              </label>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter Amount"
                className="wallet-input mb-3 w-full rounded-xl border px-4 py-3 text-sm text-white outline-none placeholder:text-[#6b7280]"
              />

              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-[#848e9c]">Available Withdraw</span>
                <span className="text-white">0.00000001 USDT</span>
              </div>
              <div className="mb-6 flex items-center justify-between text-xs">
                <span className="text-[#848e9c]">24h Remaining Limit</span>
                <span className="text-white">
                  8,000,000.0 USDT / 8,000,000.0 USDT
                </span>
              </div>

              <button
                type="submit"
                className="wallet-submit-btn w-full rounded-xl py-3 text-sm font-semibold text-white"
              >
                Transfer
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
