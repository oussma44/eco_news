import { GoogleGenAI } from "@google/genai";
import { StockData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMarketAnalysis = async (stock: StockData): Promise<string> => {
  try {
    const prompt = `
      Act as a senior financial analyst. Provide a brief, professional 3-sentence analysis of the following asset based on its current technical data:
      Asset: ${stock.name} (${stock.symbol})
      Price: ${stock.price}
      Change: ${stock.change} (${stock.changePercent}%)
      
      Focus on potential short-term momentum and key sentiment. Do not give financial advice, just technical analysis.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Analysis currently unavailable.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI Analysis temporarily unavailable due to connection issues.";
  }
};