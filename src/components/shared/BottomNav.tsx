import {
  BarChart3,
  Headphones,
  Home,
  Menu,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router-dom'

type NavItem = 'home' | 'wallet' | 'invest' | 'support' | 'menu'

type BottomNavProps = {
  active?: NavItem
}

const navItems: { id: NavItem; label: string; icon: typeof Home; path: string }[] = [
  { id: 'home', label: 'Home', icon: Home, path: '/dashboard' },
  { id: 'wallet', label: 'Wallet', icon: Wallet, path: '/deposit' },
  { id: 'invest', label: 'Invest', icon: BarChart3, path: '/my-investments' },
  { id: 'support', label: 'Support', icon: Headphones, path: '/support' },
  { id: 'menu', label: 'Menu', icon: Menu, path: '/menu' },
]

export default function BottomNav({ active = 'home' }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/[0.06] bg-[#0d1117]/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1920px] items-center justify-around px-6 py-2.5 md:px-12 lg:px-16">
        {navItems.map((item) => {
          const isActive = active === item.id
          return (
            <Link
              key={item.id}
              to={item.path}
              className="flex flex-col items-center gap-1 px-4 py-1.5"
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  isActive
                    ? 'border border-white/[0.15] bg-white/[0.06]'
                    : ''
                }`}
              >
                <item.icon
                  className={`h-5 w-5 ${
                    isActive ? 'text-white' : 'text-[#6e7681]'
                  }`}
                />
              </div>
              <span
                className={`text-xs ${
                  isActive ? 'font-medium text-white' : 'text-[#6e7681]'
                }`}
              >
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
