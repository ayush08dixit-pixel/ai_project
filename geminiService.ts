
import { GoogleGenAI } from "@google/genai";
import { fileToGenerativePart } from '../utils/imageHelper';

export const generateCaptionFromImage = async (
  imageFile: File,
  onApiKeyError: () => void
): Promise<string> => {
  const API_KEY = process.env.API_KEY;

  if (!API_KEY) {
    onApiKeyError();
    throw new Error("API key not selected or available in the environment.");
  }
  
  // Initialize the client just before the call to ensure the latest key is used.
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  try {
    const imagePart = await fileToGenerativePart(imageFile);

    // FIX: Changed `contents` to be a single Content object instead of an array.
    // This is the more common and direct way to make a single multimodal request.
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          imagePart,
          { text: "Describe this image in a clear and concise caption." }
        ]
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("API returned an empty response.");
    }
    return text.trim();
  } catch (error) {
    // Check for a specific error message that indicates an invalid API key.
    if (error instanceof Error && error.message.includes("Requested entity was not found.")) {
      onApiKeyError();
    }
    console.error("Error generating caption with Gemini:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
};
