// PROTOTYPES ONLY: a VITE_ key is visible to anyone who opens the site.
// for real projects call Gemini from a backend or a cloud function
// packages
import { GoogleGenAI } from '@google/genai';

const MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-flash-latest';

export async function generateText(prompt) {
	const client = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
	const response = await client.models.generateContent({ model: MODEL, contents: prompt });
	return response.text;
}
