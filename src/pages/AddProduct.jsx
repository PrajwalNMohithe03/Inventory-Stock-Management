import { useNavigate } from 'react-router-dom'
import { ProductForm } from '../components/products/ProductForm'
import { useProducts } from '../contexts/ProductContext'

export const AddProduct = () => {
  const navigate = useNavigate()
  const { addProduct } = useProducts()

  const handleSubmit = (values) => {
    addProduct(values)
    navigate('/products')
  }

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Add product</h2>
        <p className="text-sm text-slate-500">
          Upload details, pricing, quantity, and preview the image before saving.
        </p>
      </div>
      <ProductForm onSubmit={handleSubmit} submitLabel="Save product" />
    </section>
  )
}

/*import {useNavigate}from 'react-router-dom';
  import {productform} from '../components/products/productForm';
  import { useProducts } from '../contexts/Productcontext';

  export const AddProduct = () => {
    const navigate = useNavigate()
    const  { addProduct } = useProducts()
    
    const handelSubmit = ( values )=> {
      addProduct( values) 
      navigate('/products')
}

      return(
      <section className="space-y-6">
      <div>
      <h2 className= "text-2xl font-semibold text-slate-900">Add product<h2>
      <p className ="text-sm text-slate-500">
      uplode details, pricing,quantity, and preview the image before saving.
      </p>
      </div>
      <productionForm onSubmit={handelSubmit} submitLabel="Save product"/>
      </selection>
)
}*/