
import { GoogleGenAI } from "@google/genai";
import { APP_MODELS } from "../constants";

const handleApiError = (error: any) => {
  console.error("Gemini API Error:", error);
  const message = error?.message || String(error);
  
  if (message.includes("Requested entity was not found")) {
    return "KEY_NOT_FOUND_ERROR";
  }
  return message;
};

export const generateText = async (prompt: string, systemInstruction?: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: APP_MODELS.pro,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction || "You are Smart Bot, a helpful and friendly AI assistant.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (err) {
    throw new Error(handleApiError(err));
  }
};

export const generateImage = async (prompt: string, style: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const fullPrompt = `A high quality ${style} style image of: ${prompt}`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: fullPrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: "1K"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image generated in response parts");
  } catch (err) {
    throw new Error(handleApiError(err));
  }
};

export const generateVideo = async (prompt: string, aspectRatio: '16:9' | '9:16', onProgress?: (msg: string) => void) => {
  try {
    // Fresh instance for Veo to pick up the latest selected key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    onProgress?.("Initiating high-quality video generation...");
    
    // Explicitly ask for a longer sequence in the prompt to aim for user's 20s request
    const extendedPrompt = `${prompt}. Make this a long, cinematic sequence with continuous movement, high detail, 20 seconds feel.`;

    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: extendedPrompt,
      config: {
        numberOfVideos: 1,
        resolution: '1080p',
        aspectRatio: aspectRatio
      }
    });

    while (!operation.done) {
      onProgress?.("Rendering cinematic frames... (this takes 1-3 minutes)");
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Video URI not found in response");

    onProgress?.("Finalizing video file...");
    const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (err) {
    throw new Error(handleApiError(err));
  }
};
