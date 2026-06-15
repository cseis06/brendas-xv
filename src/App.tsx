import Hero from './components/Hero'
import Ceremony from './components/Ceremony'
import Party from './components/Party'
import DressCode from './components/DressCode'
import Farewell from './components/Farewell'

export default function App() {
  return (
    <main className="bg-cream font-sans text-ink">
      <Hero />
      <Ceremony />
      <Party />
      <DressCode />
      <Farewell />
    </main>
  )
}
