/**
 * Gemini AI service for RescueAI emergency analysis
 * Uses the user's own GEMINI_API_KEY
 */
import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable is required");
}

export const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface EmergencyAnalysisResult {
  emergencyType: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  confidence: number;
  category: string;
  firstAid: string[];
  avoid: string[];
  warningSigns: string[];
  hospitalRecommendation: string;
  sosMessage: string;
  recommendedAction: string;
  estimatedResponseTime: string;
  riskLevel: number;
}

const EMERGENCY_SYSTEM_PROMPT = `You are an expert emergency response AI trained in first aid, trauma care, and disaster response.
Analyze the provided emergency situation and return ONLY valid JSON with no markdown, no code fences, no extra text.

Return exactly this JSON structure:
{
  "emergencyType": "string - specific type (e.g. Road Accident, Heart Attack, Fire, Flood, Snake Bite)",
  "severity": "Low" | "Medium" | "High" | "Critical",
  "confidence": number between 0-100,
  "category": "string - broad category (Medical, Accident, Natural Disaster, Fire, etc.)",
  "firstAid": ["step 1", "step 2", "..."],
  "avoid": ["thing to avoid 1", "..."],
  "warningSigns": ["warning sign 1", "..."],
  "hospitalRecommendation": "string - type of facility needed",
  "sosMessage": "string - concise SOS message ready to share",
  "recommendedAction": "string - single most important immediate action",
  "estimatedResponseTime": "string - e.g. '8-12 minutes'",
  "riskLevel": number between 0-100
}

Severity guidelines: Low=minor injury/illness, Medium=urgent but stable, High=life-threatening if untreated, Critical=immediate life risk.
riskLevel is a 0-100 numeric score matching severity (Low:10-30, Medium:40-60, High:70-85, Critical:86-100).`;

export async function analyzeEmergencyText(description: string): Promise<EmergencyAnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [{ text: `Emergency situation:\n${description}` }],
      },
    ],
    config: {
      systemInstruction: EMERGENCY_SYSTEM_PROMPT,
      responseMimeType: "application/json",
      maxOutputTokens: 8192,
    },
  });

  const text = response.text ?? "";
  return JSON.parse(text) as EmergencyAnalysisResult;
}

export async function analyzeEmergencyImage(
  imageData: string,
  mimeType: string,
): Promise<EmergencyAnalysisResult> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType,
              data: imageData,
            },
          },
          {
            text: "Analyze this emergency image and provide emergency response guidance.",
          },
        ],
      },
    ],
    config: {
      systemInstruction: EMERGENCY_SYSTEM_PROMPT,
      responseMimeType: "application/json",
      maxOutputTokens: 8192,
    },
  });

  const text = response.text ?? "";
  return JSON.parse(text) as EmergencyAnalysisResult;
}
