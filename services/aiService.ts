
import { GoogleGenAI, Type } from "@google/genai";
import { Quote } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const semanticSearch = async (query: string, quotes: Quote[]): Promise<string[]> => {
  // We use a high-performance distillation for the large dataset
  // We focus on text, author, and category to minimize token usage while maintaining intent.
  const context = quotes.map(q => `[${q.id}] ${q.text} (${q.author}) - ${q.category}`).join('\n');

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the following query and find the most relevant entries from the provided list of quotes. 
    Look for conceptual similarities, themes, and emotional resonance even if keywords don't match exactly.
    
    Query: "${query}"
    
    Quotes Data:
    ${context}
    
    Return exactly the top 15 most relevant IDs as a raw JSON array of strings. 
    Only return the JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      },
      thinkingConfig: { thinkingBudget: 0 } // Flash doesn't need much thinking for retrieval
    }
  });

  try {
    const ids = JSON.parse(response.text || "[]");
    return ids;
  } catch (e) {
    console.error("Failed to parse AI search results", e);
    return [];
  }
};
