import { createContext, useContext, useEffect, useState } from 'react'
import { products } from '../data/products'

const STORAGE_KEY = 'mushglow-sepet'
const CartContext = createContext(null)

// Yalnızca ürün kimliği ve adet saklanır: { kutuk: 2, dubel: 1 }
function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
    const valid = products.filter(({ id }) => Number.isInteger(saved[id]) && saved[id] > 0)
    return Object.fromEntries(valid.map(({ id }) => [id, saved[id]]))
  } catch {
    return {}
  }
}

export function CartProvider({ children }) {
  const [quantities, setQuantities] = useState(readCart)
  const [notice, setNotice] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities))
    } catch {
      // Depolama kapalıysa sepet yalnızca bu oturumda çalışır.
    }
  }, [quantities])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 2500)
    return () => clearTimeout(timer)
  }, [notice])

  const items = products
    .filter(({ id }) => quantities[id])
    .map((product) => ({ product, quantity: quantities[product.id] }))

  const value = {
    items,
    notice,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.quantity * item.product.price, 0),
    addItem(product, quantity) {
      setQuantities((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + quantity }))
      setNotice({ text: `${product.name} sepete eklendi` })
    },
    setQuantity(id, quantity) {
      setQuantities((prev) => ({ ...prev, [id]: Math.max(1, quantity) }))
    },
    removeItem(id) {
      setQuantities(({ [id]: _removed, ...rest }) => rest)
    },
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
