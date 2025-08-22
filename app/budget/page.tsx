'use client'

import { useState } from 'react'
import { useBudgetStore } from '@/lib/store'
import { CATEGORIES } from '@/types'

export default function BudgetPage() {
  const { budgets, updateBudget, transactions } = useBudgetStore()
  const [editingCategory, setEditingCategory] = useState<string | null>(null)
  const [tempBudget, setTempBudget] = useState<number>(0)

  // Calculate current month spending
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  
  const monthlySpending = transactions
    .filter(t => {
      const transactionDate = new Date(t.date)
      return transactionDate.getMonth() === currentMonth && 
             transactionDate.getFullYear() === currentYear
    })
    .reduce((acc, transaction) => {
      acc[transaction.category] = (acc[transaction.category] || 0) + transaction.amount
      return acc
    }, {} as Record<string, number>)

  const totalBudget = budgets.reduce((sum, budget) => sum + budget.budget, 0)
  const totalSpent = Object.values(monthlySpending).reduce((sum, amount) => sum + amount, 0)

  const handleEdit = (category: string, currentBudget: number) => {
    setEditingCategory(category)
    setTempBudget(currentBudget)
  }

  const handleSave = () => {
    if (editingCategory && tempBudget >= 0) {
      updateBudget(editingCategory, tempBudget)
      setEditingCategory(null)
      setTempBudget(0)
    }
  }

  const handleCancel = () => {
    setEditingCategory(null)
    setTempBudget(0)
  }

  const getBudgetStatus = (spent: number, budget: number) => {
    if (budget === 0) return { status: 'Not Set', color: 'text-gray-600' }
    
    const percentage = (spent / budget) * 100
    if (percentage <= 50) return { status: 'On Track', color: 'text-green-600' }
    if (percentage <= 80) return { status: 'Monitor', color: 'text-yellow-600' }
    if (percentage <= 100) return { status: 'Near Limit', color: 'text-orange-600' }
    return { status: 'Over Budget', color: 'text-red-600' }
  }

  const getProgressColor = (spent: number, budget: number) => {
    if (budget === 0) return 'bg-gray-300'
    
    const percentage = (spent / budget) * 100
    if (percentage <= 50) return 'bg-green-500'
    if (percentage <= 80) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Budget Planner</h1>
        <p className="text-gray-600">Set spending limits for each category and track your progress</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Monthly Budget</h3>
          <p className="text-3xl font-bold text-primary-600">Rs {totalBudget.toLocaleString()}</p>
          <p className="text-sm text-gray-600 mt-1">Across {CATEGORIES.length} categories</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Spent This Month</h3>
          <p className="text-3xl font-bold text-orange-600">Rs {totalSpent.toLocaleString()}</p>
          <p className="text-sm text-gray-600 mt-1">
            {totalBudget > 0 ? `${((totalSpent / totalBudget) * 100).toFixed(1)}% of total budget` : 'Set budgets to track'}
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Remaining Budget</h3>
          <p className={`text-3xl font-bold ${totalBudget - totalSpent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            Rs {(totalBudget - totalSpent).toLocaleString()}
          </p>
          <p className="text-sm text-gray-600 mt-1">
            {totalBudget > 0 ? `${((totalBudget - totalSpent) / totalBudget * 100).toFixed(1)}% remaining` : 'Set budgets to track'}
          </p>
        </div>
      </div>

      {/* Budget Categories */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="px-4 sm:px-6 py-4 border-b">
          <h2 className="text-xl font-bold text-gray-900">Category Budgets</h2>
          <p className="text-sm text-gray-600">Click "Edit" to set or update budget amounts</p>
        </div>
        
        <div className="divide-y divide-gray-200">
          {CATEGORIES.map((category) => {
            const budget = budgets.find(b => b.category === category)?.budget || 0
            const spent = monthlySpending[category] || 0
            const status = getBudgetStatus(spent, budget)
            const percentage = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0
            
            return (
              <div key={category} className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4 space-y-2 sm:space-y-0">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                    <p className={`text-sm font-medium ${status.color}`}>{status.status}</p>
                  </div>
                  
                  <div className="text-left sm:text-right">
                    {editingCategory === category ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm text-gray-600">Rs</span>
                        <input
                          type="number"
                          value={tempBudget}
                          onChange={(e) => setTempBudget(Number(e.target.value))}
                          className="w-24 sm:w-28 px-2 py-1 border border-gray-300 rounded text-right text-black"
                          min="0"
                          autoFocus
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={handleSave}
                            className="text-green-600 hover:text-green-800 text-sm font-medium px-2 py-1"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancel}
                            className="text-gray-600 hover:text-gray-800 text-sm font-medium px-2 py-1"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                        <div>
                          <p className="text-lg font-bold text-gray-900">
                            Rs {budget.toLocaleString()}
                          </p>
                          <p className="text-sm text-gray-600">
                            Rs {spent.toLocaleString()} spent
                          </p>
                        </div>
                        <button
                          onClick={() => handleEdit(category, budget)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium self-start sm:self-auto"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                {budget > 0 && (
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:justify-between text-sm text-gray-600 space-y-1 sm:space-y-0">
                      <span>{percentage.toFixed(1)}% used</span>
                      <span>Rs {(budget - spent).toLocaleString()} remaining</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(spent, budget)}`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-4 sm:p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-3">💡 Budgeting Tips</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-blue-800">
          <div>
            <p className="font-medium mb-1">🎯 Start with the 50/30/20 rule</p>
            <p>50% needs, 30% wants, 20% savings and debt payment</p>
          </div>
          <div>
            <p className="font-medium mb-1">📊 Review monthly</p>
            <p>Adjust budgets based on your actual spending patterns</p>
          </div>
          <div>
            <p className="font-medium mb-1">🚨 Set alerts</p>
            <p>Monitor when you reach 80% of any category budget</p>
          </div>
          <div>
            <p className="font-medium mb-1">🤖 Use AI insights</p>
            <p>Check the dashboard forecast for spending predictions</p>
          </div>
        </div>
      </div>
    </div>
  )
}