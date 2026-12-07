import { ArrowLeft } from 'lucide-react'
import ReservePanel from '../components/reserve/ReservePanel'
import { products } from '../data/products'
export default function SimulatorPage() {
  return (
    <section className="pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <a href="/" className="inline-flex items-center gap-2 text-sm text-ink hover:text-navy"><ArrowLeft size={16} />Voltar ao início</a>
        <h1 data-reveal className="engraved mt-8 font-display text-4xl md:text-5xl">Simule sua locação</h1>
        <p data-reveal="120" className="mt-4 max-w-xl text-lg text-navy/80">Escolha a poltrona, o período, o endereço de entrega e a forma de pagamento. O valor depende do período — igual para todas as poltronas.</p>
        <div id="reserva" className="mt-10"><ReservePanel models={products} title="Simulação de locação" /></div>
      </div>
    </section>
  )
}
