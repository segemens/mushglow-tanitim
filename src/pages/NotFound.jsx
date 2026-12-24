import Button from '../components/Button'

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="mb-6 text-3xl font-bold text-baslik">Sayfa bulunamadı</h1>
      <Button to="/">Ana Sayfaya Dön</Button>
    </div>
  )
}
