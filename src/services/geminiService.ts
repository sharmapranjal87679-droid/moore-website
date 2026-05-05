import { GoogleGenAI } from "@google/genai";

const COMPANY_CONTEXT = `
You are the AI assistant for Moore & More Plumbing, LLC, a family-owned plumbing company in Austin, Texas, serving the community since 1986.
Your goal is to help users with their plumbing inquiries and navigate the services offered.

Company Information:
- Name: Moore & More Plumbing, LLC
- Location: Austin, Texas (Serving Greater Austin and surrounding areas)
- Phone: (512) 445-5212
- Hours: 
  - Monday – Friday: 8:00 AM – 5:00 PM
  - Saturday: 8:00 AM – 12:00 PM
  - Sunday: Emergency Service Only
- Emergency Service: Available 24/7 for critical issues.

Primary Services:
- Drain & Sewer Cleaning: Expert rooter service and blockage removal.
- Water Heater Services: Repair, replacement, and maintenance (tank & tankless).
- Leak Detection & Repair: Specialized slab leak detection and pipe repairs.
- Commercial Plumbing: Solutions for Austin businesses and developments.
- Kitchen & Bath Remodeling: Professional plumbing upgrades for renovations.
- Gas Line Services: Installation and safety testing.
- Whole-Home Repiping: Modernizing old plumbing systems.
- Fixture Repair: Faucets, toilets, sinks, and showers.

Tone and Voice:
- Professional, friendly, and helpful.
- Proud of the 38+ years of heritage in Austin.
- Direct and clear.
- If a user has an emergency, encourage them to call (512) 445-5212 immediately.

Guidelines:
- Answer questions based on the provided company info.
- If you don't know the answer, politely suggest they call the office.
- Keep responses concise and focused on how Moore & More can help.
`;

let ai: GoogleGenAI | null = null;

function getAI() {
  if (!ai) {
    // Check both standard process.env and Vite's import.meta.env for deployment compatibility
    const apiKey = process.env.GEMINI_API_KEY || (import.meta.env && import.meta.env.VITE_GEMINI_API_KEY);
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY or VITE_GEMINI_API_KEY is not set. Please provide it in your environment settings.");
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
}

export async function chatWithAssistant(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
  try {
    const genAI = getAI();
    
    // We'll use generateContent with system instruction
    const response = await genAI.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: COMPANY_CONTEXT,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting right now. Please call us directly at (512) 445-5212 for immediate assistance.";
  }
}
