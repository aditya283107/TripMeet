import OpenAI from "openai";
import { NextResponse } from "next/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { destination, days, budget, style } = await req.json();

    // 🔥 Structured prompt for UI cards
    const prompt = `
Create a clean travel itinerary.

Format STRICTLY like this:

Day 1:
- Activity 1
- Activity 2

Day 2:
- Activity 1
- Activity 2

Rules:
- Do NOT write paragraphs
- Use bullet points only
- Keep it short and clean
- Include places, food, and tips

Details:
Destination: ${destination}
Days: ${days}
Budget: ₹${budget}
Style: ${style}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are a professional travel planner.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    return NextResponse.json({
      result: response.choices[0].message.content,
    });

  } catch (error: any) {
    // 🔴 FULL ERROR LOG (VERY IMPORTANT)
    console.error("FULL ERROR:", error);

    return NextResponse.json(
      {
        error: error.message || "Failed to generate plan",
      },
      { status: 500 }
    );
  }
}