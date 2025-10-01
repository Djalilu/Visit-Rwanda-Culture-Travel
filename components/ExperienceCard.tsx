import React from 'react';
import { Experience } from '../types';
import { LocationIcon, StarIcon } from './Icons';
import { SafeImage } from './SafeImage';

interface ExperienceCardProps {
  experience: Experience;
  onBookNow: () => void;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, onBookNow }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative">
        <SafeImage className="h-48 w-full object-cover" src={experience.image} alt={experience.title} />
        <div className="absolute top-0 right-0 bg-green-600 text-white px-3 py-1 m-2 rounded-full text-xs font-bold">
          {experience.category.toUpperCase()}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-baseline">
          <h3 className="font-bold text-xl text-gray-900 group-hover:text-green-600 transition-colors">{experience.title}</h3>
        </div>
        <div className="mt-1 flex items-center text-sm text-gray-600">
            <LocationIcon className="h-4 w-4 mr-1 text-gray-400" />
            <span>{experience.location}</span>
        </div>
        <p className="mt-4 text-gray-600 text-sm h-10 overflow-hidden">{experience.description}</p>
        <div className="mt-4 flex justify-between items-center">
          <div>
            <span className="text-2xl font-bold text-gray-800">${experience.price}</span>
            <span className="text-sm text-gray-600">/person</span>
          </div>
          <div className="flex items-center">
            <StarIcon className="h-5 w-5 text-yellow-400" />
            <span className="ml-1 text-gray-600 font-bold">{experience.rating.toFixed(1)}</span>
          </div>
        </div>
        <button 
          onClick={onBookNow}
          className="mt-6 w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};