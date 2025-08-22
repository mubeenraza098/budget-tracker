import { NextRequest, NextResponse } from 'next/server'
import { CategorySuggestion } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const { merchant, amount, date, notes } = await request.json()

    // Mock Claude AI categorization (replace with actual Claude API call)
    const mockCategorize = (merchant: string, amount: number, notes: string): CategorySuggestion => {
      const merchantLower = merchant.toLowerCase()
      const notesLower = (notes || '').toLowerCase()

      // Simple rule-based categorization for demo
      if (merchantLower.includes('kfc') || merchantLower.includes('mcdonalds') || merchantLower.includes('pizza') || notesLower.includes('lunch') || notesLower.includes('dinner')) {
        return {
          category: 'Food & Dining',
          confidence: 95,
          reason: `${merchant} is a restaurant/food outlet, typically categorized under dining.`
        }
      }
      
      if (merchantLower.includes('metro') || merchantLower.includes('grocery') || merchantLower.includes('supermarket') || notesLower.includes('grocery')) {
        return {
          category: 'Groceries',
          confidence: 92,
          reason: `${merchant} appears to be a grocery store based on name and context.`
        }
      }
      
      if (merchantLower.includes('careem') || merchantLower.includes('uber') || merchantLower.includes('taxi') || notesLower.includes('transport')) {
        return {
          category: 'Transport',
          confidence: 90,
          reason: `${merchant} is a ride-sharing/transport service.`
        }
      }
      
      if (merchantLower.includes('netflix') || merchantLower.includes('spotify') || notesLower.includes('subscription')) {
        return {
          category: 'Bills & Subscriptions',
          confidence: 88,
          reason: `${merchant} appears to be a subscription service.`
        }
      }
      
      if (merchantLower.includes('wasa') || merchantLower.includes('electricity') || merchantLower.includes('gas') || notesLower.includes('bill')) {
        return {
          category: 'Utilities',
          confidence: 85,
          reason: `${merchant} appears to be a utility service provider.`
        }
      }

      return {
        category: 'Miscellaneous',
        confidence: 60,
        reason: `Unable to confidently categorize ${merchant}, defaulting to miscellaneous.`
      }
    }

    const suggestion = mockCategorize(merchant, amount, notes)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return NextResponse.json(suggestion)
  } catch (error) {
    console.error('Categorization error:', error)
    return NextResponse.json(
      { error: 'Failed to categorize transaction' },
      { status: 500 }
    )
  }
}

// In a real implementation, you would use the Claude API like this:
/*
export async function POST(request: NextRequest) {
  try {
    const { merchant, amount, date, notes } = await request.json()
    
    const prompt = `You are a smart personal finance assistant for a budget app. Your job is to automatically categorize financial transactions, explain the reasoning behind the decision, and output a structured JSON response.

Use only the following categories:
- Food & Dining
- Transport
- Groceries
- Utilities
- Shopping
- Health
- Entertainment
- Education
- Bills & Subscriptions
- Travel
- Miscellaneous

Transaction:
{
  "merchant": "${merchant}",
  "amount": ${amount},
  "date": "${date}",
  "notes": "${notes}"
}

Your Output Format:
{
  "category": "Food & Dining",
  "confidence": 95,
  "reason": "KFC is a fast food restaurant, typically categorized under dining."
}`

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.CLAUDE_API_KEY!,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: prompt
        }]
      })
    })

    const data = await response.json()
    const suggestion = JSON.parse(data.content[0].text)
    
    return NextResponse.json(suggestion)
  } catch (error) {
    console.error('Claude API error:', error)
    return NextResponse.json(
      { error: 'Failed to categorize transaction' },
      { status: 500 }
    )
  }
}
*/