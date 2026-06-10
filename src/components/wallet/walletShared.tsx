import { ChevronDown, Copy } from 'lucide-react'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { Link } from 'react-router-dom'

export type CoinId = 'usdt' | 'usdc' | 'btc' | 'sol'

export type NetworkId =
  | 'trx'
  | 'btc'
  | 'matic'
  | 'sol'
  | 'eth'
  | 'bsc'
  | 'xlm'

export const quickCoins: {
  id: CoinId
  name: string
  color: string
  symbol: string
}[] = [
  { id: 'usdt', name: 'USDT', color: '#26a17b', symbol: '₮' },
  { id: 'usdc', name: 'USDC', color: '#2775ca', symbol: '$' },
  { id: 'btc', name: 'BTC', color: '#f7931a', symbol: '₿' },
  { id: 'sol', name: 'SOL', color: '#9945ff', symbol: '◎' },
]

export const networkOptions: {
  id: NetworkId
  ticker: string
  name: string
}[] = [
  { id: 'trx', ticker: 'TRX', name: 'Tron [TRC20]' },
  { id: 'btc', ticker: 'BTC', name: 'Bitcoin' },
  { id: 'matic', ticker: 'MATIC', name: 'Polygon Pas' },
  { id: 'sol', ticker: 'SOL', name: 'Solana' },
  { id: 'eth', ticker: 'ETH', name: 'Etherium [ERC20]' },
  { id: 'bsc', ticker: 'BSC', name: 'BNB Smart Chain [BEP20]' },
  { id: 'xlm', ticker: 'XLM', name: 'Stellar Network' },
]

export type TxStatus = 'Pending' | 'Approved' | 'Rejected' | 'Deposited'

type BaseTransaction = {
  coin: CoinId
  amount: string
  type: string
  date: string
  txId: string
  status: TxStatus
}

export type StandardTransaction = BaseTransaction & {
  kind: 'standard'
  network: string
  address: string
}

export type TransferTransaction = BaseTransaction & {
  kind: 'transfer'
  senderId: string
  receiverId: string
}

export type WalletTransaction = StandardTransaction | TransferTransaction

export const recentTransactions: WalletTransaction[] = [
  {
    kind: 'standard',
    coin: 'usdt',
    amount: '848.40 USDT',
    type: 'Deposit',
    date: '2025-01-22 20:18',
    network: 'TRX',
    address: 'T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuW9Pmk',
    txId: 'a1b2c3d4e5f6789012345678901234567890abcd',
    status: 'Pending',
  },
  {
    kind: 'standard',
    coin: 'usdc',
    amount: '848.40 USDC',
    type: 'Profit Withdrawal',
    date: '2025-01-22 20:18',
    network: 'TRX',
    address: 'T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuW9Pmk',
    txId: 'f9e8d7c6b5a4321098765432109876543210fedc',
    status: 'Approved',
  },
  {
    kind: 'standard',
    coin: 'btc',
    amount: '0.01240 BTC',
    type: 'Bonus Withdrawal',
    date: '2025-01-21 14:32',
    network: 'BTC',
    address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    txId: 'b2c3d4e5f6789012345678901234567890abcdef12',
    status: 'Rejected',
  },
  {
    kind: 'transfer',
    coin: 'sol',
    amount: '120.00 SOL',
    type: 'Amount Transfer',
    date: '2025-01-20 09:15',
    senderId: 'USR-10482',
    receiverId: 'USR-20931',
    txId: 'c3d4e5f6789012345678901234567890abcdef1234',
    status: 'Deposited',
  },
]

export const depositAddress =
  'T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuW9Pmk'

export function getCoin(id: CoinId) {
  return quickCoins.find((c) => c.id === id)!
}

