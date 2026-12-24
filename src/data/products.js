import {
  Clock, Database, Layers, MoveDiagonal, Package, Refrigerator, Ruler, Sun, Truck, Wrench,
} from 'lucide-react'
import capsuleImage from '../assets/kapsul.webp'
import dowelDrawing from '../assets/dubel-cizim.webp'
import dowelThumb1 from '../assets/dubel-kucuk-1.webp'
import dowelThumb2 from '../assets/dubel-kucuk-2.webp'
import dowelMycelium from '../assets/dubel-misel.webp'
import dowelMain from '../assets/dubel.webp'
import logBottom from '../assets/kutuk-alt.webp'
import logDrawing from '../assets/kutuk-cizim.webp'
import logThumb1 from '../assets/kutuk-kucuk-1.webp'
import logThumb2 from '../assets/kutuk-kucuk-2.webp'
import logThumb3 from '../assets/kutuk-kucuk-3.webp'
import logTop from '../assets/kutuk-ust.webp'
import logMain from '../assets/kutuk.webp'
import DowelDiagram from '../components/DowelDiagram'
import MushroomIcon from '../components/MushroomIcon'

export const capsule = {
  eyebrow: 'YENİ NESİL BİYO-TASARIM',
  name: 'MUSHGLOW Biyolüminesans Kapsül',
  description: 'Doğal meşe kütüğünde yaşayan, otonom mikro-iklimli gece aydınlatması.',
  features: ['SPD Akıllı Karartma Camı', 'Ultrasonik Soğuk Buhar', 'Otomatik PTC Isıtıcı'],
  image: capsuleImage,
}

export const logs = {
  id: 'kutuk',
  path: '/kutukler',
  eyebrow: 'YEDEK PARÇA / BİYO-KARTUŞ',
  name: 'Yenilenebilir Meşe Biyo-Kütük',
  price: 320,
  priceColor: 'text-vurgu',
  description:
    'Ağulu Mantar (Omphalotus olearius) için özel pastörize edilmiş, önceden delinmiş ve sterilize edilmiş doğal meşe kütüğü.',
  card: { title: 'Kütükler', text: 'Yenilenebilir Biyo-Kütük Kartuşları', image: logDrawing },
  sizeLabel: 'Ø90 mm × 180 mm',
  framed: true,
  gallery: [
    { image: logMain, thumb: logThumb1, alt: 'Delinmiş meşe kütüğü, genel görünüm' },
    { image: logTop, thumb: logThumb2, alt: 'Kütüğün üst kesiti ve yıllık halkaları' },
    { image: logBottom, thumb: logThumb3, alt: 'Kütüğün alt kısmı ve kaidesi' },
  ],
  specs: [
    { icon: MoveDiagonal, label: 'Ölçüler', value: 'Ø90 mm Çap × 180 mm Boy' },
    { icon: Layers, label: 'Malzeme', value: 'Taze Kesim Doğal Meşe Ağacı (Quercus)' },
    { icon: Wrench, label: 'Hazırlık', value: 'Pastörize, Delinmiş (Ø8.5 mm × 35 mm)' },
    { icon: Clock, label: 'Kullanım Ömrü', value: '1.5 – 2 Yıl (Çoklu Mantar Dalgası)' },
  ],
  info: [
    { icon: Truck, label: 'Kargo', value: 'Aynı Gün Ücretsiz Kargo' },
    { icon: Package, label: 'Paket İçeriği', value: '1 adet Meşe Kütüğü, Doğal Balmumu' },
    { icon: Truck, label: 'Teslimat', value: '1-3 İş Gününde Kapınızda' },
  ],
}

export const dowels = {
  id: 'dubel',
  path: '/dubeller',
  eyebrow: 'BİYO-AŞI KİTİ / MİSEL DÜBELLERİ',
  name: 'Aşılanmış Mantar Dübelleri',
  subtitle: 'Omphalotus olearius (Ağulu Mantar) Miseli',
  price: 140,
  priceColor: 'text-baslik',
  priceNote: '(10 Adet Paket)',
  description:
    'Kütüğün odun dokusuna hızla yerleşen, laboratuvar ortamında aşılanmış canlı Ağulu Mantar (Omphalotus olearius) kök miseli taşıyan ahşap dübeller.',
  card: { title: 'Dübeller', text: 'Aşılanmış Mantar Dübelleri', image: dowelDrawing },
  sizeLabel: 'Ø8 mm × 25 mm | 10 Adet',
  framed: false,
  gallery: [
    { image: dowelMain, thumb: dowelThumb1, alt: 'Cam kapta misel sarılı ahşap dübeller' },
    { image: dowelMycelium, thumb: dowelThumb2, alt: 'Dübellerin üzerindeki miselin yakın görünümü' },
    { Drawing: DowelDiagram, alt: 'Dübelin kütükteki deliğe yerleştirilme şeması' },
  ],
  specs: [
    { icon: MushroomIcon, label: 'Tür', value: 'Ağulu Mantar / Omphalotus olearius' },
    { icon: Sun, label: 'Misel Türü', value: 'Biyolüminesans Canlı Kök Miseli' },
    { icon: Ruler, label: 'Ölçüler', value: 'Ø8 mm × 25 mm Ahşap Dübel' },
    { icon: Database, label: 'Miktar', value: '10 Adet (Tek Kütük İçin Tam Set)' },
    { icon: Refrigerator, label: 'Saklama', value: 'Buzdolabında (+4°C) 3 Aya Kadar' },
  ],
  warning: 'Zehirlidir, yenmez. Çocuklardan ve evcil hayvanlardan uzak tutun.',
  info: [
    { icon: Truck, label: 'Kargo', value: 'Aynı Gün Isı Koruyucu Ambalajlı Kargo' },
    { icon: Package, label: 'Paket İçeriği', value: '10 Adet Aşı Dübeli, Doğal Balmumu' },
    { icon: Truck, label: 'Teslimat', value: '1-2 İş Günü (Canlı Misel Koruma)' },
  ],
}

export const products = [logs, dowels]

export const formatPrice = (amount) => `${amount.toLocaleString('tr-TR')} TL`
