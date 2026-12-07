import { Component, lazy, Suspense, useEffect, type ReactNode } from 'react'
import { useReveal } from './lib/useReveal'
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
import CookieBanner from './components/layout/CookieBanner'
// PR #48 (A6): as páginas fora da home carregam sob demanda. Antes, o
// simulador, o calendário e as páginas legais iam junto no JS inicial —
// 44 KiB de JS não usado na home, medido pelo PageSpeed. A home continua
// com os imports estáticos de sempre, então o Suspense nunca dispara nela.
const ModelPage = lazy(() => import('./pages/ModelPage'))
const SimulatorPage = lazy(() => import('./pages/SimulatorPage'))
const ProcedurePage = lazy(() => import('./pages/ProcedurePage'))
const LegalPage = lazy(() => import('./pages/LegalPage'))
import { legalPages } from './data/legal'
const HOME_TITLE = document.title
// PR #50: sem error boundary, uma falha transitória ao baixar o arquivo
// da página lazy (rede instável) apagava o app inteiro — tela em branco
// sem botão de tentar de novo, e o "voltar" não recuperava a home. O
// boundary mostra uma mensagem com botão que recarrega a página; trocar
// de rota monta um boundary novo (key), então a falha não persegue a
// navegação.
class PageErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  render() {
    if (this.state.hasError) {
      return (
        <div className="px-5 pb-24 pt-32 text-center">
          <p className="text-lg font-semibold text-navy">Não foi possível carregar esta página.</p>
          <p className="mt-2 text-navy/70">Pode ter sido uma falha momentânea de conexão. Tente novamente.</p>
          <button type="button" onClick={() => window.location.reload()} className="mt-6 rounded-full bg-gold px-6 py-3 font-semibold text-navy">Tentar novamente</button>
        </div>
      )
    }
    return this.props.children
  }
}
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
  useEffect(() => {
    if (page === 'simulator') { document.title = 'Simular locação | PoltroConfort'; setMetaDescription(HOME_META); return }
    if (page === 'model') { const p = products.find(x => x.slug === slug); document.title = p ? `${p.name} | PoltroConfort` : HOME_TITLE; setMetaDescription(HOME_META); return }
    if (page === 'procedure') { const pr = procedures.find(x => x.slug === slug); document.title = pr ? `${pr.title} | PoltroConfort` : HOME_TITLE; setMetaDescription(pr ? pr.meta : HOME_META); return }
    if (page === 'legal') { const lp = legalPages[slug ?? '']; document.title = lp ? `${lp.title} | PoltroConfort` : HOME_TITLE; setMetaDescription(HOME_META); return }
    document.title = HOME_TITLE; setMetaDescription(HOME_META)
  }, [slug, page])
  return (<><Header /><main><PageErrorBoundary key={key}><Suspense fallback={<div className="px-5 pb-24 pt-32 text-center text-navy/70">Carregando…</div>}>{page === 'model' && slug ? <ModelPage key={slug} slug={slug} /> : page === 'simulator' ? <SimulatorPage /> : page === 'procedure' && slug ? <ProcedurePage key={slug} slug={slug} /> : page === 'legal' && slug ? <LegalPage key={slug} slug={slug} /> : <><Hero /><About /><ForWhom /><Catalog /><ServiceAreas /><HowItWorks /><Differentials /><Reviews /><Faq /><FinalCta /></>}</Suspense></PageErrorBoundary></main><Footer /><FloatingWhatsApp /><CookieBanner /></>)
}
