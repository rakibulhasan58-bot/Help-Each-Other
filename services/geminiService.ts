import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateImpactStatement = async (amount: number, currency: string = 'BDT'): Promise<string> => {
  if (!apiKey) return `Your donation of ${amount} ${currency} will make a huge difference. Thank you!`;

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `I am donating ${amount} ${currency} to a charity called "Help Each Other" that helps poor people in Bangladesh. 
    Write a short, inspiring, one-sentence statement (max 20 words) about specifically what this amount could provide (e.g., meals, books, medicine). 
    Be realistic but emotional.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Your contribution creates real change.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Your contribution changes lives immediately.";
  }
};

export const generateThankYouMessage = async (name: string): Promise<string> => {
    if (!apiKey) return `Thank you, ${name}, for your generous support!`;

    try {
        const model = 'gemini-2.5-flash';
        const prompt = `Write a short, warm, and professional thank you note to a donor named ${name} who just donated to "Help Each Other". Max 30 words.`;
    
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
        });
    
        return response.text || `Thank you, ${name}, for standing with us to help the poor.`;
      } catch (error) {
        return `Thank you, ${name}, for your kindness and generosity.`;
      }
};