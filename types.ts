export interface Recipe {
  recipeName: string;
  ingredients: string[];
  instructions: string[];
  cuisine: string;
  prepTime: string;
  servings: number;
  imageUrl?: string;
}