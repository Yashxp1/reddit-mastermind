import { GoogleGenAI } from '@google/genai';
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const gemini = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: {
          text: 'Dont add any kind of text formatting, just normal text, like you are writing to a person',
        },
      },
    });

    return response;
  } catch (error) {
    console.log('Gemini error: ', error);
  }
};
