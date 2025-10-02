
import React from 'react';

const cuisines = [
  'Any', 'Italian', 'Mexican', 'Chinese', 'Indian', 'Japanese', 'French', 'American', 'Thai'
];

interface CuisineFilterProps {
  selectedCuisine: string;
  onSelectCuisine: (cuisine: string) => void;
}

export const CuisineFilter: React.FC<CuisineFilterProps> = ({ selectedCuisine, onSelectCuisine }) => {
  return (
    <div className="my-6">
      <h3 className="text-lg font-semibold text-brand-dark mb-3 text-center sm:text-left">Filter by Cuisine</h3>
      <div className="flex flex-wrap justify-center sm:justify-start gap-2">
        {cuisines.map((cuisine) => {
          const actualCuisineValue = cuisine === 'Any' ? '' : cuisine;
          const isSelected = selectedCuisine === actualCuisineValue;
          return (
            <button
              key={cuisine}
              onClick={() => onSelectCuisine(actualCuisineValue)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200
                ${isSelected
                  ? 'bg-brand-primary text-white shadow'
                  : 'bg-orange-100 text-brand-dark hover:bg-orange-200'
                }`
              }
            >
              {cuisine}
            </button>
          )
        })}
      </div>
    </div>
  );
};
