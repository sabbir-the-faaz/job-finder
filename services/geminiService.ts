import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { JobPosting } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize specific Gemini model as per requirements
const ai = new GoogleGenAI({ apiKey });

export const analyzeJob = async (job: JobPosting): Promise<string> => {
  if (!apiKey) return "API Key is missing. Cannot generate insights.";

  const prompt = `
    Analyze this job posting for the Bangladeshi market context:
    Role: ${job.title} at ${job.company.name}
    Location: ${job.location.area}, ${job.location.city} (${job.location.type})
    Salary: ${job.salary.min} - ${job.salary.max} ${job.salary.currency}
    
    Please provide a brief, bulleted "Intelligence Report" (max 100 words) covering:
    1. Is the salary competitive for Dhaka/Bangladesh standards?
    2. Key skills likely required (infer from title).
    3. Interview focus tip.
    
    Format as HTML list items <li> without the <ul> wrapper.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "No insights generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Unable to generate insights at this time.";
  }
};
