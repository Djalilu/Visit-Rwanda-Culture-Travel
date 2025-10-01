import { GoogleGenAI, Type } from "@google/genai";
import { Experience, ItineraryDay } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateItinerary(
  interests: string,
  duration: number,
  budget: string,
  experiences: Experience[]
): Promise<ItineraryDay[]> {
  const availableExperiences = experiences.map(e => `- ${e.title} (Location: ${e.location}, Category: ${e.category}, Price: $${e.price})`).join('\n');

  const prompt = `
    You are an expert travel planner for Rwanda. A user wants to create an itinerary.
    Please generate a day-by-day itinerary based on the following preferences and available experiences.
    Ensure the plan is logical, geographically sensible, and respects the user's budget.
    For each day, provide a short, catchy title and a list of 2-3 suggested activities.

    User Preferences:
    - Interests: ${interests}
    - Trip Duration: ${duration} days
    - Budget: ${budget} (Low, Medium, High)

    Available Experiences in Rwanda (for reference):
    ${availableExperiences}

    Generate a response in a valid JSON format according to the provided schema. The output should be an array of objects, where each object represents a day in the itinerary.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              day: { type: Type.NUMBER },
              title: { type: Type.STRING },
              activities: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["day", "title", "activities"]
          }
        }
      }
    });

    const jsonText = response.text.trim();
    const itinerary = JSON.parse(jsonText);
    return itinerary as ItineraryDay[];
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error("Failed to generate itinerary. Please check your API key and try again.");
  }
}
