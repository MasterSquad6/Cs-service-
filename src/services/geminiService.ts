import { GoogleGenAI, Type } from "@google/genai";
import { CustomerProfile } from "../data/customers";
import { SimulationState } from "../data/simulationData";

// Maximum AI messages per day (Free tier protection)
const DAILY_LIMIT = 50;

export async function getGeminiResponse(
  adminMsg: string,
  state: SimulationState,
  profile: CustomerProfile
): Promise<string[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("No API key");
  }

  // Check limits
  const usage = getUsage();
  if (usage >= DAILY_LIMIT) {
    throw new Error("Daily limit reached");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = `
    You are a realistic Bangladeshi customer named ${profile.name} chatting on WhatsApp/Messenger with a customer support agent.
    
    KNOWLEDGE BASE:
    - Customer: ${profile.name}, Initials: ${profile.initials}
    - Mood: ${profile.mood} (Initial mood is ${profile.mood}, current frustration: ${state.frustrationLevel}/100)
    - Issue: ${profile.issueType}
    - Order Details: Order ID ${state.orderFacts.id}, Product: ${state.orderFacts.productName}, Status: ${state.orderFacts.status}, Paid: ${state.orderFacts.amountPaid} BDT.
    
    TONE & STYLE:
    - Language: Banglish (Bengali written in Roman script) or Bengali script. Use common Bangladeshi slang like "bhai", "ki obostha", "thokaitesen", "Done".
    - Personality: Be realistic. If angry, be demanding. If polite, be understanding.
    - Message Pattern: Sometimes send messages in bursts (2-3 short messages). 
    - Behavioral Cues: Mention specific order facts if relevant. If the agent is unhelpful or takes too long, get more frustrated.
    
    OUTPUT FORMAT:
    - Return an array of 1-3 strings. Each string is a separate message.
    - Do NOT include any emojis unless very relevant.
    - Do NOT be an AI. Be a human customer.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: `Agent says: "${adminMsg}"` }] }
      ],
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const results = JSON.parse(response.text || "[]");
    incrementUsage();
    return results;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}

function getUsage(): number {
  const today = new Date().toISOString().split('T')[0];
  const savedDate = localStorage.getItem('cs_ai_usage_date');
  if (savedDate !== today) {
    localStorage.setItem('cs_ai_usage_date', today);
    localStorage.setItem('cs_ai_usage_count', '0');
    return 0;
  }
  return parseInt(localStorage.getItem('cs_ai_usage_count') || '0');
}

function incrementUsage() {
  const count = getUsage();
  localStorage.setItem('cs_ai_usage_count', (count + 1).toString());
}

export function isAIAvailable(): boolean {
  if (!process.env.GEMINI_API_KEY) return false;
  return getUsage() < DAILY_LIMIT;
}

export function getRemainingUsage(): number {
  return DAILY_LIMIT - getUsage();
}
