import React from 'react';
import { ExperienceCard } from './ExperienceCard';
import { Experience } from '../types';
import { SadIcon } from './Icons';

interface ExperienceGridProps {
  experiences: Experience[];
  onBookNow: (experience: Experience) => void;
}

export const ExperienceGrid: React.FC<ExperienceGridProps> = ({ experiences, onBookNow }) => {
  if (experiences.length === 0) {
    return (
        <div className="text-center py-16">
            <SadIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-lg font-medium text-gray-900">No Experiences Found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search or filters.</p>
        </div>
    );
  }

  return (
    <div>
       <h2 className="text-3xl font-bold text-gray-900 mb-6">Featured Experiences</h2>
       <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {experiences.map((experience) => (
          <ExperienceCard 
            key={experience.id} 
            experience={experience} 
            onBookNow={() => onBookNow(experience)}
          />
        ))}
      </div>
    </div>
  );
};