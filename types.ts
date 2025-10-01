import React from 'react';

export interface Experience {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  location: string;
  price: number;
  rating: number;
}

export interface Category {
  id: string;
  title: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}
