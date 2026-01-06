import HeaderJob from './components/HeaderJob'
import SearchFilters from './components/SearchFilters'
import JobListings from './components/JobListings'
import MobileNavigation from './components/MobileNavigation'

export default function Home() {
  return (
    <>
      <HeaderJob />
      <main className="main">
        <SearchFilters />
        <JobListings />
      </main>
      <MobileNavigation />
    </>
  )
}

