import { CircleCheck } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Eyebrow from '../components/Eyebrow'
import { capsule, products } from '../data/products'

function CategoryCard({ to, title, text, image }) {
  return (
    <Link
      to={to}
      className="flex items-center justify-between gap-4 rounded-2xl border border-kenar bg-linear-to-br from-kart to-isima/15 px-5 py-6 transition hover:-translate-y-0.5 hover:border-vurgu/60"
    >
      <span>
        <span className="block text-2xl font-bold text-baslik">{title}</span>
        <span className="mt-1 block">{text}</span>
      </span>
      <img src={image} alt="" className="w-18 shrink-0" />
    </Link>
  )
}

export default function Home() {
  const cardsRef = useRef(null)

  function scrollToCards() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    cardsRef.current.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
  }

  return (
    <>
      <section className="grid items-center gap-9 lg:-mt-12 lg:grid-cols-2">
        <div className="relative mx-auto aspect-square w-full max-w-145 lg:-mx-7 lg:w-auto">
          <img
            src={capsule.image}
            alt="Cam fanus içinde, üzerinde ışıldayan mantarlar büyüyen meşe kütüğü"
            className="kenar-yumusat size-full"
          />
          <div aria-hidden="true" className="urun-isimasi absolute inset-0 animate-nefes" />
        </div>

        <div>
          <Eyebrow>{capsule.eyebrow}</Eyebrow>
          <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight text-baslik sm:text-[2.75rem]">{capsule.name}</h1>
          <p className="mt-4 text-lg leading-relaxed">{capsule.description}</p>
          <ul className="mt-6 space-y-3 sm:text-lg">
            {capsule.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <CircleCheck aria-hidden="true" strokeWidth={1.75} className="size-5 shrink-0 text-vurgu" />
                {feature}
              </li>
            ))}
          </ul>
          <Button className="mt-7 rounded-full" onClick={scrollToCards}>
            İncele
          </Button>
        </div>
      </section>

      <section ref={cardsRef} aria-label="Ürünler" className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-1">
        {products.map(({ path, card }) => (
          <CategoryCard key={path} to={path} {...card} />
        ))}
      </section>
    </>
  )
}
