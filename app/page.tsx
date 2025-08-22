'use client'

import { useBudgetStore } from '@/lib/store'
import BudgetCard from '@/components/BudgetCard'
import ForecastPanel from '@/components/ForecastPanel'
import Link from 'next/link'

export default function Dashboard() {
  const { transactions, budgets } = useBudgetStore()

  // Calculate spending by category for current month
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  
  const monthlyTransactions = transactions.filter(t => {
    const transactionDate = new Date(t.date)
    return transactionDate.getMonth() === currentMonth && 
           transactionDate.getFullYear() === currentYear
  })

  const spendingByCategory = monthlyTransactions.reduce((acc, transaction) => {
    acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount
    return acc
  }, {} as Record<string, number>)

  const transactionCountByCategory = monthlyTransactions.reduce((acc, transaction) => {
    acc[transaction.category] = (acc[transaction.category] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const totalSpent = Object.values(spendingByCategory).reduce((sum, amount) => sum + amount, 0)
  const totalBudget = budgets.reduce((sum, budget) => sum + budget.budget, 0)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
          Welcome to Budget Tracker 💰
        </h1>
        <p className="text-gray-600 text-sm sm:text-base">
          AI-powered personal finance management with Claude
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-4 sm:p-6 text-white">
          <h3 className="text-base sm:text-lg font-semibold mb-2">Total Spent This Month</h3>
          <p className="text-2xl sm:text-3xl font-bold">Rs {totalSpent.toLocaleString()}</p>
          <p className="text-blue-100 text-sm">{monthlyTransactions.length} transactions</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-4 sm:p-6 text-white">
          <h3 className="text-base sm:text-lg font-semibold mb-2">Total Budget</h3>
          <p className="text-2xl sm:text-3xl font-bold">Rs {totalBudget.toLocaleString()}</p>
          <p className="text-green-100 text-sm">Across {budgets.length} categories</p>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-4 sm:p-6 text-white">
          <h3 className="text-base sm:text-lg font-semibold mb-2">Remaining Budget</h3>
          <p className="text-2xl sm:text-3xl font-bold">Rs {(totalBudget - totalSpent).toLocaleString()}</p>
          <p className="text-purple-100 text-sm">
            {totalBudget > 0 ? ((totalBudget - totalSpent) / totalBudget * 100).toFixed(1) : '0'}% left
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/transactions"
            className="flex items-center space-x-3 p-3 sm:p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <span className="text-2xl">💳</span>
            <div>
              <h3 className="font-semibold text-blue-900">Add Transaction</h3>
              <p className="text-sm text-blue-700">Track a new expense</p>
            </div>
          </Link>
          
          <Link
            href="/budget"
            className="flex items-center space-x-3 p-3 sm:p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
          >
            <span className="text-2xl">🎯</span>
            <div>
              <h3 className="font-semibold text-green-900">Set Budgets</h3>
              <p className="text-sm text-green-700">Plan your spending</p>
            </div>
          </Link>
          
          <div className="flex items-center space-x-3 p-3 sm:p-4 bg-purple-50 rounded-lg">
            <span className="text-2xl">🤖</span>
            <div>
              <h3 className="font-semibold text-purple-900">AI Insights</h3>
              <p className="text-sm text-purple-700">Powered by Claude</p>
            </div>
          </div>
        </div>
      </div>

      {/* Budget Overview */}
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Budget Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {budgets.map((budget) => (
            <BudgetCard
              key={budget.category}
              category={budget.category}
              budget={budget.budget}
              spent={spendingByCategory[budget.category] || 0}
              transactionCount={transactionCountByCategory[budget.category] || 0}
            />
          ))}
        </div>
      </div>
      {/* AI Forecast */}
      <ForecastPanel transactions={monthlyTransactions} budgets={budgets} />
    </div>
  )
}