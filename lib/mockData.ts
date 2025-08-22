import { Transaction, Budget } from '@/types'

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    merchant: 'KFC Gulberg',
    amount: 1250,
    date: '2025-08-03',
    notes: 'Lunch with Ali',
    category: 'Food & Dining'
  },
  {
    id: '2',
    merchant: 'Metro Cash & Carry',
    amount: 5400,
    date: '2025-08-05',
    notes: 'Monthly grocery stock for home',
    category: 'Groceries'
  },
  {
    id: '3',
    merchant: 'Careem',
    amount: 850,
    date: '2025-08-10',
    notes: 'Office to home',
    category: 'Transport'
  },
  {
    id: '4',
    merchant: 'Netflix',
    amount: 1200,
    date: '2025-08-15',
    notes: 'Monthly subscription',
    category: 'Bills & Subscriptions'
  },
  {
    id: '5',
    merchant: 'McDonald\'s',
    amount: 980,
    date: '2025-08-18',
    notes: 'Quick dinner',
    category: 'Food & Dining'
  },
  {
    id: '6',
    merchant: 'WASA',
    amount: 2500,
    date: '2025-08-20',
    notes: 'Water bill',
    category: 'Utilities'
  }
]

export const mockBudgets: Budget[] = [
  { category: 'Food & Dining', budget: 8000 },
  { category: 'Groceries', budget: 12000 },
  { category: 'Transport', budget: 5000 },
  { category: 'Utilities', budget: 6000 },
  { category: 'Entertainment', budget: 4000 },
  { category: 'Health', budget: 3000 },
  { category: 'Shopping', budget: 10000 },
  { category: 'Bills & Subscriptions', budget: 3000 },
  { category: 'Education', budget: 2000 },
  { category: 'Travel', budget: 8000 },
  { category: 'Miscellaneous', budget: 2000 }
]