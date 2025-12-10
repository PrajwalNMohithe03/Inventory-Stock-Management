import { useNavigate, useParams } from 'react-router-dom'
import { useProducts } from '../contexts/ProductContext'
import { ProductForm } from '../components/products/ProductForm'

export const UpdateProduct = () => {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { getProduct, updateProduct } = useProducts()
  const product = getProduct(productId)

  if (!product) {
    return (
      <div className="rounded-3xl border border-dashed border-rose-200 bg-rose-50/60 p-6 text-center text-rose-600">
        Product not found.
      </div>
    )
  }

  const handleSubmit = (values) => {
    updateProduct(productId, values)
    navigate('/products')
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Update product</h2>
        <p className="text-sm text-slate-500">Edit details or upload a new product image.</p>
      </div>
      <ProductForm initialValues={product} onSubmit={handleSubmit} submitLabel="Update product" />
    </section>
  )
}

