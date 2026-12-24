import { Link } from 'react-router-dom'

// "to" verilirse link, verilmezse buton olur.
export default function Button({ to, className = 'rounded-xl', ...props }) {
  const Tag = to ? Link : 'button'
  return (
    <Tag
      {...(to ? { to } : { type: 'button' })}
      className={`inline-flex h-12 cursor-pointer items-center justify-center bg-vurgu px-7 text-lg font-semibold text-zemin shadow-parlak transition hover:shadow-parlak-guclu hover:brightness-105 ${className}`}
      {...props}
    />
  )
}
