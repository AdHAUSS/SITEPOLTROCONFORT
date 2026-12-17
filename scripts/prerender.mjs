// Pré-renderização (SEO): gera dist/<rota>/index.html com o HTML real de
// cada rota, para o Google indexar sem depender do fallback 404.html.
// Roda no `npm run build`, depois do `vite build` do cliente, e não muda
// o comportamento do SPA: depois que o JS carrega, o React remonta o app
// por cima do HTML pré-renderizado, como hoje.
//
// Como funciona:
//   1. `vite build --ssr` compila src/entry-server.tsx (que renderiza o
//      App com renderToReadableStream — as páginas lazy resolvem porque
//      o stream aguarda os Suspense boundaries).
//   2. Para cada rota, o HTML renderizado é injetado no <div id="root">
//      do dist/index.html, com título, descrição, canonical e og:* da
//      rota, e os caminhos de assets/imagens são reescritos de forma
//      relativa à profundidade da rota (o base do Vite é './', então
//      ./assets/... só vale na raiz).
//   3. As rotas /poltronas/<slug>/reserva NÃO são pré-renderizadas
//      (formulário interativo, fora do sitemap) — continuam no 404.html.
//
// Se qualquer rota renderizar o fallback do Suspense ("Carregando…"), a
// mensagem do error boundary ou não trouxer o conteúdo esperado, o build
// falha — a falha aparece no deploy, não no ar.
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrOut = join(root, 'dist-ssr')

// Rotas do sitemap (public/sitemap.xml). Sem /reserva: é formulário.
const ROUTES = [
  '/',
 '/simular',
  '/poltronas/compacto', '/poltronas/medio', '/poltronas/grande', '/poltronas/extra-grande',
  '/para-quem/pos-operatorio', '/para-quem/ortopedia', '/para-quem/pos-parto', '/para-quem/idosos',
  '/privacidade', '/termos', '/cancelamento',
]

function escapeAttr(s) {
  return s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
function escapeText(s) {
  return s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

// Stubs mínimos de navegador: o App lê document.title e location.pathname
// no escopo do módulo e na primeira renderização. Precisam existir ANTES
// de importar o bundle SSR (o Node não tem location/document).
// O window NÃO é definido de propósito: `typeof window === 'undefined'`
// é como o código detecta o servidor (ex.: a contagem da Reviews.tsx).
globalThis.location = { pathname: '/', hash: '', search: '' }
globalThis.document = {
  title: '',
  querySelector: () => null,
  createElement: () => ({ setAttribute() {} }),
  head: { appendChild() {} },
  documentElement: { classList: { add() {} } },
  getElementById: () => null,
  addEventListener() {},
  removeEventListener() {},
  body: {},
  cookie: '',
}
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} }
globalThis.sessionStorage = { getItem: () => null, setItem() {}, removeItem() {} }

// 1. Compila o bundle SSR (não vai para o dist; é apagado no fim).
rmSync(ssrOut, { recursive: true, force: true })
execSync('npx vite build --ssr src/entry-server.tsx --outDir dist-ssr', { cwd: root, stdio: 'inherit' })

// 2. Template: o index.html do build do cliente, com título e descrição
//    da home — a fonte da verdade continua sendo o index.html.
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const homeTitle = template.match(/<title>([^<]*)<\/title>/)?.[1]
const homeDescription = template.match(/<meta name="description" content="([^"]*)"\s*\/?>/)?.[1]
if (!homeTitle || !homeDescription) throw new Error('prerender: não achei título/descrição no dist/index.html')

const { render } = await import(new URL('../dist-ssr/entry-server.js', import.meta.url))

for (const route of ROUTES) {
  const { html, title, description, canonical, expect } = await render(route, { title: homeTitle, description: homeDescription })
  const bad = html.includes('Carregando…')
    ? 'Carregando…'
    : html.includes('Não foi possível carregar esta página.')
      ? 'Não foi possível carregar esta página.'
      : null
  if (bad) {
    // Diagnóstico no log do CI: sem o trecho ao redor, a falha não diz
    // se foi fallback do Suspense, error boundary ou resíduo do streaming.
    const i = html.indexOf(bad)
    console.error(`prerender: diagnóstico ${route}: html com ${html.length} bytes; trecho: ${JSON.stringify(html.slice(Math.max(0, i - 300), i + 300))}`)
    throw new Error(`prerender: ${route} renderizou o fallback/erro do Suspense`)
  }
  if (!html.includes(expect)) {
    throw new Error(`prerender: ${route} não contém o conteúdo esperado (${JSON.stringify(expect)})`)
  }
  const depth = route === '/' ? 0 : route.split('/').filter(Boolean).length
  const rel = depth === 0 ? './' : '../'.repeat(depth)
  // Fora da home, o preload do banner do hero é peso morto (a imagem nem
  // está na página) — e o caminho relativo não valeria na sub-rota.
  // Precisa sair do TEMPLATE, antes de injetar o HTML da rota: o HTML
  // renderizado é uma linha só e pode conter rel="preload" (o React emite
  // preload das imagens da página) — filtrar linhas depois da injeção
  // apagava a página inteira.
  const baseTemplate = route === '/'
    ? template
    : template.split('\n').filter((l) => !l.includes('rel="preload"')).join('\n')
  let page = baseTemplate
    // Sem o reveal-ready, o conteúdo pré-renderizado nasceria visível e
    // sumiria quando o JS montasse o app (o useReveal esconde os
    // [data-reveal] até revelar) — um piscar a cada carga. Com a classe
    // já no HTML, a primeira pintura é igual à de hoje.
    .replace('<html lang="pt-BR">', '<html lang="pt-BR" class="reveal-ready">')
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeText(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${escapeAttr(description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${escapeAttr(title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${escapeAttr(description)}" />`)
    // Função no replace: com string, sequências $&/$' dentro do HTML
    // (preços, textos) seriam interpretadas como padrões de substituição.
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
    // Caminhos relativos à profundidade da rota (base './' do Vite):
    // ./assets e /assets (logo importado) e /images (u() com appRoot '/').
    .replaceAll('./assets/', `${rel}assets/`)
    .replaceAll('"/assets/', `"${rel}assets/`)
    .replaceAll('"/images/', `"${rel}images/`)
    // O favicon é /favicon.svg no template (raiz) — no GitHub Pages ele
    // cai no 404; relativo, funciona nos dois endereços.
    .replaceAll('"/favicon.svg"', `"${rel}favicon.svg"`)
  // O replace do String não avisa quando não casa: confirmar que o
  // template foi mesmo preenchido, senão o build falha aqui.
  if (!page.includes(`<title>${escapeText(title)}</title>`)) throw new Error(`prerender: ${route} não aplicou o título no template`)
  if (!page.includes(`href="${canonical}"`)) throw new Error(`prerender: ${route} não aplicou o canonical no template`)
  if (!page.includes('<div id="root">') || page.length <= template.length) {
    console.error(`prerender: diagnóstico ${route}: page ${page.length} bytes, template ${template.length} bytes, html ${html.length} bytes, root presente: ${page.includes('<div id="root">')}`)
    throw new Error(`prerender: ${route} não injetou o HTML no #root`)
  }
  const outDir = join(dist, ...route.split('/').filter(Boolean))
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), page)
  console.log(`prerender: ${route} -> ${join(outDir, 'index.html')} (${page.length} bytes)`)
}

rmSync(ssrOut, { recursive: true, force: true })
console.log(`prerender: ${ROUTES.length} rotas geradas em dist/`)
