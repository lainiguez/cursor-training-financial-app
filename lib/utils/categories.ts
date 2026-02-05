export const CATEGORIES = [
  "Food & Dining",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Education",
  "Other",
] as const

export type Category = (typeof CATEGORIES)[number]

export function isValidCategory(category: string): category is Category {
  return CATEGORIES.includes(category as Category)
}

// Color mapping for each category
export const CATEGORY_COLORS: Record<Category, string> = {
  "Food & Dining": "hsl(25, 95%, 53%)",      // Orange
  "Transportation": "hsl(210, 100%, 50%)",   // Blue
  "Shopping": "hsl(280, 70%, 60%)",          // Purple
  "Entertainment": "hsl(340, 75%, 55%)",     // Pink
  "Bills & Utilities": "hsl(200, 90%, 45%)", // Cyan
  "Healthcare": "hsl(120, 60%, 50%)",        // Green
  "Education": "hsl(45, 100%, 50%)",         // Yellow
  "Other": "hsl(0, 0%, 50%)",                // Gray
}

/**
 * Get the color for a specific category
 */
export function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category as Category] || CATEGORY_COLORS["Other"]
}
