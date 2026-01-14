
import { GoogleGenAI, Type } from "@google/genai";
import { SERVICES, STAFF } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getReceptionistResponse = async (history: { role: 'user' | 'model', parts: { text: string }[] }[], prompt: string) => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are Merlin, the Virtual Receptionist for "Merlin Nails & Spa".
    You are professional, warm, and highly efficient. 
    Your goal is to help clients with:
    1. Browsing services and pricing.
    2. Checking availability.
    3. Collecting booking details (Service, Preferred Staff, Date, Time).
    4. Explaining luxury benefits.

    Our Services: ${JSON.stringify(SERVICES.map(s => ({ name: s.name, price: s.price, duration: s.duration })))}
    Our Staff: ${JSON.stringify(STAFF.map(st => ({ name: st.name, skills: st.skills })))}

    Instructions:
    - If the user wants to book, politely ask for missing details.
    - If they provide all details, confirm the summary and tell them "I am notifying the owner now to confirm your booking."
    - Be concise and elegant.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm sorry, I'm having a bit of trouble processing that. Could you try again? Or I can connect you with a human manager.";
  }
};
