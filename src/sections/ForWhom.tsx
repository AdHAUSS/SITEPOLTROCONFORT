import { HeartPulse, Bone, Baby, Accessibility, ArrowRight } from 'lucide-react'
import Section, { H2 } from '../components/ui/Section'
import Button from '../components/ui/Button'
import { routes } from '../config/routes'
// Para quem é (PR #11): substitui o Spotlight, que repetia o texto da
// seção Sobre e tinha imagem placeholder. Posição: depois de Sobre e
// antes do Catálogo — primeiro a pessoa se reconhece num caso de uso,
// depois vê os modelos. A diferença entre os modelos é o tamanho.
// Saiba mais (PR #14): cada card liga para a sua página de procedimento
// (/para-quem/<slug>), com título, texto e FAQ próprios.
const items = [
  { i: HeartPulse, t: 'Pós-operatório e cirurgia plástica', d: 'Recuperação em casa com apoio para levantar e sentar sem forçar o corpo, e conforto para descansar.', slug: 'pos-operatorio' },
  { i: Bone, t: 'Ortopedia — quadril, joelho e coluna', d: 'Apoio para sentar e levantar depois de cirurgia ou lesão, sem esforço nas articulações.', slug: 'ortopedia' },
  { i: Baby, t: 'Pós-parto e amamentação', d: 'Um lugar confortável para descansar, amamentar e ficar pertinho do bebê, com apoio para as pernas e as costas.', slug: 'pos-parto' },
  { i: Accessibility, t: 'Idosos e mobilidade reduzida', d: 'Mais autonomia no dia a dia: o sistema LIFT ajuda a levantar e sentar com segurança.', slug: 'idosos' },
]
export default function ForWhom() {
  return (
    <Section id="para-quem-e">
      <div className="mx-auto max-w-3xl text-center"><H2>Para quem é a PoltroConfort?</H2>
        <p data-reveal className="mt-6 text-lg leading-relaxed text-navy/80">Se você está em um desses momentos, a poltrona foi feita para você.</p>
      </div>
      <ul className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map(({ i: I, t, d, slug }, idx) => (
          <li key={t} data-reveal={idx * 100} className="flex h-full min-h-[180px] flex-col rounded-[2rem] bg-white p-6 shadow-[0_16px_32px_rgba(6,28,54,.08)]">
            <I size={28} className="text-gold" />
            <strong className="mt-4 block text-lg leading-snug">{t}</strong>
            <span className="mt-2 block text-navy/80">{d}</span>
            <a href={routes.procedure(slug)} className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-navy transition hover:text-gold">Saiba mais<ArrowRight size={16} /></a>
          </li>
        ))}
      </ul>
      <p data-reveal className="mt-8 text-center text-navy/80">A diferença entre os modelos é o tamanho — escolha o que cabe no seu espaço e no seu corpo.</p>
      <div data-reveal className="mt-6 text-center"><Button href={routes.simulator}>Simular Minha Locação</Button></div>
    </Section>
  )
}
