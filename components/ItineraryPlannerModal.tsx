import React, { useState, useCallback } from 'react';
import { generateItinerary } from '../services/geminiService';
import { Experience, ItineraryDay } from '../types';
import { LoadingSpinner } from './LoadingSpinner';
import { CloseIcon, WandIcon, SparklesIcon, CalendarIcon } from './Icons';

interface ItineraryPlannerModalProps {
  onClose: () => void;
  experiences: Experience[];
}

export const ItineraryPlannerModal: React.FC<ItineraryPlannerModalProps> = ({ onClose, experiences }) => {
  const [interests, setInterests] = useState('');
  const [duration, setDuration] = useState(3);
  const [budget, setBudget] = useState('Medium');
  const [itinerary, setItinerary] = useState<ItineraryDay[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    try {
      const result = await generateItinerary(interests, duration, budget, experiences);
      setItinerary(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [interests, duration, budget, experiences]);

  const renderForm = () => (
    <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        <div>
          <label htmlFor="interests" className="block text-sm font-medium text-gray-700">
            What are your interests? (e.g., wildlife, history, adventure)
          </label>
          <div className="mt-1">
            <textarea
              id="interests"
              name="interests"
              rows={3}
              className="shadow-sm focus:ring-green-500 focus:border-green-500 block w-full sm:text-sm border-gray-300 rounded-md"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="e.g. Gorilla trekking, local food, and cultural history"
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
                Trip Duration (days)
              </label>
              <input
                type="number"
                name="duration"
                id="duration"
                min="1"
                max="14"
                className="mt-1 focus:ring-green-500 focus:border-green-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                required
              />
            </div>
            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-gray-700">
                Budget
              </label>
              <select
                id="budget"
                name="budget"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
        </div>
      </div>
      <div className="mt-8 pt-5">
        <div className="flex justify-end">
          <button
            type="submit"
            className="w-full flex justify-center items-center ml-3 inline-flex justify-center py-3 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            disabled={isLoading}
          >
            {isLoading ? <LoadingSpinner /> : <><WandIcon className="w-5 h-5 mr-2" /> Generate Itinerary</>}
          </button>
        </div>
      </div>
    </form>
  );

  const renderItinerary = () => (
    <div className="space-y-6">
        <div className="text-center">
            <SparklesIcon className="mx-auto h-10 w-10 text-green-500" />
            <h3 className="text-2xl font-bold text-gray-900 mt-2">Your Personalized Rwandan Adventure</h3>
            <p className="text-gray-500">Here is a suggested itinerary crafted just for you.</p>
        </div>
      <div className="flow-root h-[400px] overflow-y-auto pr-2 -mr-4">
        <ul className="-mb-8">
          {itinerary?.map((day, dayIdx) => (
            <li key={day.day}>
              <div className="relative pb-8">
                {dayIdx !== itinerary.length - 1 ? (
                  <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                ) : null}
                <div className="relative flex space-x-3">
                  <div>
                    <span className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center ring-8 ring-white">
                      <CalendarIcon className="h-5 w-5 text-white" />
                    </span>
                  </div>
                  <div className="min-w-0 flex-1 pt-1.5">
                    <p className="text-sm text-gray-500">Day {day.day}</p>
                    <p className="font-medium text-gray-900">{day.title}</p>
                    <ul className="mt-2 list-disc list-inside text-sm text-gray-600 space-y-1">
                        {day.activities.map((activity, i) => <li key={i}>{activity}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
       <div className="mt-5 sm:mt-6">
          <button
            type="button"
            className="inline-flex justify-center w-full rounded-md border border-transparent shadow-sm px-4 py-2 bg-green-600 text-base font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 sm:text-sm"
            onClick={onClose}
          >
            Close
          </button>
        </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50 transition-opacity">
      <div className="relative bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold text-gray-900">AI Itinerary Planner</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">
          {isLoading && <div className="flex justify-center items-center h-64"><LoadingSpinner text="Crafting your journey..." /></div>}
          {error && <div className="text-red-600 bg-red-100 p-4 rounded-md">{error}</div>}
          {!isLoading && !error && (itinerary ? renderItinerary() : renderForm())}
        </div>
      </div>
    </div>
  );
};
