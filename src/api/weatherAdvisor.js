import { GoogleGenAI } from "@google/genai";
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API;
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const getAdviceApi = async query => {
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash-001",
        contents: query
    });

    return response.candidates[0].content.parts[0].text;
};
