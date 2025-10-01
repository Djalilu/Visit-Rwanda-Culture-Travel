import React from 'react';
import { Category } from '../types';

interface CategoryGridProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-gray-900 mb-6">Explore by Category</h2>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
            onClick={() => onSelectCategory('all')}
            className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${
              selectedCategory === 'all'
                ? 'bg-green-600 text-white shadow'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
        >
          All Experiences
        </button>
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex items-center px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${
                selectedCategory === category.id
                  ? 'bg-green-600 text-white shadow'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              <Icon className="w-5 h-5 mr-2" />
              {category.title}
            </button>
          );
        })}
      </div>
    </div>
  );
};
