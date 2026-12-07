import { Accessibility, Armchair, ArrowLeft, ArrowRight, ArrowUp, Baby, Bone, Check, Footprints, Heart, Home, Info, Moon, RefreshCw, Ruler, ShieldCheck, Sparkles, Truck, Undo2, Wrench, type LucideIcon } from 'lucide-react'
import Button from '../components/ui/Button'
import { procedures } from '../data/procedures'
import { products } from '../data/products'
import { routes } from '../config/routes'
// Ícones dos benefícios (PR #43): o nome vem de procedures.ts e é mapeado
// aqui para o componente lucide. Só usar nomes presentes neste mapa.
const benefitIcons: Record<string, LucideIcon> = {
  armchair: Armchair,
  arrowUp: ArrowUp,
  home: Home,
  bone: Bone,
  footprints: Footprints,
  refreshCw: RefreshCw,
  baby: Baby,
  heart: Heart,
  moon: Moon,
  accessibility: Accessibility,
  ruler: Ruler,
}
// Faixa "O que está incluído" (PR #43): igual nas 4 páginas, mesmos itens
// da locação — entrega, instalação, orientação, higienização e retirada.
const included: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Truck, title: 'Entrega', text: 'levamos até você' },
  { icon: Wrench, title: 'Instalação', text: 'montamos no lugar' },
  { icon: Info, title: 'Orientação de uso', text: 'ensinamos a usar' },
  { icon: Sparkles, title: 'Higienização', text: 'poltronas higienizadas' },
  { icon: Undo2, title: 'Retirada', text: 'buscamos no fim do período' },
]
export default function ProcedurePage({ slug }: { slug: string }) {
  const p = procedures.find(x => x.slug === slug)
  if (!p) return <section className="px-5 pb-24 pt-32 text-center"><p>Página não encontrada.</p><a href="/#para-quem-e" className="underline">Ver para quem é</a></section>
  return (
    <section className="pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <a href="/#para-quem-e" className="inline-flex items-center gap-2 text-sm text-ink hover:text-navy"><ArrowLeft size={16} />Para quem é</a>
        <h1 data-reveal className="engraved mt-8 max-w-3xl font-display text-4xl md:text-5xl">{p.headline}</h1>
        <p data-reveal="120" className="mt-5 max-w-2xl text-lg leading-relaxed text-navy/80">{p.intro}</p>
        {/* PR #48 (A7): foto mobile no celular. Antes, a página servia a
            foto de 1920 px até no celular (~92 KB a mais por página). O
            padrão é o mesmo do Hero (<picture> + mobileSrc); a ortopedia
            ganhou uma versão mobile própria (ortopedia-mobile.webp). */}
        <div data-reveal="200" className="mt-10 overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(6,28,54,0.28)]"><picture><source media="(min-width: 768px)" srcSet={p.image} /><img src={p.mobileImage} alt={p.imageAlt} loading="lazy" style={{ objectPosition: p.pos }} className="aspect-[16/9] w-full object-cover md:aspect-[21/9]" /></picture></div>
        <h2 data-reveal className="mt-14 font-display text-3xl">{p.benefitsHeading}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {p.benefits.map((b, i) => {
            const Icon = benefitIcons[b.icon] ?? Check
            return (
              <div key={i} data-reveal={i * 100} className="rounded-2xl border border-navy/10 bg-white/70 p-5 shadow-[0_10px_30px_rgba(6,28,54,0.08)]">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gold/15 text-navy"><Icon size={22} aria-hidden /></span>
                <h3 className="mt-4 font-display text-xl">{b.title}</h3>
                <p className="mt-2 text-navy/80">{b.text}</p>
              </div>
            )
          })}
        </div>
        {p.note && (
          <p data-reveal className="mt-6 flex gap-3 rounded-2xl border border-gold/40 bg-gold/10 p-4 text-sm text-navy/80"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-navy" />{p.note}</p>
        )}
        <div data-reveal className="mt-12 rounded-[2rem] bg-navy p-7 text-white shadow-[0_24px_60px_rgba(6,28,54,0.28)] md:p-9">
          <h2 className="font-display text-2xl">O que está incluído</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {included.map((item, i) => (
              <div key={i} className="flex items-start gap-3 lg:flex-col lg:gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold"><item.icon size={20} aria-hidden /></span>
                <span><strong className="block text-sm">{item.title}</strong><span className="block text-sm text-white/70">{item.text}</span></span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 data-reveal className="font-display text-3xl">Qual poltrona escolher</h2>
            <p data-reveal className="mt-3 text-navy/80">A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo. Toque em um modelo para abrir a página dele com fotos e especificações.</p>
            <div data-reveal className="mt-6 grid gap-4 sm:grid-cols-2">
              {products.map(pr => (
                <a key={pr.slug} href={routes.model(pr.slug)} className="group rounded-2xl border border-navy/10 bg-white/70 p-4 shadow-[0_10px_30px_rgba(6,28,54,0.08)] transition hover:border-gold hover:shadow-[0_16px_40px_rgba(6,28,54,0.14)] active:scale-[0.98]">
                  <img src={pr.gallery[0]} alt={`Poltrona ${pr.name}`} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                  <strong className="mt-4 block font-display text-xl">{pr.name}</strong>
                  <span className="mt-1 block text-sm text-navy/70">{pr.description}</span>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">Ver a poltrona {pr.name}<ArrowRight size={16} className="text-navy transition-transform group-hover:translate-x-0.5" /></span>
                </a>
              ))}
            </div>
          </div>
          <aside>
            <div data-reveal className="rounded-[2rem] bg-navy p-7 text-white">
              <h2 className="font-display text-2xl">Simule sua locação</h2>
              <p className="mt-3 text-white/80">Escolha o modelo, o período e o endereço de entrega. O período mínimo é de 7 dias.</p>
              <div className="mt-6"><Button href={routes.simulator}>Simular Minha Locação</Button></div>
            </div>
            <div data-reveal="120" className="mt-8">
              <h2 className="font-display text-2xl">Dúvidas frequentes</h2>
              {p.faq.map((f, i) => (
                <details key={i} className="mt-4 rounded-2xl border border-navy/10 bg-white/60 px-5 py-4">
                  <summary className="cursor-pointer font-semibold">{f.q}</summary>
                  <p className="mt-2 text-navy/80">{f.a}</p>
                </details>
              ))}
            </div>
          </aside>
        </div>
        {/* PR #48 (M5): aviso médico no rodapé das 4 páginas. A isenção já
            existia nos Termos (§9), mas não aparecia aqui — onde a pessoa
            lê os benefícios. A poltrona é apoio ao conforto e à mobilidade,
            não tratamento. */}
        <p data-reveal className="mt-12 text-center text-sm text-navy/60">A poltrona é um apoio ao conforto e à mobilidade durante a recuperação — siga sempre a orientação da sua equipe médica.</p>
      </div>
    </section>
  )
}
