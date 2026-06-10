import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import BottomNav from './shared/BottomNav'
import type { CoinId, NetworkId } from './wallet/walletShared'
import {
  CoinQuickSelect,
  RecentTransactions,
  SelectCoinDropdown,
  SelectNetworkDropdown,
  WalletToggle,
} from './wallet/walletShared'

export default function WithdrawPage() {
  const [selectedCoin, setSelectedCoin] = useState<CoinId | null>(null)
  const [selectedNetwork, setSelectedNetwork] = useState<NetworkId | null>(null)

  return (
    <div className="wallet-page relative min-h-screen w-full overflow-hidden bg-[#0b0c10] pb-24">
      <BackgroundBubbles variant="wallet" />
      <BackgroundLines />

      <div className="relative z-10 mx-auto w-full max-w-[1920px] px-5 py-5 sm:px-8 md:px-12 lg:px-16">
        <Link
          to="/wallet"
          className="mb-5 flex h-9 w-9 items-center justify-center text-white transition-opacity hover:opacity-80"
          aria-label="Go back to wallet"
        >
          <ArrowLeft className="h-5 w-5" strokeWidth={2} />
        </Link>

        <WalletToggle active="withdraw" />

        <div className="mx-auto w-full max-w-xl">
          <SelectCoinDropdown
            selectedCoin={selectedCoin}
            onSelectCoin={setSelectedCoin}
          />
          <CoinQuickSelect
            selectedCoin={selectedCoin}
            onSelectCoin={setSelectedCoin}
          />

          <label className="font-anta mb-2 block text-sm text-white">Address</label>
          <input
            type="text"
            placeholder="Enter Address"
            className="wallet-input font-anta mb-3 w-full rounded-xl border px-4 py-3 text-sm text-white outline-none placeholder:text-[#6b7280]"
          />
          <SelectNetworkDropdown
            selectedNetwork={selectedNetwork}
            onSelectNetwork={setSelectedNetwork}
            className="mb-3"
          />
          <p className="mb-6 text-xs leading-relaxed text-[#848e9c]">
            CAUTION: Ensure the recipient address has been activated; otherwise,
            your withdraw will fail.
          </p>

          <label className="font-anta mb-2 block text-sm text-white">Withdraw Amount</label>
          <div className="wallet-input mb-4 flex items-center justify-between rounded-xl border px-4 py-3">
            <input
              type="text"
              placeholder="Minimum 10"
              className="font-anta w-full bg-transparent text-sm text-white outline-none placeholder:text-[#6b7280]"
            />
            <span className="font-anta shrink-0 text-sm font-medium text-white">USDT</span>
          </div>

          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-anta text-[#848e9c]">Available Withdraw</span>
            <span className="font-anta text-white">0.00000001 USDT</span>
          </div>
          <div className="mb-6 flex items-center justify-between text-xs">
            <span className="font-anta text-[#848e9c]">24h Remaining Limit</span>
            <span className="font-anta text-white">8,000,000.0 USDT / 8,000,000.0 USDT</span>
          </div>

          <div className="mb-10 flex items-end justify-between gap-4">
            <div>
              <p className="font-anta mb-1 text-sm text-[#848e9c]">Received Amount</p>
              <p className="font-anta text-2xl font-bold text-white">0.00 USDT</p>
              <p className="mt-1 text-xs text-[#6b7280]">Network Fee 1.00 USDT</p>
            </div>
            <button
              type="button"
              className="wallet-submit-btn font-anta shrink-0 rounded-xl px-8 py-3 text-sm font-semibold text-white"
            >
              Withdraw
            </button>
          </div>
        </div>

        <RecentTransactions />
      </div>

      <BottomNav active="wallet" />
    </div>
  )
}
