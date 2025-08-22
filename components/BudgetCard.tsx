'use client'

interface BudgetCardProps {
  category: string
  budget: number
  spent: number
  transactionCount: number
}

export default function BudgetCard({ category, budget, spent, transactionCount }: BudgetCardProps) {
  const percentage = budget > 0 ? (spent / budget) * 100 : 0
  const remaining = budget - spent

  const getProgressColor = () => {
    if (percentage <= 50) return 'bg-green-500'
    if (percentage <= 80) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getRiskLevel = () => {
    if (percentage <= 50) return { level: 'Good', color: 'text-green-600' }
    if (percentage <= 80) return { level: 'Watch', color: 'text-yellow-600' }
    return { level: 'Over Budget', color: 'text-red-600' }
  }

  const risk = getRiskLevel()

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-2 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
          <p className="text-sm text-gray-600">{transactionCount} transactions</p>
        </div>
        <div className="text-center sm:text-right">
          <p className={`text-sm font-medium ${risk.color}`}>{risk.level}</p>
          <p className="text-xs text-gray-500">{percentage.toFixed(1)}% used</p>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Spent</span>
          <span className="font-medium">Rs {spent.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Budget</span>
          <span className="font-medium">Rs {budget.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Remaining</span>
          <span className={`font-medium ${remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            Rs {remaining.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
    </div>
  )
}