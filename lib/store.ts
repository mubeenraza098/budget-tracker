import { create } from 'zustand'
import { Transaction, Budget } from '@/types'
import { mockTransactions, mockBudgets } from '@/lib/mockData'

interface BudgetStore {
  transactions: Transaction[]
  budgets: Budget[]
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void
  deleteTransaction: (id: string) => void
  updateBudget: (category: string, budget: number) => void
}

export const useBudgetStore = create<BudgetStore>((set) => ({
  transactions: mockTransactions,
  budgets: mockBudgets,
  
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [
        ...state.transactions,
        { ...transaction, id: Date.now().toString() }
      ]
    })),
  
  updateTransaction: (id, updatedTransaction) =>
    set((state) => ({
      transactions: state.transactions.map((t) =>
        t.id === id ? { ...t, ...updatedTransaction } : t
      )
    })),
  
  deleteTransaction: (id) =>
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id)
    })),
  
  updateBudget: (category, budget) =>
    set((state) => ({
      budgets: state.budgets.map((b) =>
        b.category === category ? { ...b, budget } : b
      )
    }))
}))