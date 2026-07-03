import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { JournalProvider } from './context/JournalContext'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import JournalHistory from './pages/JournalHistory'
import Analytics from './pages/Analytics'
import Quotes from './pages/Quotes'
import Settings from './pages/Settings'
import EntryModal from './components/EntryModal'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <JournalProvider>
      <BrowserRouter>
        <div className="bg-background text-on-background font-body-md min-h-screen">
          {/* Shared Sidebar */}
          <Sidebar onNewEntry={() => setModalOpen(true)} />

          {/* Main canvas offset by sidebar width on md+ */}
          <main className="md:ml-64 pb-stack-lg min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard onNewEntry={() => setModalOpen(true)} />} />
              <Route path="/journal" element={<JournalHistory />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/quotes" element={<Quotes />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>

          {/* Global entry modal (can also be opened from sidebar CTA) */}
          <EntryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </div>
      </BrowserRouter>
    </JournalProvider>
  )
}
