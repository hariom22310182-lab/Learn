
import { GoogleGenAI, Type } from "@google/genai";
import { FullLesson } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function generateDarkLesson(topic: string): Promise<FullLesson> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Explain the topic "${topic}" using a 3-part series. 
    Format: 
    1. A cynical hook.
    2. Three core concepts explained simply but with dark humor, satire, and borderline inappropriate jokes.
    3. A cartoonish image description for each concept (e.g. "A skeleton wearing a party hat next to a black hole").
    4. A summary that acknowledges the futility of existence but the usefulness of this knowledge.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          hook: { type: Type.STRING },
          parts: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                explanation: { type: Type.STRING },
                humor: { type: Type.STRING },
                imagePrompt: { type: Type.STRING }
              },
              required: ["explanation", "humor", "imagePrompt"]
            }
          },
          summary: { type: Type.STRING }
        },
        required: ["topic", "hook", "parts", "summary"]
      }
    }
  });

  return JSON.parse(response.text);
}

export async function generateCartoonImage(prompt: string): Promise<string> {
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { text: `A vibrant, high-contrast dark humor cartoon illustration of: ${prompt}. Stylized like a twisted comic book or Rick and Morty aesthetic.` }
      ]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1"
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  return "https://picsum.photos/400/400";
}
