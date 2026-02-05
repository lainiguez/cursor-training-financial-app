import { Expense } from "@/lib/types/expense"
import { CATEGORIES } from "@/lib/utils/categories"
import { subDays, format, parseISO } from "date-fns"

// Realistic descriptions for each category
const categoryDescriptions: Record<string, string[]> = {
  "Food & Dining": [
    "Starbucks Coffee",
    "McDonald's Lunch",
    "Pizza Delivery",
    "Grocery Shopping",
    "Restaurant Dinner",
    "Subway Sandwich",
    "Coffee Shop",
    "Fast Food",
    "Food Truck",
    "Breakfast Cafe",
    "Sushi Restaurant",
    "Italian Restaurant",
    "Mexican Restaurant",
    "Food Delivery",
    "Work Lunch",
  ],
  Transportation: [
    "Uber Ride",
    "Gas Station",
    "Parking Fee",
    "Public Transit",
    "Taxi",
    "Car Maintenance",
    "Toll Road",
    "Airport Parking",
    "Bus Ticket",
    "Train Ticket",
    "Rideshare",
    "Car Wash",
    "Oil Change",
    "Parking Meter",
    "Taxi to Airport",
  ],
  Shopping: [
    "Amazon Purchase",
    "Target Shopping",
    "Walmart Groceries",
    "Clothing Store",
    "Electronics Store",
    "Online Shopping",
    "Department Store",
    "Bookstore",
    "Home Improvement",
    "Furniture Store",
    "Sporting Goods",
    "Gift Shop",
    "Jewelry Store",
    "Shoe Store",
    "Pharmacy",
  ],
  Entertainment: [
    "Netflix Subscription",
    "Movie Theater",
    "Concert Tickets",
    "Spotify Premium",
    "Video Game",
    "Streaming Service",
    "Amusement Park",
    "Bowling",
    "Arcade",
    "Theater Show",
    "Sports Event",
    "Museum Admission",
    "Zoo Visit",
    "Theme Park",
    "Gaming Subscription",
  ],
  "Bills & Utilities": [
    "Electric Bill",
    "Water Bill",
    "Internet Service",
    "Phone Bill",
    "Gas Bill",
    "Cable TV",
    "Insurance Payment",
    "Rent Payment",
    "Mortgage Payment",
    "Property Tax",
    "Home Insurance",
    "Car Insurance",
    "Health Insurance",
    "Credit Card Payment",
    "Loan Payment",
  ],
  Healthcare: [
    "Doctor Visit",
    "Pharmacy",
    "Dental Checkup",
    "Prescription",
    "Eye Exam",
    "Gym Membership",
    "Physical Therapy",
    "Lab Test",
    "Medical Supplies",
    "Vitamins",
    "Health Insurance",
    "Urgent Care",
    "Specialist Visit",
    "Medical Equipment",
    "Wellness Appointment",
  ],
  Education: [
    "Online Course",
    "Textbook Purchase",
    "School Supplies",
    "Tuition Payment",
    "Workshop Fee",
    "Certification Exam",
    "Training Course",
    "Educational Software",
    "Library Fee",
    "Student Loan",
    "Tutoring",
    "Conference Fee",
    "Professional Development",
    "Course Materials",
    "Education Subscription",
  ],
  Other: [
    "ATM Withdrawal",
    "Bank Fee",
    "Charity Donation",
    "Gift Purchase",
    "Pet Supplies",
    "Haircut",
    "Dry Cleaning",
    "Postage",
    "Subscription Service",
    "Membership Fee",
    "Service Fee",
    "Transfer Fee",
    "Miscellaneous",
    "Personal Care",
    "General Expense",
  ],
}

// Realistic amount ranges per category (min, max)
const categoryAmountRanges: Record<string, [number, number]> = {
  "Food & Dining": [3, 150],
  Transportation: [5, 200],
  Shopping: [10, 500],
  Entertainment: [5, 300],
  "Bills & Utilities": [20, 500],
  Healthcare: [15, 400],
  Education: [20, 1000],
  Other: [5, 200],
}

export interface GenerateDataOptions {
  count: number
  startDate: Date
  endDate: Date
}

export function generateExpenses(options: GenerateDataOptions): Omit<Expense, "id" | "createdAt">[] {
  const { count, startDate, endDate } = options
  const expenses: Omit<Expense, "id" | "createdAt">[] = []
  const timeRange = endDate.getTime() - startDate.getTime()

  // Distribute expenses across categories (weighted)
  const categoryWeights = [
    { category: "Food & Dining", weight: 0.25 },
    { category: "Transportation", weight: 0.15 },
    { category: "Shopping", weight: 0.15 },
    { category: "Entertainment", weight: 0.10 },
    { category: "Bills & Utilities", weight: 0.15 },
    { category: "Healthcare", weight: 0.08 },
    { category: "Education", weight: 0.05 },
    { category: "Other", weight: 0.07 },
  ]

  for (let i = 0; i < count; i++) {
    // Select category based on weights
    const rand = Math.random()
    let cumulative = 0
    let selectedCategory: string = CATEGORIES[0]
    for (const { category, weight } of categoryWeights) {
      cumulative += weight
      if (rand <= cumulative) {
        selectedCategory = category
        break
      }
    }

    // Get random description
    const descriptions = categoryDescriptions[selectedCategory] || ["Expense"]
    const description = descriptions[Math.floor(Math.random() * descriptions.length)]

    // Get random amount within category range
    const [min, max] = categoryAmountRanges[selectedCategory] || [5, 100]
    const amount = parseFloat((Math.random() * (max - min) + min).toFixed(2))

    // Get random date within range
    const randomTime = startDate.getTime() + Math.random() * timeRange
    const date = format(new Date(randomTime), "yyyy-MM-dd")

    expenses.push({
      amount,
      description,
      category: selectedCategory,
      date,
    })
  }

  // Sort by date
  expenses.sort((a, b) => a.date.localeCompare(b.date))

  return expenses
}

export function getDateRangeOptions() {
  const today = new Date()
  return {
    "Last Week": {
      start: subDays(today, 7),
      end: today,
    },
    "Last Month": {
      start: subDays(today, 30),
      end: today,
    },
    "Last 3 Months": {
      start: subDays(today, 90),
      end: today,
    },
    "Last 6 Months": {
      start: subDays(today, 180),
      end: today,
    },
    "Last Year": {
      start: subDays(today, 365),
      end: today,
    },
  }
}
