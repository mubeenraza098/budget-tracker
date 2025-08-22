'use client'

import { useState } from 'react'
import { useBudgetStore } from '@/lib/store'
import { Transaction } from '@/types'
import TransactionForm from '@/components/TransactionForm'
import DeleteConfirmationModal from '@/components/DeleteConfirmationModal'

export default function TransactionsPage() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useBudgetStore()
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [transactionToDelete, setTransactionToDelete] = useState<Transaction | null>(null)

  const handleSubmit = (transactionData: Omit<Transaction, 'id'>) => {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, transactionData)
      setEditingTransaction(null)
    } else {
      addTransaction(transactionData)
    }
    setShowForm(false)
  }

  const handleEdit = (transaction: Transaction) => {
    setEditingTransaction(transaction)
    setShowForm(true)
  }

  const handleDelete = (transaction: Transaction) => {
    setTransactionToDelete(transaction)
    setShowDeleteModal(true)
  }

  const confirmDelete = () => {
    if (transactionToDelete) {
      deleteTransaction(transactionToDelete.id)
      setTransactionToDelete(null)
    }
    setShowDeleteModal(false)
  }

  const cancelDelete = () => {
    setTransactionToDelete(null)
    setShowDeleteModal(false)
  }

  const handleCancelEdit = () => {
    setEditingTransaction(null)
    setShowForm(false)
  }

  // Sort transactions by date (newest first)
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  // Group transactions by month
  const groupedTransactions = sortedTransactions.reduce((acc, transaction) => {
    const date = new Date(transaction.date)
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    
    if (!acc[monthKey]) {
      acc[monthKey] = []
    }
    acc[monthKey].push(transaction)
    return acc
  }, {} as Record<string, Transaction[]>)

  const formatMonthYear = (monthKey: string) => {
    const [year, month] = monthKey.split('-')
    const date = new Date(parseInt(year), parseInt(month) - 1)
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      'Food & Dining': 'bg-orange-100 text-orange-800',
      'Groceries': 'bg-green-100 text-green-800',
      'Transport': 'bg-blue-100 text-blue-800',
      'Utilities': 'bg-yellow-100 text-yellow-800',
      'Entertainment': 'bg-purple-100 text-purple-800',
      'Health': 'bg-red-100 text-red-800',
      'Shopping': 'bg-pink-100 text-pink-800',
      'Bills & Subscriptions': 'bg-indigo-100 text-indigo-800',
      'Education': 'bg-teal-100 text-teal-800',
      'Travel': 'bg-cyan-100 text-cyan-800',
      'Miscellaneous': 'bg-gray-100 text-gray-800',
    }
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0">
        <div className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Transactions</h1>
          <p className="text-gray-600">Manage your spending records</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary-600 text-white px-4 py-3 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 font-medium text-sm sm:text-base self-center sm:self-auto"
        >
          {showForm ? 'Cancel' : '+ Add Transaction'}
        </button>
      </div>

      {/* Transaction Form */}
      {showForm && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {editingTransaction ? 'Edit Transaction' : 'Add New Transaction'}
          </h2>
          <div className="max-w-full sm:max-w-md">
            <TransactionForm
              onSubmit={handleSubmit}
              initialData={editingTransaction || undefined}
              isEditing={!!editingTransaction}
            />
            {editingTransaction && (
              <button
                onClick={handleCancelEdit}
                className="mt-2 text-gray-600 hover:text-gray-800 text-sm"
              >
                Cancel editing
              </button>
            )}
          </div>
        </div>
      )}

      {/* Transactions List */}
      <div className="space-y-6">
        {Object.entries(groupedTransactions).length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <div className="text-6xl mb-4">💳</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No transactions yet</h3>
            <p className="text-gray-600 mb-4">Start tracking your expenses by adding your first transaction.</p>
            <button
              onClick={() => setShowForm(true)}
              className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700"
            >
              Add Your First Transaction
            </button>
          </div>
        ) : (
          Object.entries(groupedTransactions).map(([monthKey, monthTransactions]) => (
            <div key={monthKey} className="bg-white rounded-lg shadow-md">
              <div className="bg-gray-50 px-6 py-3 border-b">
                <h3 className="text-lg font-semibold text-gray-900">
                  {formatMonthYear(monthKey)}
                </h3>
                <p className="text-sm text-gray-600">
                  {monthTransactions.length} transactions • Total: Rs {monthTransactions.reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
                </p>
              </div>
              
              <div className="divide-y divide-gray-200">
                {monthTransactions.map((transaction) => (
                  <div key={transaction.id} className="p-4 sm:p-6 hover:bg-gray-50">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start space-y-3 sm:space-y-0">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">
                            {transaction.merchant}
                          </h4>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(transaction.category)}`}>
                            {transaction.category}
                          </span>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>{new Date(transaction.date).toLocaleDateString()}</span>
                          {transaction.notes && (
                            <span className="italic">"{transaction.notes}"</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                        <span className="text-lg sm:text-xl font-bold text-gray-900 text-center sm:text-left">
                          Rs {transaction.amount.toLocaleString()}
                        </span>
                        
                        <div className="flex justify-center sm:justify-start space-x-4">
                          <button
                            onClick={() => handleEdit(transaction)}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium px-2 py-1"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(transaction)}
                            className="text-red-600 hover:text-red-800 text-sm font-medium px-2 py-1"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
        transactionMerchant={transactionToDelete?.merchant}
      />
    </div>
  )
}