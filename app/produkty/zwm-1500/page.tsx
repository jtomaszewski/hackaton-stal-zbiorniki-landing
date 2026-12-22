import { ProductPage, productMetadata } from '@/components/product-page'
import { product } from './product'

export const metadata = productMetadata(product)

export default function Page() {
  return (
    <ProductPage product={product}>
      <p>Mobilny zbiornik na wodę pitną o pojemności 1500 l ze stali nierdzewnej 1.4301, z atestem PZH. Gotowy do wysyłki od ręki.</p>
    </ProductPage>
  )
}
