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

// As páginas lazy do App (PR #48) são importadas antes da primeira
// renderização: com os módulos já em cache, nenhum Suspense boundary
// suspende durante a pré-renderização e o HTML sai sem o fallback
// "Carregando…" (nem o template/script de troca do streaming).
let preloaded: Promise<unknown> | null = null
function preloadPages() {
  preloaded ??= Promise.all([
    import('./pages/ModelPage'),
    import('./pages/SimulatorPage'),
    import('./pages/ProcedurePage'),
    import('./pages/LegalPage'),
  ])
  return preloaded
}

// O streaming do React entrega o shell primeiro: mesmo com o conteúdo
// pronto (allReady), o HTML final carrega o fallback "Carregando…" num
// segmento <!--$--><template id="B:N">…<!--/$--> e o conteúdo real num
// <div hidden id="S:N"> no fim, trocados por um script $RC no navegador.
// Para HTML estático de verdade (crawler sem JS, preview do WhatsApp),
// resolvemos a troca aqui: segmento vira o conteúdo, some o div oculto
// e somem os scripts do streaming.
function extractHidden(html: string, id: string): { content: string; start: number; end: number } | null {
  const open = `<div hidden id="S:${id}">`
  const start = html.indexOf(open)
  if (start < 0) return null
  const contentStart = start + open.length
  let depth = 1
  const tagRe = /<div\b[^>]*>|<\/div>/g
  tagRe.lastIndex = contentStart
  let m: RegExpExecArray | null
  while ((m = tagRe.exec(html)) !== null) {
    if (m[0] === '</div>') {
      depth -= 1
      if (depth === 0) return { content: html.slice(contentStart, m.index), start, end: m.index + m[0].length }
    } else {
      depth += 1
    }
  }
  return null
}

function resolveStreamedSuspense(html: string): string {
  let out = html
  // Segmento pendente do streaming: <!--$?--><template id="B:N"></template>
  // seguido do elemento de fallback (sem marcador de fechamento quando o
  // boundary é filho direto, como no <main> do App).
  const segStartRe = /<!--\$\?--><template id="B:(\d+)"><\/template>/
  let guard = 0
  while (guard < 20) {
    guard += 1
    const m = segStartRe.exec(out)
    if (!m) break
    const id = m[1]
    const fallbackStart = m.index + m[0].length
    const openTag = /^<(\w+)\b[^>]*>/.exec(out.slice(fallbackStart))
    if (!openTag) break
    // Fecha o elemento de fallback contando aberturas/fechamentos da tag.
    const tag = openTag[1]
    const tagRe = new RegExp(`<${tag}\\b[^>]*>|</${tag}>`, 'g')
    tagRe.lastIndex = fallbackStart
    let depth = 0
    let fallbackEnd = -1
    let t: RegExpExecArray | null
    while ((t = tagRe.exec(out)) !== null) {
      if (t[0] === `</${tag}>`) {
        depth -= 1
        if (depth === 0) { fallbackEnd = t.index + t[0].length; break }
      } else {
        depth += 1
      }
    }
    if (fallbackEnd < 0) break
    let segmentEnd = fallbackEnd
    if (out.startsWith('<!--/$-->', segmentEnd)) segmentEnd += '<!--/$-->'.length
    const hidden = extractHidden(out, id)
    if (!hidden) break
    // Substitui o segmento pelo conteúdo real e remove o div oculto.
    // O div oculto fica depois do segmento no stream, então removê-lo
    // primeiro não desloca os índices do segmento.
    out = out.slice(0, hidden.start) + out.slice(hidden.end)
    out = out.slice(0, m.index) + hidden.content + out.slice(segmentEnd)
  }
  // Scripts do runtime de streaming ($RC/$RV/$RB) e marcadores restantes.
  out = out.replace(/<script>[^<]*\$(?:RC|RV|RB|RM)\b[\s\S]*?<\/script>/g, '')
  out = out.replace(/<!--\$\??-->/g, '').replace(/<!--\/\$-->/g, '')
  return out
}

export async function render(route: string, home: HomeMeta): Promise<RenderedRoute> {
  // O useRoute lê location.pathname na primeira renderização.
  const g = globalThis as unknown as { location?: { pathname: string; hash: string } }
  if (g.location) {
    g.location.pathname = route
    g.location.hash = ''
  }
  const meta = routeMeta(route, home)
  await preloadPages()
  const errors: unknown[] = []
  const stream = await renderToReadableStream(
    <StrictMode><App /></StrictMode>,
    {
      onError: (err) => {
        // Sem este log, um erro capturado pelo error boundary some e o
        // build só mostra a checagem do prerender.mjs, sem a causa.
        console.error(`prerender: erro de renderização em ${route}:`, err)
        errors.push(err)
      },
    },
  )
  // allReady só resolve quando todos os Suspense boundaries terminaram;
  // ler o stream antes disso pode devolver só o shell, com o fallback.
  await stream.allReady
  const streamed = await new Response(stream).text()
  if (errors.length > 0) throw errors[0]
  return { ...meta, html: resolveStreamedSuspense(streamed) }
}
