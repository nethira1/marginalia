import { useState } from 'react'
import Topbar from '../components/Topbar'
import HeroSection from '../components/HeroSection'
import MoodHeatmap from '../components/MoodHeatmap'
import AIReflection from '../components/AIReflection'
import MoodTrend from '../components/MoodTrend'
import AnalyticsCards from '../components/AnalyticsCards'
import Recommendations from '../components/Recommendations'
import QuotesVault from '../components/QuotesVault'
import EntryModal from '../components/EntryModal'

export default function Dashboard() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Topbar />

      <HeroSection />

      {/* Bento Grid */}
      <section className="px-gutter max-w-container-max mx-auto mt-stack-md grid grid-cols-1 md:grid-cols-12 gap-6">
        <MoodHeatmap />
        <AIReflection />
        <MoodTrend />
        <AnalyticsCards />
        <Recommendations />
        <QuotesVault />
      </section>

      {/* FAB */}
      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-gutter right-gutter w-16 h-16 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50"
        aria-label="New entry"
      >
        <span className="material-symbols-outlined text-[32px]">add</span>
      </button>

      <EntryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}
