export interface Recipe {
  id: string;
  name: string;
  restaurantName: string;
  cuisine: string;
  rating: number;
  cookTime: number;
  servings: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  image: string;
  description: string;
  ingredients: string[];
  instructions: string[];
}
