import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import BottomNav from './shared/BottomNav'
import type { CoinId, NetworkId } from './wallet/walletShared'
import {
  CoinQuickSelect,
  DepositAddressBox,
  RecentTransactions,
  SelectCoinDropdown,
  SelectNetworkDropdown,
  WalletToggle,
} from './wallet/walletShared'

export default function DepositPage() {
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

        <WalletToggle active="deposit" />

        <div className="mx-auto w-full max-w-xl">
          <SelectCoinDropdown
            selectedCoin={selectedCoin}
            onSelectCoin={setSelectedCoin}
          />
          <CoinQuickSelect
            selectedCoin={selectedCoin}
            onSelectCoin={setSelectedCoin}
          />
          <SelectNetworkDropdown
            selectedNetwork={selectedNetwork}
            onSelectNetwork={setSelectedNetwork}
            className="mb-6"
          />

          <DepositAddressBox />

          <div className="mb-6 flex items-center justify-between text-xs">
            <span className="font-anta text-[#848e9c]">Minimum Deposit</span>
            <span className="font-anta text-white">More Than 10.00 USDT</span>
          </div>

          <div className="mb-10 flex items-center gap-3">
            <input
              type="text"
              placeholder="Deposit Amount"
              className="wallet-input font-anta w-full rounded-xl border px-4 py-3 text-sm text-white outline-none placeholder:text-[#6b7280]"
            />
            <button
              type="button"
              className="wallet-submit-btn font-anta shrink-0 rounded-xl px-5 py-3 text-sm font-semibold text-white"
            >
              Deposit Amount
            </button>
          </div>
        </div>

        <RecentTransactions />
      </div>

      <BottomNav active="wallet" />
    </div>
  )
}
