
import React from 'react';
import { ChefHatIcon } from './icons/ChefHatIcon';

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <ChefHatIcon className="h-8 w-8 text-brand-primary mr-3" />
        <h1 className="text-3xl font-bold text-brand-dark tracking-tight">
          Culinary <span className="text-brand-primary">Compass</span>
        </h1>
      </div>
    </header>
  );
};
