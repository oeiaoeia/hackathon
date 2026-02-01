
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async getHealthTips(medications: any[]) {
    try {
      const medList = medications.map(m => `${m.name} (${m.dosage}) for ${m.why}`).join(', ');
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I am taking the following medications: ${medList}. Can you give me one short, practical "Did you know?" tip for optimizing my health routine based on these? Keep it under 30 words.`,
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Taking Vitamin D with a meal containing healthy fats can significantly improve absorption!";
    }
  }

  async analyzeSymptom(symptom: string) {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `The user reports this symptom: "${symptom}". Provide a brief, supportive, and non-diagnostic response. Suggest whether they should log this in their care journal or contact their doctor.`,
      });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I recommend logging this symptom in your Knowledge Log and sharing it with your care team during your next check-up.";
    }
  }
}

export const geminiService = new GeminiService();
