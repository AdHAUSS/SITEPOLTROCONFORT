import { useEffect } from 'react'
import { useReveal, useParallax } from './lib/useReveal'
import { useRoute } from './lib/useRoute'
import { products } from './data/products'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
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
const HOME_TITLE = document.title
export default function App() {
  const slug = useRoute()
  useReveal(slug)
  useParallax()
  useEffect(() => { const p = products.find(x => x.slug === slug); document.title = p ? `${p.name} | Poltroconfort` : HOME_TITLE }, [slug])
  return (<><Header /><main>{slug ? <ModelPage key={slug} slug={slug} /> : <><Hero /><About /><Catalog /><HowItWorks /><Differentials /><Spotlight /><Reviews /><Faq /><FinalCta /></>}</main><Footer /></>)
}
