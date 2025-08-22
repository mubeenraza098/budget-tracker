export interface Transaction {
  id: string
  merchant: string
  amount: number
  date: string
  notes?: string
  category: string
}

export interface Budget {
  category: string
  budget: number
}

export interface CategoryForecast {
  category: string
  forecast: number
  budget: number
  risk: 'low' | 'medium' | 'high'
  tip: string
}

export interface CategorySuggestion {
  category: string
  confidence: number
  reason: string
}

export const CATEGORIES = [
  'Food & Dining',
  'Groceries',
  'Transport',
  'Utilities',
  'Entertainment',
  'Health',
  'Shopping',
  'Bills & Subscriptions',
  'Education',
  'Travel',
  'Miscellaneous'
] as const

export type Category = typeof CATEGORIES[number]