import type { CoinId, TxStatus } from '../wallet/walletShared'

export type TxFilter =
  | 'all'
  | 'deposits'
  | 'withdrawals'
  | 'profits'
  | 'referral-bonus'
  | 'referral-team'

export const filterTabs: { id: TxFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'deposits', label: 'Deposits' },
  { id: 'withdrawals', label: 'Withdrawals' },
  { id: 'profits', label: 'Profits' },
  { id: 'referral-bonus', label: 'Referral Bonus' },
  { id: 'referral-team', label: 'Referral team' },
]

export const filterMeta: Record<
  TxFilter,
  { pageTitle: string; sectionTitle: string }
> = {
  all: { pageTitle: 'Transactions', sectionTitle: 'All Transactions' },
  deposits: { pageTitle: 'Deposits', sectionTitle: 'All Deposits' },
  withdrawals: { pageTitle: 'Withdrawals', sectionTitle: 'All Withdrawals' },
  profits: { pageTitle: 'Profit Transactions', sectionTitle: 'All Profits' },
  'referral-bonus': {
    pageTitle: 'Referral bonus',
    sectionTitle: 'Referral bonuses',
  },
  'referral-team': {
    pageTitle: 'Referral team',
    sectionTitle: 'Referral team',
  },
}

type CryptoEntry = {
  id: string
  entryType: 'crypto'
  filter: Exclude<TxFilter, 'all' | 'profits' | 'referral-bonus' | 'referral-team'>
  coin: CoinId
  amount: string
  type: string
  date: string
  status: TxStatus
  txId: string
  kind: 'standard' | 'transfer'
  network?: string
  address?: string
  senderId?: string
  receiverId?: string
}

type ProfitEntry = {
  id: string
  entryType: 'profit'
  amount: string
  date: string
  variant: 'referral' | 'personal'
  referralId?: string
  referralLevel?: string
  referralInvestment?: string
  referralProfit?: string
  yourInvestment?: string
  profitPercentage?: string
  bonusPercentage?: string
}

type ReferralBonusEntry = {
  id: string
  entryType: 'referral-bonus'
  amount: string
  date: string
  referralId: string
  referralLevel: string
  referralInvestment: string
  bonusPercentage: string
}

type ReferralTeamEntry = {
  id: string
  entryType: 'referral-team'
  amount: string
  date: string
  memberId: string
  teamLevel: string
  teamInvestment: string
  teamBonus: string
}

export type TransactionEntry =
  | CryptoEntry
  | ProfitEntry
  | ReferralBonusEntry
  | ReferralTeamEntry

