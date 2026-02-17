import { GoogleGenAI } from "@google/genai";
import { Task } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateMotivationalQuote = async (
  completedCount: number,
  totalCount: number,
  isBehind: boolean
): Promise<string> => {
  try {
    const prompt = `
      The user is using a task tracking app.
      Context: They have completed ${completedCount} out of ${totalCount} tasks today.
      Status: They are currently ${isBehind ? "behind schedule" : "on track or ahead"}.
      
      Generate a short, punchy, and modern motivational quote or cheer-up message. 
      Do not use flowery language. Keep it direct and energetic. Max 25 words.
      If they are behind, be encouraging but firm. If ahead, celebrate it.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Keep pushing forward!";
  } catch (error) {
    console.error("Error generating quote:", error);
    return "Focus on the step in front of you, not the whole staircase.";
  }
};

export const generateDailyReview = async (tasks: Task[]): Promise<string> => {
  try {
    const completed = tasks.filter(t => t.isCompleted);
    const pending = tasks.filter(t => !t.isCompleted);
    
    const prompt = `
      Review the user's daily performance based on these tasks:
      Completed: ${completed.map(t => t.title).join(", ") || "None"}
      Pending: ${pending.map(t => t.title).join(", ") || "None"}
      
      Provide a constructive 3-sentence review. 
      1. Acknowledge what was done.
      2. Point out what needs attention.
      3. Give a specific strategy for tomorrow.
      Keep the tone professional yet warm.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Great effort today. Review your pending tasks and prioritize the most important one for tomorrow morning.";
  } catch (error) {
    console.error("Error generating review:", error);
    return "Unable to generate review at this moment. Keep tracking!";
  }
};
