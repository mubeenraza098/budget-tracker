'use client'

import { useState, useEffect } from 'react'
import { CategoryForecast, Transaction, Budget } from '@/types'

interface ForecastPanelProps {
  transactions: Transaction[]
  budgets: Budget[]
}

export default function ForecastPanel({ transactions, budgets }: ForecastPanelProps) {
  const [forecasts, setForecasts] = useState<CategoryForecast[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const generateForecast = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          today: new Date().toISOString().split('T')[0],
          transactions,
          budgets
        })
      })

      if (response.ok) {
        const data: CategoryForecast[] = await response.json()
        setForecasts(data)
      }
    } catch (error) {
      console.error('Failed to generate forecast:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (transactions.length > 0 && budgets.length > 0) {
      generateForecast()
    }
  }, [transactions, budgets])

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'high': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return '✅'
      case 'medium': return '⚠️'
      case 'high': return '🚨'
      default: return '❓'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Monthly Forecast</h2>
        <button
          onClick={generateForecast}
          disabled={isLoading}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 disabled:opacity-50"
        >
          {isLoading ? 'Analyzing...' : '🤖 Update Forecast'}
        </button>
      </div>

      {isLoading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
          <p className="text-gray-600 mt-2">Claude is analyzing your spending patterns...</p>
        </div>
      ) : forecasts.length > 0 ? (
        <div className="space-y-4">
          {forecasts.map((forecast) => (
            <div key={forecast.category} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">{forecast.category}</h3>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskColor(forecast.risk)}`}>
                      {getRiskIcon(forecast.risk)} {forecast.risk.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    Rs {forecast.forecast.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">
                    vs Rs {forecast.budget.toLocaleString()} budget
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-md p-3">
                <p className="text-sm text-gray-700">
                  <span className="font-medium">💡 Tip:</span> {forecast.tip}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <p>Add some transactions to see AI-powered forecasts</p>
        </div>
      )}
    </div>
  )
}