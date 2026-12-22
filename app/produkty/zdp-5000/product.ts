import type { Product } from '@/lib/product'

export const product = {
  sku: 'ZDP-5000',
  title: 'Zbiornik dwupłaszczowy na olej napędowy 5500 l',
  subtitle: 'Naziemny, stal S235JR, dozór UDT',
  category: 'paliwa',
  inStock: true,
  capacityLiters: 5500,
  material: 'S235JR',
  certifications: ['UDT'],
  dimensionsMm: { width: 5000, height: 1250, depth: 1250 },
  weightKg: 980,
  priceNetPln: 18900,
  vatRate: 23,
  shape: 'horizontal',
  photo: '/photos/zbiornik-dwuplaszczowy.webp',
} satisfies Product
