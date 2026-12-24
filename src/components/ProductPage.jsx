import { TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import Button from './Button'
import Eyebrow from './Eyebrow'
import InfoBox from './InfoBox'
import ProductGallery from './ProductGallery'
import QuantitySelector from './QuantitySelector'
import SpecList from './SpecList'

export default function ProductPage({ product }) {
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  return (
    <div className="grid items-center gap-9 lg:grid-cols-2">
      <ProductGallery items={product.gallery} sizeLabel={product.sizeLabel} framed={product.framed} />

      <div>
        <Eyebrow>{product.eyebrow}</Eyebrow>
        <h1 className="mt-3 text-3xl leading-tight font-bold tracking-tight text-baslik sm:text-[2.5rem]">
          {/* Bölünmez tire: "Biyo-Kütük" satır sonunda ayrılmasın */}
          {product.name.replace('-', '\u2011')}
        </h1>
        {product.subtitle && <p className="mt-1 text-lg italic">{product.subtitle}</p>}
        <p className="mt-3.5 flex flex-wrap items-baseline gap-x-2">
          <span className={`text-3xl font-bold ${product.priceColor}`}>{formatPrice(product.price)}</span>
          {product.priceNote && <span className="text-lg">{product.priceNote}</span>}
        </p>
        <p className="mt-4 mb-5 leading-relaxed sm:text-[1.0625rem]">{product.description}</p>

        <SpecList items={product.specs} />

        {product.warning && (
          <p className="mt-4 flex gap-2 text-sm text-uyari">
            <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {product.warning}
          </p>
        )}

        <div className="mt-6 mb-7 flex gap-4">
          <QuantitySelector value={quantity} onChange={setQuantity} />
          <Button className="flex-1 rounded-xl" onClick={() => addItem(product, quantity)}>
            Sepete Ekle
          </Button>
        </div>

        <InfoBox items={product.info} />
      </div>
    </div>
  )
}
