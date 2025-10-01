import React from 'react';
import { LogoIcon, SearchIcon, WandIcon } from './Icons';

interface HeaderProps {
  onPlanTripClick: () => void;
  searchTerm: string;
  onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Header: React.FC<HeaderProps> = ({ onPlanTripClick, searchTerm, onSearchChange }) => {
  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <LogoIcon className="h-8 w-auto text-green-600" />
            <span className="ml-2 text-xl font-bold text-gray-800 hidden sm:inline">Visit Rwanda</span>
          </div>
          <div className="flex-1 flex justify-center px-2 lg:ml-6 lg:justify-end">
            <div className="max-w-lg w-full lg:max-w-xs">
              <label htmlFor="search" className="sr-only">Search</label>
              <div className="relative text-gray-400 focus-within:text-gray-600">
                <div className="pointer-events-none absolute inset-y-0 left-0 pl-3 flex items-center">
                  <SearchIcon className="h-5 w-5" />
                </div>
                <input
                  id="search"
                  className="block w-full bg-white bg-opacity-50 py-2 pl-10 pr-3 border border-gray-300 rounded-md leading-5 text-gray-900 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  placeholder="Search experiences..."
                  type="search"
                  name="search"
                  value={searchTerm}
                  onChange={onSearchChange}
                />
              </div>
            </div>
          </div>
          <div className="ml-4 flex items-center">
            <button
              onClick={onPlanTripClick}
              className="hidden sm:flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
            >
              <WandIcon className="w-5 h-5 mr-2 -ml-1" />
              AI Trip Planner
            </button>
             <button
              onClick={onPlanTripClick}
              className="sm:hidden flex items-center justify-center p-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
              aria-label="AI Trip Planner"
            >
              <WandIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
