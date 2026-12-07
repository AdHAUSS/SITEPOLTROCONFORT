import { useEffect } from 'react'
import { useReveal, useParallax } from './lib/useReveal'
import { useRoute } from './lib/useRoute'
import { products } from './data/products'
import { procedures } from './data/procedures'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './sections/Hero'
import About from './sections/About'
import ForWhom from './sections/ForWhom'
import Catalog from './sections/Catalog'
import ServiceAreas from './sections/ServiceAreas'
import HowItWorks from './sections/HowItWorks'
import Differentials from './sections/Differentials'
import Reviews from './sections/Reviews'
import Faq from './sections/Faq'
import FinalCta from './sections/FinalCta'
import ModelPage from './pages/ModelPage'
import SimulatorPage from './pages/SimulatorPage'
import ProcedurePage from './pages/ProcedurePage'
import LegalPage from './pages/LegalPage'
import CookieBanner from './components/layout/CookieBanner'
import { legalPages } from './data/legal'
const HOME_TITLE = document.title
// Descrição padrão do index.html, restaurada ao sair de uma página de
// procedimento (PR #43: cada /para-quem/<slug> usa a meta própria).
const HOME_META = document.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''
function setMetaDescription(content: string) {
  let el = document.querySelector('meta[name="description"]')
  if (!el) { el = document.createElement('meta'); el.setAttribute('name', 'description'); document.head.appendChild(el) }
  el.setAttribute('content', content)
}
export default function App() {
  const { key, page, slug } = useRoute()
  useReveal(key)
  useParallax()
  useEffect(() => {
    if (page === 'simulator') { document.title = 'Simular locação | PoltroConfort'; setMetaDescription(HOME_META); return }
    if (page === 'model') { const p = products.find(x => x.slug === slug); document.title = p ? `${p.name} | PoltroConfort` : HOME_TITLE; setMetaDescription(HOME_META); return }
    if (page === 'procedure') { const pr = procedures.find(x => x.slug === slug); document.title = pr ? `${pr.title} | PoltroConfort` : HOME_TITLE; setMetaDescription(pr ? pr.meta : HOME_META); return }
    if (page === 'legal') { const lp = legalPages[slug ?? '']; document.title = lp ? `${lp.title} | PoltroConfort` : HOME_TITLE; setMetaDescription(HOME_META); return }
    document.title = HOME_TITLE; setMetaDescription(HOME_META)
  }, [slug, page])
  return (<><Header /><main>{page === 'model' && slug ? <ModelPage key={slug} slug={slug} /> : page === 'simulator' ? <SimulatorPage /> : page === 'procedure' && slug ? <ProcedurePage key={slug} slug={slug} /> : page === 'legal' && slug ? <LegalPage key={slug} slug={slug} /> : <><Hero /><About /><ForWhom /><Catalog /><ServiceAreas /><HowItWorks /><Differentials /><Reviews /><Faq /><FinalCta /></>}</main><Footer /><FloatingWhatsApp /><CookieBanner /></>)
}
