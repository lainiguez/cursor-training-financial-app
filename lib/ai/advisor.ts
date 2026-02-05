import { ChatOpenAI } from "@langchain/openai"
import { ChatAnthropic } from "@langchain/anthropic"
import { Expense } from "@/lib/types/expense"
import { format } from "date-fns"

export function createAdvisor() {
  const provider = process.env.AI_PROVIDER || "openai"

  if (provider === "anthropic") {
    const apiKey = process.env.ANTHROPIC_API_KEY
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY is not set")
    }
    return new ChatAnthropic({
      modelName: "claude-3-sonnet-20240229",
      temperature: 0.7,
      anthropicApiKey: apiKey,
    })
  } else {
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      throw new Error("OPENAI_API_KEY is not set")
    }
    return new ChatOpenAI({
      modelName: "gpt-3.5-turbo",
      temperature: 0.7,
      openAIApiKey: apiKey,
    })
  }
}

export function formatExpensesForContext(expenses: Expense[]): string {
  if (expenses.length === 0) {
    return "The user has no expenses recorded yet."
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)
  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount
    return acc
  }, {} as Record<string, number>)

  const categoryBreakdown = Object.entries(categoryTotals)
    .map(([cat, amt]) => `  - ${cat}: $${amt.toFixed(2)}`)
    .join("\n")

  const recentExpenses = expenses
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10)
    .map((e) => `  - ${format(new Date(e.date), "MMM d")}: $${e.amount.toFixed(2)} - ${e.description} (${e.category})`)
    .join("\n")

  return `The user has ${expenses.length} expenses totaling $${total.toFixed(2)}.

Category Breakdown:
${categoryBreakdown}

Recent Expenses:
${recentExpenses}`
}

export function createSystemPrompt(): string {
  return `You are a helpful and friendly financial advisor AI assistant. Your role is to provide practical, actionable financial advice based on the user's expense data.

Guidelines:
- Be empathetic and non-judgmental
- Provide specific, actionable advice
- Reference the user's actual spending patterns when relevant
- Suggest realistic improvements
- Focus on budgeting, saving, and spending optimization
- Keep responses concise but informative
- Use a friendly, conversational tone

When analyzing expenses:
- Identify spending patterns and trends
- Highlight areas where the user might be overspending
- Suggest budget allocations
- Recommend savings strategies
- Provide tips for reducing expenses in specific categories`
}
