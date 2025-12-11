import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGiftSuggestions = async (
  receiverName: string,
  receiverLikes: string
): Promise<Array<{ title: string; description: string; priceRange: string }>> => {
  try {
    const prompt = `
      Suggest 3 creative and fun Secret Santa gift ideas for a person named ${receiverName} who likes: "${receiverLikes}".
      The event is at "Thai Angel Bar & Buds" in Bangkok, so the vibe is festive, fun, maybe slightly tropical or party-oriented.
      Keep the budget reasonable (around 300-1000 THB).
      Return the response in JSON format.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              priceRange: { type: Type.STRING }
            },
            required: ["title", "description", "priceRange"]
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error fetching gift suggestions:", error);
    // Return fallback suggestions if API fails
    return [
      {
        title: "Thai Angel Bar Voucher",
        description: "A voucher for drinks or food at the party venue.",
        priceRange: "500 THB"
      },
      {
        title: "Fun Party Accessories",
        description: "Glow sticks, funny glasses, or a Santa hat for the event.",
        priceRange: "300 THB"
      },
      {
        title: "Customized Mug",
        description: "A mug with a funny Christmas quote.",
        priceRange: "350 THB"
      }
    ];
  }
};
