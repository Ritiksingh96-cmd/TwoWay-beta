import { generateText } from "ai"

interface TripData {
  source: string
  destination: string
  dates: string
  budget: number
  travelers: number
}

export async function generateTripPlan(tripData: TripData) {
  const prompt = `You are an expert travel planner. Create a detailed, budget-optimized itinerary for a trip.

Trip Details:
- From: ${tripData.source}
- To: ${tripData.destination}
- Duration: ${tripData.dates} days
- Budget: $${tripData.budget}
- Travelers: ${tripData.travelers}

Provide a realistic breakdown with:
1. Accommodation costs and type
2. Transport costs
3. Daily activities with costs
4. Total cost estimation
5. Day-by-day itinerary

Return as JSON with this structure:
{
  "title": "Trip to [destination]",
  "totalCost": number,
  "itinerary": [{"day": number, "activities": ["activity1", "activity2"], "cost": number}],
  "accommodation": {"type": "string", "price": number, "nights": number},
  "transport": {"type": "string", "price": number},
  "breakdown": {"accommodation": number, "transport": number, "activities": number, "buffer": number}
}

Make it realistic and practical.`

  try {
    const { text } = await generateText({
      model: "openai/gpt-4-mini",
      prompt,
      temperature: 0.7,
    })

    // Parse the JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      throw new Error("No JSON found in response")
    }

    const parsed = JSON.parse(jsonMatch[0])
    return parsed
  } catch (error) {
    console.error("Error generating trip plan:", error)
    // Return a mock trip plan for demo purposes
    return generateMockTripPlan(tripData)
  }
}

function generateMockTripPlan(data: TripData) {
  const daysPerItinerary = Math.max(1, Number.parseInt(data.dates) || 5)
  const accommodationCost = (data.budget * 0.35) / daysPerItinerary
  const transportCost = (data.budget * 0.25) / data.travelers
  const activitiesPerDay = (data.budget * 0.3) / daysPerItinerary
  const bufferCost = data.budget * 0.1

  return {
    title: `${data.destination} Adventure`,
    totalCost: Math.round(
      accommodationCost * daysPerItinerary + transportCost + activitiesPerDay * daysPerItinerary + bufferCost,
    ),
    itinerary: Array.from({ length: daysPerItinerary }, (_, i) => ({
      day: i + 1,
      activities: [
        i === 0 ? `Arrival in ${data.destination}` : `Day ${i + 1} exploration`,
        `Local dining experience`,
        `Cultural activity`,
      ],
      cost: Math.round(activitiesPerDay),
    })),
    accommodation: {
      type: "4-star verified hotel",
      price: Math.round(accommodationCost),
      nights: daysPerItinerary,
    },
    transport: {
      type: "Airport transfer + local transport",
      price: Math.round(transportCost),
    },
    breakdown: {
      accommodation: Math.round(accommodationCost * daysPerItinerary),
      transport: Math.round(transportCost),
      activities: Math.round(activitiesPerDay * daysPerItinerary),
      buffer: Math.round(bufferCost),
    },
  }
}
