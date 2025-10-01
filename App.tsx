import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryGrid } from './components/CategoryGrid';
import { ExperienceGrid } from './components/ExperienceGrid';
import { ItineraryPlannerModal } from './components/ItineraryPlannerModal';
import { experiences, categories } from './constants';
import { Experience } from './types';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

function App() {
  const [isPlannerModalOpen, setIsPlannerModalOpen] = useState(false);
  const [bookingExperience, setBookingExperience] = useState<Experience | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');

  const filteredExperiences = useMemo(() => {
    return experiences.filter((experience: Experience) => {
      const matchesSearch = experience.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            experience.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || experience.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header 
        onPlanTripClick={() => setIsPlannerModalOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={(e) => setSearchTerm(e.target.value)}
      />
      <main>
        <Hero onPlanTripClick={() => setIsPlannerModalOpen(true)} />
        <div id="experiences" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <CategoryGrid 
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <ExperienceGrid 
            experiences={filteredExperiences} 
            onBookNow={(experience) => setBookingExperience(experience)}
          />
        </div>
      </main>
      <Footer />
      {isPlannerModalOpen && (
        <ItineraryPlannerModal
          onClose={() => setIsPlannerModalOpen(false)}
          experiences={experiences}
        />
      )}
      {bookingExperience && (
        <BookingModal
          experience={bookingExperience}
          onClose={() => setBookingExperience(null)}
        />
      )}
    </div>
  );
}

export default App;