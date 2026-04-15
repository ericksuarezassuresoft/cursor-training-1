import { TrendingUp } from 'lucide-react'

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)

function InsightCard({ highestCategory }) {
  return (
    <article className="card">
      <h2>Insight rápido</h2>
      {!highestCategory ? (
        <p className="empty-state">Sin datos aun. Registra gastos para ver insights.</p>
      ) : (
        <div className="insight">
          <TrendingUp size={20} />
          <p>
            Tu mayor gasto actual es <strong>{highestCategory.category}</strong> con{' '}
            <strong>{formatCurrency(highestCategory.amount)}</strong>.
          </p>
        </div>
      )}
    </article>
  )
}

export default InsightCard
