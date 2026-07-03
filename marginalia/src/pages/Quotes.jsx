import { useState } from 'react'
import QuoteFilters from '../components/QuoteFilters'
import QuoteVault from '../components/QuoteVault'

export default function Quotes() {
  const [activeTag, setActiveTag] = useState('All entries')
  const [search, setSearch] = useState('')

  return (
    <main className="bg-surface min-h-screen px-gutter pb-stack-lg">
      <QuoteFilters
        activeTag={activeTag}
        onTagChange={setActiveTag}
        search={search}
        onSearch={setSearch}
      />
      <QuoteVault activeTag={activeTag} search={search} />
    </main>
  )
}
