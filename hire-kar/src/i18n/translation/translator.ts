import { GoogleGenerativeAI } from "@google/generative-ai";

// Your Gemini API key
const genAI = new GoogleGenerativeAI(process.env.EXPO_PUBLIC_GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export async function translateText(text: string, targetLang: string) {
  try {
    const prompt = `Translate the following text into ${targetLang} (only the translated text, no explanations):
"${text}"`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (error) {
    console.error("Translation error:", error);
    return text; // fallback to original text
  }
}
