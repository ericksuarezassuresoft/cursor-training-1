import { Trash2 } from 'lucide-react'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)

function ExpenseList({ expenses, onDeleteExpense }) {
  return (
    <article className="card">
      <h2>Lista de gastos</h2>

      {!expenses.length ? (
        <p className="empty-state">Aun no hay gastos registrados.</p>
      ) : (
        <ul className="expense-list">
          {expenses.map((expense) => (
            <li className="expense-item" key={expense.id}>
              <div className="expense-item__meta">
                <strong>{expense.category}</strong>
                <small>{expense.date}</small>
              </div>

              <div className="expense-item__actions">
                <span className="expense-item__amount">
                  {formatCurrency(expense.amount)}
                </span>
                <button
                  className="btn btn--danger"
                  onClick={() => onDeleteExpense(expense.id)}
                  aria-label="Eliminar gasto"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default ExpenseList
