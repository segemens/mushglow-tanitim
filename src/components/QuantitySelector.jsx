import { Minus, Plus } from 'lucide-react'

function StepButton({ icon: Icon, ...props }) {
  return (
    <button
      type="button"
      className="flex h-full w-11 cursor-pointer items-center justify-center transition-colors hover:text-vurgu disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-metin"
      {...props}
    >
      <Icon className="size-4.5" />
    </button>
  )
}

export default function QuantitySelector({ value, onChange }) {
  return (
    <div role="group" aria-label="Adet" className="flex h-12 w-33 shrink-0 items-center justify-between rounded-xl border border-kenar bg-kart/60">
      <StepButton icon={Minus} aria-label="Adedi azalt" disabled={value <= 1} onClick={() => onChange(value - 1)} />
      <span aria-live="polite" className="text-lg text-baslik">{value}</span>
      <StepButton icon={Plus} aria-label="Adedi artır" onClick={() => onChange(value + 1)} />
    </div>
  )
}
