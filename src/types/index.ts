export type Recipe = {
  id: number
  title: string
  category: string
  minutes: number
  description: string
  ingredients: string[]
  method: string[]
  art: string
  symbol: string
  creatorName?: string
}

export type Cookbook = {
  id: string
  name: string
  description: string
  recipes: Recipe[]
  createdAt: string
}
