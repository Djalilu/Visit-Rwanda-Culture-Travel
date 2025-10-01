import React from 'react';
import { WandIcon } from './Icons';

interface HeroProps {
    onPlanTripClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlanTripClick }) => {
  return (
    <div className="relative bg-gray-800 h-[60vh] min-h-[400px] flex items-center justify-center">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1579274215315-9538803a364b?q=80&w=1600&h=900&fit=crop&ixlib=rb-4.0.3"
          alt="Lush green hills of Rwanda"
        />
        <div className="absolute inset-0 bg-gray-900 bg-opacity-50"></div>
      </div>
      <div className="relative text-center px-4">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          <span className="block">Discover Rwanda's</span>
          <span className="block text-green-400">Heartbeat</span>
        </h1>
        <p className="mt-4 max-w-lg mx-auto text-xl text-gray-200 sm:max-w-3xl">
          Connect with authentic local culture, breathtaking nature, and unforgettable experiences.
        </p>
        <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#experiences" className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-green-700 bg-white hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                Explore Now
            </a>
            <button onClick={onPlanTripClick} className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-green-500">
                <WandIcon className="w-5 h-5 mr-2 -ml-1" />
                Plan My Trip with AI
            </button>
        </div>
      </div>
    </div>
  );
};