import { NextRequest, NextResponse } from 'next/server'
import { CategoryForecast, Transaction, Budget } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const { today, transactions, budgets } = await request.json()

    // Mock forecast generation (replace with actual Claude API call)
    const generateMockForecast = (
      transactions: Transaction[], 
      budgets: Budget[], 
      today: string
    ): CategoryForecast[] => {
      const currentMonth = new Date(today).getMonth()
      const currentYear = new Date(today).getFullYear()
      const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
      const currentDay = new Date(today).getDate()
      const remainingDays = daysInMonth - currentDay

      // Group transactions by category for current month
      const monthlySpend = transactions
        .filter(t => {
          const transactionDate = new Date(t.date)
          return transactionDate.getMonth() === currentMonth && 
                 transactionDate.getFullYear() === currentYear
        })
        .reduce((acc, t) => {
          acc[t.category] = (acc[t.category] || 0) + t.amount
          return acc
        }, {} as Record<string, number>)

      return budgets
        .filter(budget => budget.budget > 0)
        .map(budget => {
          const spent = monthlySpend[budget.category] || 0
          const dailyAverage = spent / currentDay
          const projected = spent + (dailyAverage * remainingDays)
          
          let risk: 'low' | 'medium' | 'high' = 'low'
          let tip = ''

          const budgetUsagePercent = (projected / budget.budget) * 100

          if (budgetUsagePercent > 100) {
            risk = 'high'
            tip = `You're projected to exceed budget by Rs ${(projected - budget.budget).toLocaleString()}. Consider reducing spending.`
          } else if (budgetUsagePercent > 80) {
            risk = 'medium'
            tip = `You're on track to use ${budgetUsagePercent.toFixed(0)}% of budget. Monitor closely.`
          } else {
            risk = 'low'
            tip = `Good pace! You have Rs ${(budget.budget - projected).toLocaleString()} buffer remaining.`
          }

          return {
            category: budget.category,
            forecast: Math.round(projected),
            budget: budget.budget,
            risk,
            tip
          }
        })
        .filter(forecast => forecast.forecast > 0)
    }

    const forecasts = generateMockForecast(transactions, budgets, today)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    return NextResponse.json(forecasts)
  } catch (error) {
    console.error('Forecast error:', error)
    return NextResponse.json(
      { error: 'Failed to generate forecast' },
      { status: 500 }
    )
  }
}

// In a real implementation, you would use Claude API like this:
/*
export async function POST(request: NextRequest) {
  try {
    const { today, transactions, budgets } = await request.json()
    
    const prompt = `You're an intelligent financial assistant. Given today's date, user transactions, and budget per category, predict the forecasted spending for the month with risk level and a short tip. Return JSON per category.

Today: ${today}
Transactions: ${JSON.stringify(transactions)}
Budgets: ${JSON.stringify(budgets)}

Return an array of forecasts in this format:
[
  {
    "category": "Food & Dining",
    "forecast": 18750,
    "budget": 20000,
    "risk": "low",
    "tip": "You're on track, but avoid extra dinners out."
  }
]`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.CLAUDE_API_KEY!,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 2000,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    })

    const data = await response.json()
    const forecasts = JSON.parse(data.content[0].text)
    
    return NextResponse.json(forecasts)
  } catch (error) {
    console.error('Claude API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate forecast' },
      { status: 500 }
    )
  }
}
*/