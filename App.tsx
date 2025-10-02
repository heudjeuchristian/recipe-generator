import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { IngredientInput } from './components/IngredientInput';
import { IngredientList } from './components/IngredientList';
import { RecipeList } from './components/RecipeList';
import { LoadingSpinner } from './components/LoadingSpinner';
import { CuisineFilter } from './components/CuisineFilter';
import { getRecipes, generateRecipeImage } from './services/geminiService';
import type { Recipe } from './types';
import { SearchIcon } from './components/icons/SearchIcon';

const INGREDIENTS_STORAGE_KEY = 'culinaryCompassIngredients';

const getInitialIngredients = (): string[] => {
  try {
    const savedIngredients = localStorage.getItem(INGREDIENTS_STORAGE_KEY);
    if (savedIngredients) {
      const parsed = JSON.parse(savedIngredients);
      if (Array.isArray(parsed) && parsed.every(item => typeof item === 'string')) {
        return parsed;
      }
    }
  } catch (error) {
    console.error("Failed to parse ingredients from localStorage", error);
  }
  // Return default ingredients if nothing valid is in storage
  return ['chicken breast', 'rice', 'broccoli'];
};


const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string[]>(getInitialIngredients);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCuisine, setSelectedCuisine] = useState<string>('');

  // Save ingredients to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(INGREDIENTS_STORAGE_KEY, JSON.stringify(ingredients));
    } catch (error) {
      console.error("Failed to save ingredients to localStorage", error);
    }
  }, [ingredients]);


  const handleAddIngredient = (ingredient: string) => {
    if (!ingredients.find(i => i.toLowerCase() === ingredient.toLowerCase())) {
      setIngredients(prev => [...prev, ingredient]);
    }
  };

  const handleRemoveIngredient = (ingredient: string) => {
    setIngredients(prev => prev.filter(i => i !== ingredient));
  };

  const handleFindRecipes = useCallback(async () => {
    if (ingredients.length === 0) {
      setError('Please add at least one ingredient.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const fetchedRecipes = await getRecipes(ingredients, selectedCuisine);
      setRecipes(fetchedRecipes); // Display text content first
      
      if (fetchedRecipes.length === 0) {
          setError("No recipes found. Try different ingredients or cuisine.");
      } else {
        // Generate images in the background
        fetchedRecipes.forEach(async (recipe, index) => {
          try {
            const description = `A delicious ${recipe.cuisine} dish with ${recipe.ingredients.slice(0, 3).join(', ')}.`;
            const imageUrl = await generateRecipeImage(recipe.recipeName, description);
            setRecipes(prevRecipes => {
              const newRecipes = [...prevRecipes];
              if (newRecipes[index]) {
                  newRecipes[index] = { ...newRecipes[index], imageUrl };
              }
              return newRecipes;
            });
          } catch (imageError) {
            console.error(`Failed to generate image for ${recipe.recipeName}:`, imageError);
            // Optionally, you could set a fallback image URL here
          }
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [ingredients, selectedCuisine]);
  
  return (
    <div className="bg-orange-50 min-h-screen font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold text-brand-dark text-center mb-1">What's in your fridge?</h2>
          <p className="text-gray-600 text-center mb-6">Enter the ingredients you have, and we'll suggest some delicious recipes for you.</p>
          
          <div className="space-y-4">
            <IngredientInput onAddIngredient={handleAddIngredient} />
            <IngredientList ingredients={ingredients} onRemoveIngredient={handleRemoveIngredient} />
          </div>

          <CuisineFilter selectedCuisine={selectedCuisine} onSelectCuisine={setSelectedCuisine} />

          <div className="mt-8 text-center">
            <button
              onClick={handleFindRecipes}
              disabled={isLoading || ingredients.length === 0}
              className="w-full sm:w-auto bg-brand-primary hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold py-3 px-8 rounded-full transition-colors duration-300 flex items-center justify-center mx-auto"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner />
                  <span>Generating Recipes...</span>
                </>
              ) : (
                 <>
                  <SearchIcon className="h-5 w-5 mr-2" />
                  <span>Find Recipes</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-12">
          {error && <p className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</p>}
          {recipes.length > 0 && <RecipeList recipes={recipes} />}
        </div>
      </main>
    </div>
  );
};

export default App;