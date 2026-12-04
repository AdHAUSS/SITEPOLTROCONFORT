import { useEffect } from 'react'
import { useReveal, useParallax } from './lib/useReveal'
import { useRoute } from './lib/useRoute'
import { products } from './data/products'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './sections/Hero'
import About from './sections/About'
import Catalog from './sections/Catalog'
import HowItWorks from './sections/HowItWorks'
import Differentials from './sections/Differentials'
import Spotlight from './sections/Spotlight'
import Reviews from './sections/Reviews'
import Faq from './sections/Faq'
import FinalCta from './sections/FinalCta'
import ModelPage from './pages/ModelPage'
import SimulatorPage from './pages/SimulatorPage'
const HOME_TITLE = document.title
export default function App() {
  const { key, page, slug } = useRoute()
  useReveal(key)
  useParallax()
  useEffect(() => { const p = products.find(x => x.slug === slug); document.title = page === 'simulator' ? 'Simular locação | Poltroconfort' : p ? `${p.name} | Poltroconfort` : HOME_TITLE }, [slug, page])
  return (<><Header /><main>{page === 'model' && slug ? <ModelPage key={slug} slug={slug} /> : page === 'simulator' ? <SimulatorPage /> : <><Hero /><About /><Catalog /><HowItWorks /><Differentials /><Spotlight /><Reviews /><Faq /><FinalCta /></>}</main><Footer /><FloatingWhatsApp /></>)
}
