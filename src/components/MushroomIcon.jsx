import { createLucideIcon } from 'lucide-react'

// lucide-react'te mantar ikonu olmadığı için aynı çizgi stilinde tanımlandı.
export default createLucideIcon('mushroom', [
  ['path', { d: 'M3 12a9 9 0 0 1 18 0c0 1.5-1 2-2 2H5c-1 0-2-.5-2-2Z', key: 'sapka' }],
  ['path', { d: 'M9.5 14v5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-5', key: 'sap' }],
  ['path', { d: 'M8.5 9.5h.01M13 7.5h.01M16 10.5h.01', key: 'benek' }],
])
