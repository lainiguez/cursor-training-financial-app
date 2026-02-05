# Smart Personal Finance Dashboard

A modern, full-featured personal finance dashboard built with Next.js, TypeScript, and Tailwind CSS. Track your expenses, visualize spending patterns, and get AI-powered financial advice.

## Features

- **Expense Tracking**: Add, edit, and delete expenses with categories and dates
- **Data Visualization**: Interactive charts showing daily expenses, category breakdown, and monthly trends
- **AI Financial Advisor**: Get personalized financial advice powered by LangChain and OpenAI/Anthropic
- **Playground Mode**: Generate realistic random expense data for testing
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Browser Storage**: All data persisted locally in your browser using localStorage

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Charts**: Chart.js with react-chartjs-2
- **AI**: LangChain.js with configurable providers (OpenAI/Anthropic)
- **Date Handling**: date-fns
- **Validation**: Zod

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- (Optional) OpenAI API key or Anthropic API key for AI features

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cursor-training-financial-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your API keys:
```env
AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here

# OR

AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
/app
  /api
    /advisor/route.ts          # AI advisor API endpoint
  page.tsx                     # Dashboard (home)
  /expenses/page.tsx          # Expenses list page
  /advisor/page.tsx           # AI advisor chat page
  /charts/page.tsx             # Charts visualization page
  /playground/page.tsx         # Playground mode page
/components
  /ui                          # Shadcn/UI components
  ExpenseForm.tsx              # Expense entry/edit form
  ExpenseList.tsx              # Expense list with filters
  ExpenseCard.tsx              # Individual expense card
  ChartCard.tsx                # Chart wrapper component
  AIChat.tsx                   # AI chat interface
  PlaygroundMode.tsx           # Playground data generator
  Navigation.tsx               # Main navigation
  /charts                      # Chart components
/lib
  /utils
    storage.ts                 # localStorage utilities
    charts.ts                  # Chart data transformation
    categories.ts              # Category definitions
    dataGenerator.ts           # Random data generator
  /types
    expense.ts                 # TypeScript types
  /ai
    advisor.ts                 # LangChain advisor setup
/hooks
  useExpenses.ts               # Expense data management hook
  useAIAdvisor.ts              # AI advisor hook
```

## Usage

### Adding Expenses

1. Navigate to the Dashboard or Expenses page
2. Click "Add Expense" button
3. Fill in the form:
   - Amount (required)
   - Description (required)
   - Category (required)
   - Date (defaults to today)
4. Click "Add Expense"

### Viewing Charts

1. Navigate to the Charts page
2. Use date filters to narrow down the time range
3. View three different visualizations:
   - **Daily Expenses**: Line chart showing spending over time
   - **Category Breakdown**: Doughnut chart showing spending by category
   - **Monthly Trends**: Bar chart comparing monthly spending

### Using AI Advisor

1. Navigate to the AI Advisor page
2. Ask questions about your finances, such as:
   - "How can I reduce my spending?"
   - "What's my biggest expense category?"
   - "Give me budgeting tips"
3. The AI will analyze your expense data and provide personalized advice

### Playground Mode

1. Navigate to the Playground page
2. Select the number of expenses to generate (10, 50, 100, or 500)
3. Choose a date range (Last Week, Month, 3 Months, 6 Months, or Year)
4. Click "Generate Expenses" to create realistic random data
5. Use "Clear All" to remove all expenses (use with caution!)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard:
   - `AI_PROVIDER`
   - `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`
4. Deploy!

The application is optimized for Vercel deployment and will work out of the box.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `AI_PROVIDER` | Either "openai" or "anthropic" | Yes (for AI features) |
| `OPENAI_API_KEY` | Your OpenAI API key | Yes (if using OpenAI) |
| `ANTHROPIC_API_KEY` | Your Anthropic API key | Yes (if using Anthropic) |

## Data Storage

All expense data is stored locally in your browser using `localStorage`. This means:
- Data persists across browser sessions
- Data is specific to each browser/device
- No cloud sync (data stays on your device)
- You can clear data using the Playground mode "Clear All" button

## Features in Detail

### Expense Categories

- Food & Dining
- Transportation
- Shopping
- Entertainment
- Bills & Utilities
- Healthcare
- Education
- Other

### Chart Types

1. **Daily Expenses Chart**: Line chart showing daily spending over time
2. **Category Breakdown Chart**: Doughnut chart showing percentage distribution by category
3. **Monthly Trends Chart**: Bar chart comparing total spending across months

### AI Advisor Capabilities

The AI advisor can:
- Analyze spending patterns
- Provide budgeting recommendations
- Suggest ways to reduce expenses
- Answer questions about your financial data
- Give general financial advice

## Development

### Running Tests

```bash
npm run lint
```

### Building for Production

```bash
npm run build
npm start
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on GitHub.
