# Budget Tracker - AI-Powered Personal Finance App

A modern budget tracking web application built with Next.js 14, featuring AI-powered transaction categorization and intelligent spending forecasts using Claude AI.

## Features

### 🤖 AI-Powered Features
- **Auto-categorization**: Claude AI automatically categorizes transactions based on merchant, amount, and notes
- **Smart Forecasting**: AI-generated monthly spending predictions with risk assessments and personalized tips
- **Intelligent Insights**: Context-aware financial advice and spending pattern analysis

### 💰 Core Functionality
- **Transaction Management**: Add, edit, and delete transactions with ease
- **Budget Planning**: Set monthly budgets for 11 different categories
- **Real-time Progress Tracking**: Visual progress bars and spending analytics
- **Monthly Reporting**: Grouped transaction views and spending summaries

### 🎨 Modern UI/UX
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Clean Interface**: Intuitive navigation and user-friendly forms
- **Visual Analytics**: Progress bars, status indicators, and color-coded risk levels
- **Interactive Components**: Real-time updates and smooth transitions

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: Zustand
- **AI Integration**: Claude AI API (Anthropic)
- **Data Storage**: Mock JSON data (easily replaceable with database)

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes for Claude integration
│   │   ├── categorize/    # Transaction categorization endpoint
│   │   └── forecast/      # Spending forecast endpoint
│   ├── transactions/      # Transactions management page
│   ├── budget/           # Budget planning page
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Dashboard page
├── components/            # React components
│   ├── TransactionForm.tsx    # Add/edit transaction form
│   ├── CategoryAutoTag.tsx    # AI categorization component
│   ├── BudgetCard.tsx        # Budget overview cards
│   ├── ForecastPanel.tsx     # AI forecast display
│   └── Navigation.tsx        # Navigation bar
├── lib/                   # Utilities and configuration
│   ├── store.ts          # Zustand state management
│   └── mockData.ts       # Sample data
└── types/                 # TypeScript type definitions
    └── index.ts
```

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Setup (Optional)
For real Claude AI integration, create a `.env.local` file:
```bash
CLAUDE_API_KEY=your_anthropic_api_key_here
```

### 3. Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## Components Overview

### Core Components

#### `<TransactionForm />`
- User input form for adding/editing transactions
- Integrated with AI categorization
- Form validation and state management
- Support for merchant, amount, date, notes, and category

#### `<CategoryAutoTag />`
- AI-powered transaction categorization
- Calls Claude API for intelligent category suggestions
- Displays confidence scores and reasoning
- User can accept or dismiss suggestions

#### `<BudgetCard />`
- Visual representation of category budgets vs. actual spending
- Progress bars with color-coded risk levels
- Displays remaining budget and usage percentages
- Responsive grid layout

#### `<ForecastPanel />`
- AI-generated monthly spending forecasts
- Risk assessment (low/medium/high) with visual indicators
- Personalized tips and recommendations
- Real-time updates based on current transactions

## AI Integration

### Transaction Categorization
The `/api/categorize` endpoint uses Claude AI to analyze transactions:

```typescript
const prompt = `You are a smart personal finance assistant. Categorize this transaction:
{
  "merchant": "KFC Gulberg",
  "amount": 1250,
  "date": "2025-08-21",
  "notes": "Lunch with Ali"
}

Return JSON with category, confidence (1-100), and reason.`
```

### Spending Forecast
The `/api/forecast` endpoint generates intelligent spending predictions:

```typescript
const prompt = `You're an intelligent financial assistant. Given today's date, 
user transactions, and budget per category, predict the forecasted spending 
for the month with risk level and a short tip. Return JSON per category.`
```

## Categories

The app supports 11 spending categories:
- Food & Dining
- Groceries  
- Transport
- Utilities
- Entertainment
- Health
- Shopping
- Bills & Subscriptions
- Education
- Travel
- Miscellaneous

## Development Features

- **Hot Reload**: Instant updates during development
- **TypeScript**: Full type safety and IntelliSense
- **ESLint**: Code quality and consistency
- **Responsive**: Mobile-first responsive design
- **Accessibility**: WCAG compliant components

## Mock Data

The app comes with sample data for immediate testing:
- 6 sample transactions across different categories
- Pre-configured budgets for all categories
- Realistic spending scenarios

## Future Enhancements

### Database Integration
Replace mock data with:
- **PostgreSQL** with Prisma ORM
- **MongoDB** with Mongoose
- **Supabase** for full-stack solution

### Authentication
Add user management:
- **NextAuth.js** for authentication
- **User profiles and preferences**
- **Multi-user support**

### Advanced AI Features
- **Receipt scanning** with OCR
- **Spending pattern analysis**
- **Budget optimization suggestions**
- **Automated saving recommendations**

### Integrations
- **Bank API connections**
- **Credit card import**
- **Export to Excel/PDF**
- **Mobile app companion**

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- **Anthropic** for Claude AI API
- **Vercel** for Next.js framework
- **Tailwind CSS** for styling system
- **Zustand** for state management