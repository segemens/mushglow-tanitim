import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import QuantitySelector from '../components/QuantitySelector'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'

function CartItem({ product, quantity }) {
  const { setQuantity, removeItem } = useCart()

  return (
    <li className="flex flex-wrap items-center gap-4 rounded-2xl border border-kenar bg-kart/60 p-4">
      <img src={product.gallery[0].image} alt="" className="size-22 rounded-xl border border-kenar object-cover" />
      <div className="min-w-0 flex-1 basis-40">
        <Link to={product.path} className="font-semibold text-baslik transition-colors hover:text-vurgu sm:text-lg">
          {product.name}
        </Link>
        <p className="mt-1">{formatPrice(product.price)}</p>
      </div>
      <div className="flex items-center gap-3">
        <QuantitySelector value={quantity} onChange={(value) => setQuantity(product.id, value)} />
        <button
          type="button"
          aria-label={`${product.name} ürününü sil`}
          onClick={() => removeItem(product.id)}
          className="flex size-11 cursor-pointer items-center justify-center rounded-xl transition-colors hover:text-vurgu"
        >
          <Trash2 className="size-5" />
        </button>
      </div>
    </li>
  )
}

function EmptyCart() {
  return (
    <div className="rounded-2xl border border-kenar bg-kart/60 px-6 py-14 text-center">
      <p className="mb-6 text-lg">Sepetin şu an boş.</p>
      <Button to="/">Ürünlere Dön</Button>
    </div>
  )
}

export default function Cart() {
  const { items, count, total } = useCart()
  const [showMessage, setShowMessage] = useState(false)

  return (
    <>
      <h1 className="mb-7 text-3xl font-bold text-baslik sm:text-[2.6rem]">Sepet</h1>
      {items.length === 0 ? (
        <EmptyCart />
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
          <ul className="space-y-4">
            {items.map((item) => (
              <CartItem key={item.product.id} {...item} />
            ))}
          </ul>
          <section aria-label="Sipariş özeti" className="rounded-2xl border border-kenar bg-linear-to-br from-kart to-isima/20 p-5">
            <p className="flex justify-between">
              Ürün adedi <span className="text-baslik">{count}</span>
            </p>
            <p className="mt-3 mb-5 flex items-baseline justify-between border-t border-kenar pt-4 text-lg">
              Toplam <span className="text-2xl font-bold text-vurgu">{formatPrice(total)}</span>
            </p>
            <Button className="w-full rounded-xl" onClick={() => setShowMessage(true)}>
              Siparişi Tamamla
            </Button>
            <p role="status" className="text-center text-sm text-baslik">
              {showMessage && <span className="mt-4 block">Bu bir tanıtım sitesidir, sipariş alınmaz.</span>}
            </p>
          </section>
        </div>
      )}
    </>
  )
}
