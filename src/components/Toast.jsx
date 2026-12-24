import { CircleCheck } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Toast() {
  const { notice } = useCart()

  return (
    <div role="status" className="pointer-events-none fixed inset-x-5 bottom-6 z-10 flex justify-center">
      {notice && (
        <p className="flex animate-giris items-center gap-3 rounded-xl border border-vurgu/50 bg-kart px-5 py-3 text-baslik shadow-parlak">
          <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-vurgu" />
          {notice.text}
        </p>
      )}
    </div>
  )
}
