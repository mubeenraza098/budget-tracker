'use client'

import { useState } from 'react'
import { CategorySuggestion } from '@/types'

interface CategoryAutoTagProps {
  merchant: string
  amount: number
  notes: string
  onCategorySelect: (category: string) => void
  selectedCategory: string
}

export default function CategoryAutoTag({
  merchant,
  amount,
  notes,
  onCategorySelect,
  selectedCategory
}: CategoryAutoTagProps) {
  const [suggestion, setSuggestion] = useState<CategorySuggestion | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleAutoTag = async () => {
    if (!merchant || !amount) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/categorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          merchant,
          amount,
          date: new Date().toISOString().split('T')[0],
          notes
        })
      })

      if (response.ok) {
        const data: CategorySuggestion = await response.json()
        setSuggestion(data)
      }
    } catch (error) {
      console.error('Failed to get category suggestion:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAcceptSuggestion = () => {
    if (suggestion) {
      onCategorySelect(suggestion.category)
      setSuggestion(null)
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-700">Auto-categorize with Claude AI</span>
        <button
          type="button"
          onClick={handleAutoTag}
          disabled={!merchant || !amount || isLoading}
          className="px-3 py-1 text-sm bg-primary-100 text-primary-700 rounded-md hover:bg-primary-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Analyzing...' : '🤖 Auto Tag'}
        </button>
      </div>

      {suggestion && (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
          <div className="flex items-center justify-between mb-2">
            <div>
              <span className="text-sm font-medium text-blue-900">
                Suggested: {suggestion.category}
              </span>
              <span className="text-xs text-blue-700 ml-2">
                ({suggestion.confidence}% confidence)
              </span>
            </div>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={handleAcceptSuggestion}
                className="px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Accept
              </button>
              <button
                type="button"
                onClick={() => setSuggestion(null)}
                className="px-2 py-1 text-xs bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
              >
                Dismiss
              </button>
            </div>
          </div>
          <p className="text-xs text-blue-800">{suggestion.reason}</p>
        </div>
      )}
    </div>
  )
}