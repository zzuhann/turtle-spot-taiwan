import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './lib/queryClient'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Information from './components/sections/Information'
import Carousel from './components/sections/Carousel'
import FavoriteDiveSite from './components/sections/FavoriteDiveSite'
import WitnessStory from './components/sections/WitnessStory'

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-w-80 overflow-x-hidden bg-ocean-light text-black-700">
        <Header />
        <main>
          <Information />
          <Carousel />
          <FavoriteDiveSite />
          <WitnessStory />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  )
}

export default App
