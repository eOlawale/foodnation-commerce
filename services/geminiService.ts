import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Using mock responses for ChatBot.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });


export const generateChatResponse = async (userMessage: string, chatHistory: { role: string; parts: { text: string }[] }[]): Promise<string> => {
    if (!API_KEY) {
        return new Promise(resolve => setTimeout(() => resolve("This is a mock response. Please set up your Gemini API key."), 1000));
    }

    try {
        const systemInstruction = "You are a friendly and helpful customer service chatbot for a food marketplace named 'foodnation'. Your goal is to answer customer questions about different restaurants, menu items, order status, and promotions. Be concise and friendly.";
        
        // FIX: Pass the full chat history to the model for conversational context.
        const contents = [
            ...chatHistory,
            {
                role: 'user' as const,
                parts: [{ text: userMessage }],
            },
        ];

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: contents,
            config: {
                systemInstruction: systemInstruction,
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error generating response from Gemini:", error);
        return "I'm sorry, I'm having trouble connecting. Please try again later.";
    }
};