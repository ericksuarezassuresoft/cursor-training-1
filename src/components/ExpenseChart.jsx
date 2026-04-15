import { Pie } from 'react-chartjs-2'
import {
  ArcElement,
  Chart as ChartJS,
  Legend,
  Tooltip,
} from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const chartColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6']

function ExpenseChart({ expenses }) {
  const groupedByCategory = expenses.reduce((accumulator, expense) => {
    accumulator[expense.category] =
      (accumulator[expense.category] || 0) + expense.amount
    return accumulator
  }, {})

  const labels = Object.keys(groupedByCategory)
  const values = Object.values(groupedByCategory)

  const data = {
    labels,
    datasets: [
      {
        label: 'Gastos por categoría',
        data: values,
        backgroundColor: chartColors.slice(0, labels.length),
        borderWidth: 1,
      },
    ],
  }

  const options = {
    plugins: {
      legend: {
        labels: {
          color: '#cbd5e1',
        },
      },
    },
  }

  return (
    <article className="card">
      <h2>Gastos por categoría</h2>
      {!labels.length ? (
        <p className="empty-state">Agrega gastos para ver el gráfico.</p>
      ) : (
        <Pie data={data} options={options} />
      )}
    </article>
  )
}

export default ExpenseChart
