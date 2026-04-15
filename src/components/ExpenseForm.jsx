import { useState } from 'react'
import { PlusCircle } from 'lucide-react'

const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Health', 'Other']

const initialFormState = {
  amount: '',
  category: 'Food',
  date: '',
}

function ExpenseForm({ onAddExpense }) {
  const [formData, setFormData] = useState(initialFormState)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.amount || Number(formData.amount) <= 0 || !formData.date) {
      return
    }

    onAddExpense({
      id: crypto.randomUUID(),
      amount: Number(formData.amount),
      category: formData.category,
      date: formData.date,
    })

    setFormData(initialFormState)
  }

  return (
    <article className="card">
      <h2>Agregar gasto</h2>
      <form className="expense-form" onSubmit={handleSubmit}>
        <label>
          Monto
          <input
            type="number"
            name="amount"
            min="0.01"
            step="0.01"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Ej. 24.50"
          />
        </label>

        <label>
          Categoría
          <select name="category" value={formData.category} onChange={handleChange}>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Fecha
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />
        </label>

        <button type="submit" className="btn btn--primary">
          <PlusCircle size={16} style={{ marginRight: '0.35rem' }} />
          Agregar
        </button>
      </form>
    </article>
  )
}

export default ExpenseForm