export const allTransactionEntries: TransactionEntry[] = [
  {
    id: 'tx-1',
    entryType: 'crypto',
    filter: 'deposits',
    coin: 'usdt',
    amount: '848.40 USDT',
    type: 'Deposit',
    date: '2025-01-22 20:18',
    status: 'Pending',
    kind: 'standard',
    network: 'TRX',
    address: 'T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuW9',
    txId: 'jhf98wd9a1b2c3d4e5f6',
  },
  {
    id: 'tx-2',
    entryType: 'crypto',
    filter: 'withdrawals',
    coin: 'usdc',
    amount: '848.40 USDC',
    type: 'Profit Withdrawal',
    date: '2025-01-22 20:18',
    status: 'Approved',
    kind: 'standard',
    network: 'TRX',
    address: 'T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuW9',
    txId: 'k8g09xe0b2c3d4e5f6a7',
  },
  {
    id: 'tx-3',
    entryType: 'crypto',
    filter: 'withdrawals',
    coin: 'btc',
    amount: '0.01240 BTC',
    type: 'Bonus Withdrawal',
    date: '2025-01-21 14:32',
    status: 'Rejected',
    kind: 'standard',
    network: 'BTC',
    address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh',
    txId: 'm1h12yf3d4e5f6a7b8c9',
  },
  {
    id: 'tx-4',
    entryType: 'crypto',
    filter: 'deposits',
    coin: 'sol',
    amount: '120.00 SOL',
    type: 'Amount Transfer',
    date: '2025-01-20 09:15',
    status: 'Deposited',
    kind: 'transfer',
    senderId: 'USR-10482',
    receiverId: 'USR-20931',
    txId: 'n2i23zg4e5f6a7b8c9d0',
  },
  {
    id: 'tx-5',
    entryType: 'crypto',
    filter: 'deposits',
    coin: 'usdt',
    amount: '500.00 USDT',
    type: 'Deposit',
    date: '2025-01-19 16:42',
    status: 'Deposited',
    kind: 'standard',
    network: 'TRX',
    address: 'T9yD14Nj9j7xAB4dbGeiX9h8unkKHxuW9Pmk',
    txId: 'o3j34ah5f6a7b8c9d0e1',
  },
  {
    id: 'tx-6',
    entryType: 'crypto',
    filter: 'deposits',
    coin: 'usdc',
    amount: '250.00 USDC',
    type: 'Fund transfer',
    date: '2025-01-18 11:05',
    status: 'Rejected',
    kind: 'transfer',
    senderId: 'USR-88210',
    receiverId: 'USR-10482',
    txId: 'p4k45bi6g7b8c9d0e1f2',
  },
  {
    id: 'profit-1',
    entryType: 'profit',
    amount: '34.80 USD',
    date: '2025-01-22 20:18',
    variant: 'referral',
    referralId: '6a19324ab818',
    referralLevel: '1',
    referralInvestment: '$560',
    referralProfit: '6%',
  },
  {
    id: 'profit-2',
    entryType: 'profit',
    amount: '34.80 USD',
    date: '2025-01-22 20:18',
    variant: 'personal',
    yourInvestment: '$1500',
    profitPercentage: '8%',
    bonusPercentage: '5%',
  },
  {
    id: 'profit-3',
    entryType: 'profit',
    amount: '28.50 USD',
    date: '2025-01-21 18:30',
    variant: 'referral',
    referralId: '6a19324ab818',
    referralLevel: '2',
    referralInvestment: '$480',
    referralProfit: '5%',
  },
  {
    id: 'bonus-1',
    entryType: 'referral-bonus',
    amount: '34.80 USD',
    date: '2025-01-22 20:18',
    referralId: '6a19324ab818',
    referralLevel: '2',
    referralInvestment: '$580',
    bonusPercentage: '5%',
  },
  {
    id: 'bonus-2',
    entryType: 'referral-bonus',
    amount: '34.80 USD',
    date: '2025-01-22 20:18',
    referralId: '6a19324ab818',
    referralLevel: '2',
    referralInvestment: '$580',
    bonusPercentage: '5%',
  },
  {
    id: 'bonus-3',
    entryType: 'referral-bonus',
    amount: '34.80 USD',
    date: '2025-01-22 20:18',
    referralId: '6a19324ab818',
    referralLevel: '2',
    referralInvestment: '$580',
    bonusPercentage: '6%',
  },
  {
    id: 'bonus-4',
    entryType: 'referral-bonus',
    amount: '34.80 USD',
    date: '2025-01-22 20:18',
    referralId: '6a19324ab818',
    referralLevel: '2',
    referralInvestment: '$580',
    bonusPercentage: '5%',
  },
  {
    id: 'team-1',
    entryType: 'referral-team',
    amount: '18.40 USD',
    date: '2025-01-22 20:18',
    memberId: 'USR-30941',
    teamLevel: '3',
    teamInvestment: '$420',
    teamBonus: '4%',
  },
  {
    id: 'team-2',
    entryType: 'referral-team',
    amount: '22.10 USD',
    date: '2025-01-21 15:44',
    memberId: 'USR-11827',
    teamLevel: '2',
    teamInvestment: '$550',
    teamBonus: '5%',
  },
]

export function getEntriesForFilter(filter: TxFilter): TransactionEntry[] {
  if (filter === 'all') {
    return allTransactionEntries.filter((e) => e.entryType === 'crypto')
  }
  if (filter === 'profits') {
    return allTransactionEntries.filter((e) => e.entryType === 'profit')
  }
  if (filter === 'referral-bonus') {
    return allTransactionEntries.filter((e) => e.entryType === 'referral-bonus')
  }
  if (filter === 'referral-team') {
    return allTransactionEntries.filter((e) => e.entryType === 'referral-team')
  }
  return allTransactionEntries.filter(
    (e) => e.entryType === 'crypto' && e.filter === filter,
  )
}

export function parseTxFilter(value: string | null): TxFilter {
  const valid: TxFilter[] = [
    'all',
    'deposits',
    'withdrawals',
    'profits',
    'referral-bonus',
    'referral-team',
  ]
  if (value && valid.includes(value as TxFilter)) {
    return value as TxFilter
  }
  return 'all'
}
