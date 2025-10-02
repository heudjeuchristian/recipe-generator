import React, { useState } from 'react';

interface IngredientInputProps {
  onAddIngredient: (ingredient: string) => void;
}

export const IngredientInput: React.FC<IngredientInputProps> = ({ onAddIngredient }) => {
  const [value, setValue] = useState('');

  const handleAdd = () => {
    if (value.trim()) {
      onAddIngredient(value.trim());
      setValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="e.g., chicken, tomatoes, rice"
        className="flex-grow w-full px-4 py-3 border-2 border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary bg-orange-50 text-brand-dark placeholder-gray-500 transition-colors"
      />
      <button
        onClick={handleAdd}
        className="bg-brand-primary hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-full transition-colors duration-300 whitespace-nowrap"
      >
        Add Ingredient
      </button>
    </div>
  );
};
