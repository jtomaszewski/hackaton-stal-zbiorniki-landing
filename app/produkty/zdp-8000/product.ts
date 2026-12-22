import type { Product } from '@/lib/product'

export const product = {
  sku: 'ZDP-8000',
  title: 'Zbiornik dwupłaszczowy na olej napędowy 8000 l',
  subtitle: 'Naziemny, stal S235JR, dozór UDT',
  category: 'paliwa',
  inStock: false,
  capacityLiters: 8000,
  material: 'S235JR',
  certifications: ['UDT'],
  dimensionsMm: null,
  priceNetPln: 24570,
  vatRate: 23,
  shape: 'vertical',
} satisfies Product
