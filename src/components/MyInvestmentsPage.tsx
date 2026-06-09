import { Link } from 'react-router-dom'
import BackgroundBubbles from './shared/BackgroundBubbles'
import BackgroundLines from './shared/BackgroundLines'
import BottomNav from './shared/BottomNav'

const pageNumbers = [1, 2, 3, 4, 5]

export default function MyInvestmentsPage() {
  return (
    <div className="my-investments-page relative min-h-screen w-full overflow-hidden bg-[#0b0d13] pb-24">
      <BackgroundBubbles variant="landing" />
      <BackgroundLines />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1920px] flex-col px-5 pt-[18vh] sm:px-8 md:px-12 lg:px-16">
        <div className="flex flex-col items-center text-center">
          <h1 className="font-anta text-2xl font-bold text-white md:text-3xl">
            No Active Investment
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#c9d1d9] md:text-base">
            You don&apos;t have any active AI datacenter investments yet. Start
            earning today!
          </p>
          <Link
            to="/plans"
            className="browse-plans-btn font-anta mt-8 rounded-xl px-8 py-3 text-sm font-semibold text-white"
          >
            Browse Plans
          </Link>
        </div>

        <div className="my-investments-pagination mt-auto flex justify-center gap-2.5 pb-6">
          {pageNumbers.map((num) => (
            <div key={num} className="my-investments-page-box font-anta">
              {num}
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="invest" />
    </div>
  )
}
