import { GoogleGenAI } from '@google/genai';

async function* main(prompt: string) {
  try {
    const ai = new GoogleGenAI({
      apiKey: import.meta.env.VITE_GEMINI_API_KEY,
    });

    const model = 'gemini-2.5-pro';
    const contents = [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ];

    // Use streaming API
    const response = await ai.models.generateContentStream({
      model,
      contents,
    });

    // Yield each chunk as it arrives
    for await (const chunk of response) {
      if (chunk.text) {
        yield chunk.text;
      }
    }
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    yield 'Sorry, I encountered an error. Please try again.';
  }
}

export default main;
