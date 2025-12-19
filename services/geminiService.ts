
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeTextPersonality = async (text: string): Promise<AnalysisResult> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Analyze the following chat log and provide a detailed personality profile in JSON format.
    
    Chat Text:
    """
    ${text}
    """
    
    Required JSON structure:
    {
      "emotions": [{"emotion": "Joy", "value": 0-100}, {"emotion": "Anger", "value": 0-100}, ... (at least 5 emotions)],
      "stressScore": 0-100,
      "confidenceScore": 0-100,
      "traits": [{"trait": "Extroversion", "score": 0-100, "description": "short analysis"}],
      "funnySummary": "A roasting/funny 2-sentence summary of their personality based on the chat",
      "viralTagline": "A short viral-style hook like 'The Secretly Stressed Socialite'"
    }`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          emotions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                emotion: { type: Type.STRING },
                value: { type: Type.NUMBER }
              },
              required: ["emotion", "value"]
            }
          },
          stressScore: { type: Type.NUMBER },
          confidenceScore: { type: Type.NUMBER },
          traits: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                trait: { type: Type.STRING },
                score: { type: Type.NUMBER },
                description: { type: Type.STRING }
              },
              required: ["trait", "score", "description"]
            }
          },
          funnySummary: { type: Type.STRING },
          viralTagline: { type: Type.STRING }
        },
        required: ["emotions", "stressScore", "confidenceScore", "traits", "funnySummary", "viralTagline"]
      }
    }
  });

  const result = JSON.parse(response.text || '{}');
  return result;
};

export const editImageWithPrompt = async (base64Image: string, prompt: string, mimeType: string): Promise<string | null> => {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image,
            mimeType: mimeType,
          },
        },
        {
          text: `Edit this image based on the following instruction: ${prompt}. Maintain the original subject's identity but apply the requested visual changes.`,
        },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
