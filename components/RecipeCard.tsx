import React from 'react';
import type { Recipe } from '../types';
import { ClockIcon } from './icons/ClockIcon';
import { PlateIcon } from './icons/PlateIcon';
import { ChefHatIcon } from './icons/ChefHatIcon';

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out flex flex-col">
      {recipe.imageUrl ? (
        <img src={recipe.imageUrl} alt={recipe.recipeName} className="w-full h-56 object-cover" />
      ) : (
        <div className="w-full h-56 bg-orange-100 flex items-center justify-center animate-pulse">
          <ChefHatIcon className="h-16 w-16 text-brand-secondary opacity-50" />
        </div>
      )}
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-brand-dark tracking-tight">{recipe.recipeName}</h3>
            <span className="text-sm font-semibold bg-orange-100 text-brand-primary px-3 py-1 rounded-full whitespace-nowrap">{recipe.cuisine}</span>
        </div>

        <div className="flex items-center text-gray-500 text-sm mb-6 space-x-4">
          <div className="flex items-center">
            <ClockIcon className="h-5 w-5 mr-1.5 text-brand-primary" />
            <span>{recipe.prepTime}</span>
          </div>
          <div className="flex items-center">
            <PlateIcon className="h-5 w-5 mr-1.5 text-brand-primary" />
            <span>Serves {recipe.servings}</span>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-lg font-semibold text-brand-dark mb-2">Ingredients</h4>
          <ul className="list-disc list-inside space-y-1 text-brand-dark text-opacity-80">
            {recipe.ingredients.map((ingredient, i) => (
              <li key={i}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-brand-dark mb-2">Instructions</h4>
          <ol className="list-decimal list-inside space-y-2 text-brand-dark text-opacity-80">
            {recipe.instructions.map((instruction, i) => (
              <li key={i}>{instruction}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};