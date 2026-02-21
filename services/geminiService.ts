
import { GoogleGenAI, Type } from "@google/genai";
import { DesignIdea } from "../types";

// Initialize AI with the environment key
const getAI = () => new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || process.env.API_KEY || '' });

export const getDesignIdeas = async (prompt: string, useSearch: boolean = false): Promise<DesignIdea> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `ผู้ใช้กำลังต้องการไอเดียสำหรับงานออกแบบ: "${prompt}". 
    ช่วยคิดคอนเซปต์งานออกแบบ สีที่ควรใช้ และคำแนะนำเทคนิคสำหรับร้านทำป้าย/สติกเกอร์/โลโก้ 
    ตอบกลับเป็น JSON ภาษาไทย`,
    config: {
      tools: useSearch ? [{ googleSearch: {} }] : undefined,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          concept: { type: Type.STRING },
          colorPalette: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          tips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["title", "concept", "colorPalette", "tips"]
      }
    }
  });

  return JSON.parse(response.text.trim());
};

export const getNearbyServices = async (prompt: string, location?: { latitude: number, longitude: number }): Promise<string> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `ค้นหาสถานที่หรือบริการที่เกี่ยวข้องกับ: "${prompt}" ในบริเวณใกล้เคียง`,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: location
        }
      }
    }
  });

  return response.text;
};

export const generateImage = async (prompt: string, size: "1K" | "2K" | "4K" = "1K"): Promise<string | null> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: prompt }]
    },
    config: {
      imageConfig: {
        aspectRatio: "1:1",
        imageSize: size
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
};
