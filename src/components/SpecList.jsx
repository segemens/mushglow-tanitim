export default function SpecList({ items, className = 'space-y-2.5' }) {
  return (
    <ul className={className}>
      {items.map(({ icon: Icon, label, value }) => (
        <li key={label} className="flex gap-3">
          <Icon aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-5 shrink-0 text-vurgu" />
          <span>
            <strong className="font-semibold text-baslik">{label}:</strong> {value}
          </span>
        </li>
      ))}
    </ul>
  )
}
