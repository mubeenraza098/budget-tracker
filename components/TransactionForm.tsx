'use client'

import { useState } from 'react'
import { Transaction, CATEGORIES } from '@/types'
import CategoryAutoTag from './CategoryAutoTag'

interface TransactionFormProps {
  onSubmit: (transaction: Omit<Transaction, 'id'>) => void
  initialData?: Partial<Transaction>
  isEditing?: boolean
}

export default function TransactionForm({ onSubmit, initialData, isEditing }: TransactionFormProps) {
  const [formData, setFormData] = useState({
    merchant: initialData?.merchant || '',
    amount: initialData?.amount || 0,
    date: initialData?.date || new Date().toISOString().split('T')[0],
    notes: initialData?.notes || '',
    category: initialData?.category || ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.merchant || !formData.amount || !formData.category) return
    
    onSubmit({
      merchant: formData.merchant,
      amount: Number(formData.amount),
      date: formData.date,
      notes: formData.notes,
      category: formData.category
    })

    if (!isEditing) {
      setFormData({
        merchant: '',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
        notes: '',
        category: ''
      })
    }
  }

  const handleCategorySelect = (category: string) => {
    setFormData(prev => ({ ...prev, category }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-4 sm:p-6 rounded-lg shadow-md">
      <div>
        <label htmlFor="merchant" className="block text-sm font-medium text-gray-700 mb-1">
          Merchant *
        </label>
        <input
          type="text"
          id="merchant"
          value={formData.merchant}
          onChange={(e) => setFormData(prev => ({ ...prev, merchant: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 text-black"
          placeholder="e.g., KFC Gulberg"
          required
        />
      </div>

      <div>
        <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
          Amount *
        </label>
        <input
          type="number"
          id="amount"
          value={formData.amount}
          onChange={(e) => setFormData(prev => ({ ...prev, amount: Number(e.target.value) }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 text-black"
          placeholder="0"
          min="0"
          step="0.01"
          required
        />
      </div>

      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
          Date *
        </label>
        <input
          type="date"
          id="date"
          value={formData.date}
          onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 text-black"
          required
        />
      </div>

      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
          Notes
        </label>
        <input
          type="text"
          id="notes"
          value={formData.notes}
          onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 text-black"
          placeholder="Optional notes"
        />
      </div>

      <CategoryAutoTag
        merchant={formData.merchant}
        amount={formData.amount}
        notes={formData.notes}
        onCategorySelect={handleCategorySelect}
        selectedCategory={formData.category}
      />

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Category *
        </label>
        <select
          id="category"
          value={formData.category}
          onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 text-black"
          required
        >
          <option value="">Select a category</option>
          {CATEGORIES.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-primary-600 text-white py-3 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 font-medium text-sm sm:text-base"
      >
        {isEditing ? 'Update Transaction' : 'Add Transaction'}
      </button>
    </form>
  )
}