import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProductPage from './components/ProductPage'
import Toast from './components/Toast'
import { dowels, logs } from './data/products'
import Cart from './pages/Cart'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

const titles = {
  '/': 'MUSHGLOW | Biyolüminesans Kapsül',
  '/kutukler': 'Kütükler | MUSHGLOW',
  '/dubeller': 'Dübeller | MUSHGLOW',
  '/sepet': 'Sepet | MUSHGLOW',
}

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = titles[pathname] ?? 'Sayfa bulunamadı | MUSHGLOW'
  }, [pathname])

  return (
    <div className="relative isolate flex min-h-dvh flex-col bg-zemin font-sans text-metin antialiased">
      <div aria-hidden="true" className="sayfa-isimasi pointer-events-none absolute inset-0 -z-10" />
      <Navbar />
      {/* key: her sayfa geçişinde giriş animasyonu yeniden oynar */}
      <main key={pathname} className="mx-auto w-full max-w-280 flex-1 animate-giris px-5 py-8 md:py-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kutukler" element={<ProductPage product={logs} />} />
          <Route path="/dubeller" element={<ProductPage product={dowels} />} />
          <Route path="/sepet" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Toast />
    </div>
  )
}
