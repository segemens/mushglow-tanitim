import { useState } from 'react'

function SizeLabel({ children, className }) {
  return (
    <span className={`absolute rounded-lg border border-kenar bg-kart/90 px-2.5 py-1 text-sm whitespace-nowrap text-baslik/90 ${className}`}>
      {children}
    </span>
  )
}

// Çerçevesiz görselde etiketi ürüne bağlayan çizgi
function LabelLine() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 hidden fill-vurgu/60 stroke-vurgu/60 sm:block">
      <path d="M54 34.9 57.5 31.3H62" fill="none" strokeWidth="0.25" />
      <circle cx="54" cy="34.9" r="0.5" />
    </svg>
  )
}

export default function ProductGallery({ items, sizeLabel, framed }) {
  const [active, setActive] = useState(0)

  return (
    <div>
      <div className={`relative aspect-square ${framed ? 'overflow-hidden rounded-2xl border border-kenar' : 'lg:-mx-7'}`}>
        {items.map(({ image, Drawing, alt }, index) => {
          const isActive = index === active
          // Çerçevesiz galeride ana görsel zemine karışır, diğerleri küçük bir kart olarak durur
          const shape = framed
            ? 'inset-0 size-full'
            : index === 0
              ? 'kenar-yumusat inset-0 size-full'
              : 'inset-[6%] size-[88%] rounded-2xl border border-kenar'
          const props = {
            'aria-hidden': !isActive,
            className: `absolute transition-opacity duration-500 ${shape} ${isActive ? 'opacity-100' : 'opacity-0'}`,
          }
          return Drawing ? (
            <Drawing key={alt} role="img" aria-label={alt} {...props} />
          ) : (
            <img key={alt} src={image} alt={alt} {...props} />
          )
        })}
        {framed ? (
          <SizeLabel className="right-4 bottom-4">{sizeLabel}</SizeLabel>
        ) : (
          <div className={`transition-opacity duration-500 ${active === 0 ? 'opacity-100' : 'opacity-0'}`}>
            <LabelLine />
            <SizeLabel className="top-[14%] right-0 sm:top-[31.3%] sm:right-auto sm:left-[62%] sm:-translate-y-1/2">{sizeLabel}</SizeLabel>
          </div>
        )}
      </div>

      <div className={`mt-5 flex gap-3.5 ${framed ? '' : 'justify-center'}`}>
        {items.map(({ thumb, Drawing, alt }, index) => (
          <button
            key={alt}
            type="button"
            aria-label={alt}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className={`size-23 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
              index === active ? 'border-vurgu shadow-parlak' : 'border-kenar hover:border-vurgu/60'
            }`}
          >
            {Drawing ? <Drawing className="size-full" /> : <img src={thumb} alt="" className="size-full scale-105 object-cover" />}
          </button>
        ))}
      </div>
    </div>
  )
}
