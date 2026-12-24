import SpecList from './SpecList'

export default function InfoBox({ items }) {
  return (
    <div className="rounded-2xl border border-kenar bg-linear-to-br from-kart to-isima/20 px-4 py-4.5">
      <SpecList items={items} className="space-y-2" />
    </div>
  )
}
