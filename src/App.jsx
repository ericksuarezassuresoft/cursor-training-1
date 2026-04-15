import { useEffect, useMemo, useState } from 'react'
import './App.css'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import ExpenseChart from './components/ExpenseChart'
import InsightCard from './components/InsightCard'

const STORAGE_KEY = 'personal-finance-expenses'

const loadExpenses = () => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY)
    return savedData ? JSON.parse(savedData) : []
  } catch (error) {
    return []
  }
}

function App() {
  const [expenses, setExpenses] = useState(loadExpenses)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense) => {
    setExpenses((current) => [expense, ...current])
  }

  const deleteExpense = (expenseId) => {
    setExpenses((current) => current.filter((item) => item.id !== expenseId))
  }

  const highestCategory = useMemo(() => {
    if (!expenses.length) {
      return null
    }

    const totals = expenses.reduce((accumulator, expense) => {
      accumulator[expense.category] =
        (accumulator[expense.category] || 0) + expense.amount
      return accumulator
    }, {})

    const [category, amount] =
      Object.entries(totals).sort((a, b) => b[1] - a[1])[0] || []

    return category ? { category, amount } : null
  }, [expenses])

  return (
    <main className="app">
      <header className="app__header">
        <h1>Personal Finance Dashboard</h1>
        <p>Controla tus gastos con una vista simple y clara.</p>
      </header>

      <section className="app__grid">
        <ExpenseForm onAddExpense={addExpense} />
        <InsightCard highestCategory={highestCategory} />
      </section>

      <section className="app__grid">
        <ExpenseChart expenses={expenses} />
        <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
      </section>
    </main>
  )
}

export default App
