import { Routes, Route } from 'react-router-dom'
import DashboardPage from './components/DashboardPage'
import ForgotPasswordPage from './components/ForgotPasswordPage'
import InvestmentsPage from './components/InvestmentsPage'
import PlansPage from './components/PlansPage'
import LandingPage from './components/LandingPage'
import LoginPage from './components/LoginPage'
import MenuPage from './components/MenuPage'
import MyInvestmentsPage from './components/MyInvestmentsPage'
import ReferralsPage from './components/ReferralsPage'
import RegisterPage from './components/RegisterPage'
import SecurityPage from './components/SecurityPage'
import SupportPage from './components/SupportPage'
import TransactionsPage from './components/TransactionsPage'
import DepositPage from './components/DepositPage'
import PrivacyPolicyPage from './components/PrivacyPolicyPage'
import TermsAndConditionsPage from './components/TermsAndConditionsPage'
import WalletPage from './components/WalletPage'
import WithdrawPage from './components/WithdrawPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/referrals" element={<ReferralsPage />} />
      <Route path="/investments" element={<InvestmentsPage />} />
      <Route path="/my-investments" element={<MyInvestmentsPage />} />
      <Route path="/plans" element={<PlansPage />} />
      <Route path="/support" element={<SupportPage />} />
      <Route path="/security" element={<SecurityPage />} />
      <Route path="/menu" element={<MenuPage />} />
      <Route path="/wallet" element={<WalletPage />} />
      <Route path="/transactions" element={<TransactionsPage />} />
      <Route path="/deposit" element={<DepositPage />} />
      <Route path="/withdraw" element={<WithdrawPage />} />
      <Route path="/terms" element={<TermsAndConditionsPage />} />
      <Route path="/privacy" element={<PrivacyPolicyPage />} />
    </Routes>
  )
}

export default App
