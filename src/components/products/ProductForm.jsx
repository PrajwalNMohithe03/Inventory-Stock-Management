import { useState } from 'react'
import { motion } from 'framer-motion'

const fieldBase =
  'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 shadow-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100'

export const ProductForm = ({ initialValues, onSubmit, submitLabel = 'Save Product' }) => {
  const [formValues, setFormValues] = useState({
    name: '',
    brand: '',
    category: '',
    price: '',
    quantity: '',
    description: '',
    image: '',
    ...initialValues,
  })
  const [preview, setPreview] = useState(initialValues?.image ?? '')

  const handleChange = (event) => {
    const { name, value, files } = event.target

    if (name === 'image' && files && files[0]) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target.result)
        setFormValues((prev) => ({ ...prev, image: e.target.result }))
      }
      reader.readAsDataURL(files[0])
    } else {
      setFormValues((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(formValues)
  }

  return (
    <motion.form
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-3xl p-6 shadow-card"
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="text-sm font-semibold text-slate-600">Product Name</label>
          <input
            className={fieldBase}
            name="name"
            value={formValues.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-600">Brand</label>
          <input
            className={fieldBase}
            name="brand"
            value={formValues.brand}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-600">Category</label>
          <input
            className={fieldBase}
            name="category"
            value={formValues.category}
            onChange={handleChange}
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-slate-600">Price</label>
            <input
              type="number"
              step="0.01"
              className={fieldBase}
              name="price"
              value={formValues.price}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-600">Quantity</label>
            <input
              type="number"
              className={fieldBase}
              name="quantity"
              value={formValues.quantity}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-slate-600">Description</label>
          <textarea
            rows={3}
            className={fieldBase}
            name="description"
            value={formValues.description}
            onChange={handleChange}
          />
        </div>
        <div className="md:col-span-2">
          <label className="text-sm font-semibold text-slate-600">Product Image</label>
          <input
            type="file"
            accept="image/*"
            name="image"
            onChange={handleChange}
            className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-700 hover:file:bg-brand-100"
          />
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-4 h-40 w-full rounded-2xl object-cover shadow"
            />
          )}
        </div>
      </div>
      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-700"
        >
          {submitLabel}
        </button>
      </div>
    </motion.form>
  )
}

