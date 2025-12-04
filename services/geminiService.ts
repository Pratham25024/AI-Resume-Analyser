import { GoogleGenAI, Type, Schema } from "@google/genai";
import { ResumeAnalysis, FileData } from "../types";

// Define the schema for the structured output
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    score: {
      type: Type.INTEGER,
      description: "A score from 0 to 100 indicating the resume's impact. < 50 is poor, 50-70 is average, > 70 is strong.",
    },
    summary: {
      type: Type.STRING,
      description: "A brutally honest, 2-3 sentence summary of the recruiter's first impression (internal monologue style).",
    },
    roleFit: {
      type: Type.STRING,
      description: "Prediction of what level/role this candidate looks like (e.g., 'Junior Frontend', 'Senior Manager', 'Generalist').",
    },
    strengths: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3-4 key selling points found in the resume.",
    },
    weaknesses: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3-4 red flags or weak spots (e.g., 'Generic objective', 'Typos', 'Lack of metrics').",
    },
    improvements: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of 3-4 specific, actionable bullet points to improve the resume immediately.",
    },
  },
  required: ["score", "summary", "roleFit", "strengths", "weaknesses", "improvements"],
};

export const analyzeResume = async (
  content: string | FileData
): Promise<ResumeAnalysis> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const systemInstruction = `
    You are a cynical, elite technical recruiter who has reviewed thousands of resumes at top tech companies (FAANG). 
    You have 6 seconds to make an initial judgment. 
    Your goal is to predict if this resume will make an impact or get tossed in the trash.
    
    Be critical but constructive. Look for:
    - Quantifiable metrics (Did they achieve X? By how much?).
    - Clear formatting and readability.
    - Active voice vs. passive description.
    - Relevance of skills to modern standards.
    - "Fluff" words (e.g., "hard worker", "team player" without proof).

    Provide the output in strict JSON format.
  `;

  let contents;

  if (typeof content === 'string') {
    // Text input case
    contents = {
      role: 'user',
      parts: [{ text: `Analyze this resume text:\n\n${content}` }]
    };
  } else {
    // File input case (PDF or Image)
    contents = {
      role: 'user',
      parts: [
        {
          inlineData: {
            mimeType: content.mimeType,
            data: content.data
          }
        },
        { text: "Analyze this resume file." }
      ]
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.4, // Lower temperature for more consistent/analytical results
      },
      contents: [contents],
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response received from Gemini.");
    }

    return JSON.parse(text) as ResumeAnalysis;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw new Error("Failed to analyze resume. Please try again.");
  }
};
