import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Ürün' },
  { to: '/kutukler', label: 'Kütükler' },
  { to: '/dubeller', label: 'Dübeller' },
  { to: '/sepet', label: 'Sepet' },
]

function Logo() {
  return (
    <Link to="/" aria-label="MUSHGLOW ana sayfa" className="relative text-2xl tracking-[0.25em] text-baslik md:text-3xl">
      MUSHGLOW
      <span className="absolute -top-0.5 -right-1 size-2 rounded-full bg-vurgu shadow-nokta" />
    </Link>
  )
}

export default function Navbar() {
  const { count } = useCart()

  return (
    <header className="border-b border-kenar bg-kart/30">
      <div className="mx-auto flex max-w-280 flex-col items-center px-5 pt-4 sm:h-20 sm:flex-row sm:justify-between sm:pt-0">
        <Logo />
        <nav aria-label="Ana menü" className="flex h-12 sm:-mr-3.5 sm:h-full">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `relative -mb-px flex items-center gap-1.5 border-b-2 px-3 transition-colors sm:px-3.5 sm:text-lg ${
                  isActive ? 'link-isimasi border-vurgu text-vurgu' : 'border-transparent hover:text-baslik'
                }`
              }
            >
              {label}
              {to === '/sepet' && count > 0 && (
                <span
                  aria-label={`${count} ürün`}
                  className="min-w-5 rounded-full bg-vurgu px-1.5 text-center text-xs leading-5 font-semibold text-zemin"
                >
                  {count}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