export function CoinIcon({
  coin,
  size = 'md',
}: {
  coin: (typeof quickCoins)[number]
  size?: 'sm' | 'md'
}) {
  const sizeClass = size === 'sm' ? 'h-8 w-8 text-xs' : 'h-9 w-9 text-sm'
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-bold text-white ${sizeClass}`}
      style={{ backgroundColor: coin.color }}
    >
      {coin.symbol}
    </div>
  )
}

function useClickOutside(
  ref: RefObject<HTMLElement | null>,
  onClose: () => void,
  isOpen: boolean,
) {
  useEffect(() => {
    if (!isOpen) return

    function handleClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose()
      }
    }

    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [isOpen, onClose, ref])
}

type SelectCoinDropdownProps = {
  selectedCoin: CoinId | null
  onSelectCoin: (coin: CoinId) => void
}

export function SelectCoinDropdown({
  selectedCoin,
  onSelectCoin,
}: SelectCoinDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useClickOutside(containerRef, () => setIsOpen(false), isOpen)

  const selected = selectedCoin ? getCoin(selectedCoin) : null

  return (
    <div ref={containerRef} className="relative mb-3">
      <label className="font-anta mb-2 block text-sm text-white">Select Coin</label>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="wallet-field flex w-full items-center justify-between px-4 py-3 text-left"
      >
        {selected ? (
          <span className="flex items-center gap-3">
            <CoinIcon coin={selected} size="sm" />
            <span className="font-anta text-sm text-white">{selected.name}</span>
          </span>
        ) : (
          <span className="font-anta text-sm text-[#848e9c]">Select Coin</span>
        )}
        <ChevronDown
          className={`h-4 w-4 text-[#6b7280] transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="wallet-dropdown-wrapper absolute left-0 right-0 z-20 mt-2">
          <div className="wallet-dropdown-panel flex flex-col gap-2">
            {quickCoins.map((coin) => (
              <button
                key={coin.id}
                type="button"
                onClick={() => {
                  onSelectCoin(coin.id)
                  setIsOpen(false)
                }}
                className="wallet-dropdown-item flex items-center gap-3 text-left"
              >
                <CoinIcon coin={coin} size="sm" />
                <span className="font-anta text-sm text-white">{coin.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

type SelectNetworkDropdownProps = {
  selectedNetwork: NetworkId | null
  onSelectNetwork: (network: NetworkId) => void
  className?: string
}

export function SelectNetworkDropdown({
  selectedNetwork,
  onSelectNetwork,
  className = '',
}: SelectNetworkDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useClickOutside(containerRef, () => setIsOpen(false), isOpen)

  const selected = networkOptions.find((n) => n.id === selectedNetwork)

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <label className="font-anta mb-2 block text-sm text-white">Select Network</label>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="wallet-field flex w-full items-center justify-between px-4 py-3 text-left"
      >
        {selected ? (
          <span className="font-anta flex items-center gap-3 text-sm">
            <span className="text-white">{selected.ticker}</span>
            <span className="text-[#5b8cff]">{selected.name}</span>
          </span>
        ) : (
          <span className="font-anta text-sm text-[#848e9c]">Select Network</span>
        )}
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6b7280] transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {isOpen && (
        <div className="wallet-dropdown-wrapper absolute left-0 right-0 z-20 mt-2">
          <div className="wallet-dropdown-panel flex flex-col gap-2">
            {networkOptions.map((network) => (
              <button
                key={network.id}
                type="button"
                onClick={() => {
                  onSelectNetwork(network.id)
                  setIsOpen(false)
                }}
                className="wallet-dropdown-item flex items-center gap-4 text-left"
              >
                <span className="font-anta w-12 shrink-0 text-sm text-white">
                  {network.ticker}
                </span>
                <span className="font-anta text-sm text-[#5b8cff]">{network.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function WalletToggle({ active }: { active: 'deposit' | 'withdraw' }) {
  return (
    <div className="wallet-toggle font-anta mx-auto mb-8 flex w-full max-w-xl">
      <Link
        to="/deposit"
        className={`wallet-toggle-btn flex-1 py-3 text-center text-sm ${
          active === 'deposit'
            ? 'wallet-toggle-active font-semibold text-white'
            : 'text-[#848e9c]'
        }`}
      >
        Deposit Crypto
      </Link>
      <Link
        to="/withdraw"
        className={`wallet-toggle-btn flex-1 py-3 text-center text-sm ${
          active === 'withdraw'
            ? 'wallet-toggle-active font-semibold text-white'
            : 'text-[#848e9c]'
        }`}
      >
        Withdraw Crypto
      </Link>
    </div>
  )
}

type CoinQuickSelectProps = {
  selectedCoin: CoinId | null
  onSelectCoin: (coin: CoinId) => void
}

export function CoinQuickSelect({
  selectedCoin,
  onSelectCoin,
}: CoinQuickSelectProps) {
  return (
    <div className="mb-6 grid grid-cols-4 gap-2">
      {quickCoins.map((coin) => (
        <button
          key={coin.id}
          type="button"
          onClick={() => onSelectCoin(coin.id)}
          className={`wallet-coin-btn flex flex-col items-center gap-2 rounded-xl border px-2 py-3 ${
            selectedCoin === coin.id ? 'wallet-coin-btn-active' : ''
          }`}
        >
          <CoinIcon coin={coin} />
          <span className="font-anta text-xs text-white">{coin.name}</span>
        </button>
      ))}
    </div>
  )
}

const statusClassMap: Record<TxStatus, string> = {
  Pending: 'wallet-tx-pending',
  Approved: 'wallet-tx-approved',
  Rejected: 'wallet-tx-rejected',
  Deposited: 'wallet-tx-deposited',
}

export function RecentTransactions() {
  return (
    <section className="wallet-recent-tx">
      <h2 className="font-anta mb-5 text-base font-bold text-white">
        Recent Transactions
      </h2>
      <div className="wallet-tx-list overflow-x-auto">
        {recentTransactions.map((tx) => {
          const coin = getCoin(tx.coin)
          return (
            <div key={tx.txId} className="wallet-tx-item font-anta">
              <div
                className="wallet-tx-icon-box flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                style={{
                  boxShadow: `0 0 14px ${coin.color}40`,
                }}
              >
                <CoinIcon coin={coin} size="sm" />
              </div>

              <div className="wallet-tx-amount shrink-0">
                <span className="text-sm font-semibold text-white">{tx.amount}</span>
                <span className="text-sm text-[#6b7280]"> {tx.type}</span>
              </div>

              <p className="wallet-tx-detail shrink-0 text-xs text-[#6b7280]">
                Date {tx.date}
              </p>

              {tx.kind === 'standard' ? (
                <>
                  <p className="wallet-tx-detail shrink-0 text-xs text-[#6b7280]">
                    Network {tx.network}
                  </p>
                  <p className="wallet-tx-detail wallet-tx-address shrink-0 text-xs text-[#6b7280]">
                    Address {tx.address}
                  </p>
                </>
              ) : (
                <>
                  <p className="wallet-tx-detail shrink-0 text-xs text-[#6b7280]">
                    Sender ID {tx.senderId}
                  </p>
                  <p className="wallet-tx-detail shrink-0 text-xs text-[#6b7280]">
                    Receiver ID {tx.receiverId}
                  </p>
                </>
              )}

              <p className="wallet-tx-detail wallet-tx-txid shrink-0 text-xs text-[#6b7280]">
                TxID {tx.txId}
              </p>

              <span
                className={`wallet-tx-status shrink-0 text-sm font-semibold ${statusClassMap[tx.status]}`}
              >
                {tx.status}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function QrCodePlaceholder() {
  const pattern = [
    '11100111',
    '10100101',
    '11100111',
    '00011000',
    '11011011',
    '10011001',
    '11111011',
    '00000000',
  ]

  return (
    <div className="deposit-qr shrink-0 rounded-lg bg-white p-2">
      <div className="grid grid-cols-8 gap-px">
        {pattern.flatMap((row, rowIndex) =>
          row.split('').map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={`h-3 w-3 ${cell === '1' ? 'bg-black' : 'bg-white'}`}
            />
          )),
        )}
      </div>
    </div>
  )
}

export function DepositAddressBox() {
  return (
    <div className="deposit-address-box mb-4 flex gap-4 rounded-xl border p-4">
      <QrCodePlaceholder />
      <div className="min-w-0 flex-1">
        <p className="font-anta mb-2 text-sm text-[#848e9c]">Address</p>
        <div className="flex items-start gap-2">
          <p className="break-all text-sm leading-relaxed text-white">
            {depositAddress}
          </p>
          <button
            type="button"
            className="mt-0.5 shrink-0 text-[#848e9c] transition-colors hover:text-white"
            aria-label="Copy address"
          >
            <Copy className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  )
}
