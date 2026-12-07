import { StrictMode } from 'react'
import { renderToReadableStream } from 'react-dom/server'
import App from './App'
import { products } from './data/products'
import { procedures } from './data/procedures'
import { legalPages } from './data/legal'
import { SITE_URL } from './config/routes'

// Entrada de pré-renderização (SEO): renderiza o App no Node, sem
// navegador, para gerar o HTML estático de cada rota em dist/<rota>/.
// Não é importada pelo cliente — main.tsx continua sendo a entrada do
// navegador — e não muda o comportamento do SPA: depois que o JS carrega,
// o React remonta o app por cima do HTML pré-renderizado, como hoje.
//
// O script scripts/prerender.mjs define os stubs mínimos de navegador
// (location, document, localStorage, sessionStorage) ANTES de importar
// este módulo, porque o App lê document.title e location.pathname no
// escopo do módulo e na primeira renderização. As páginas lazy (PR #48)
// resolvem aqui porque renderToReadableStream aguarda os Suspense
// boundaries — com renderToString, elas sairiam como "Carregando…".

export interface HomeMeta {
  title: string
  description: string
}

export interface RenderedRoute {
  html: string
  title: string
  description: string
  canonical: string
  // Trecho que precisa aparecer no HTML renderizado (verificação do build).
  expect: string
}

function routeMeta(route: string, home: HomeMeta): Omit<RenderedRoute, 'html'> {
  // Mesma regra do useEffect de meta do App.tsx — título e descrição por
  // rota, sem duplicar os textos (vêm dos dados e do index.html).
  if (route === '/simular') {
    return { title: 'Simular locação | PoltroConfort', description: home.description, canonical: `${SITE_URL}/simular`, expect: 'Simule sua locação' }
  }
  if (route.startsWith('/poltronas/')) {
    const p = products.find((x) => x.slug === route.split('/')[2])
    return {
      title: p ? `${p.name} | PoltroConfort` : home.title,
      description: home.description,
      canonical: `${SITE_URL}${route}`,
      expect: p ? p.name : 'Poltronas',
    }
  }
  if (route.startsWith('/para-quem/')) {
    const pr = procedures.find((x) => x.slug === route.split('/')[2])
    return {
      title: pr ? `${pr.title} | PoltroConfort` : home.title,
      description: pr ? pr.meta : home.description,
      canonical: `${SITE_URL}${route}`,
      expect: pr ? pr.headline : 'Para quem é',
    }
  }
  if (route === '/privacidade' || route === '/termos' || route === '/cancelamento') {
    const lp = legalPages[route.slice(1)]
    return {
      title: lp ? `${lp.title} | PoltroConfort` : home.title,
      description: home.description,
      canonical: `${SITE_URL}${route}`,
      expect: lp ? lp.title : 'PoltroConfort',
    }
  }
  return { title: home.title, description: home.description, canonical: `${SITE_URL}/`, expect: 'Mais conforto e praticidade durante sua recuperação.' }
}

export async function render(route: string, home: HomeMeta): Promise<RenderedRoute> {
  // O useRoute lê location.pathname na primeira renderização.
  const g = globalThis as unknown as { location?: { pathname: string; hash: string } }
  if (g.location) {
    g.location.pathname = route
    g.location.hash = ''
  }
  const meta = routeMeta(route, home)
  const errors: unknown[] = []
  const stream = await renderToReadableStream(
    <StrictMode><App /></StrictMode>,
    { onError: (err) => { errors.push(err) } },
  )
  // Ler o stream até o fim aguarda todos os Suspense boundaries (as
  // páginas lazy) — sem isso o HTML sairia com o fallback.
  const html = await new Response(stream).text()
  if (errors.length > 0) throw errors[0]
  return { ...meta, html }
}
