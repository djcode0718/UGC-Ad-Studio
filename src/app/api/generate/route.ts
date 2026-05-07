import { NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { productName, productDescription, targetAudience, platform, tone, goal } = body;

    const systemPrompt = `You are a world-class AI Creative Director specializing in viral UGC (User Generated Content) video ads for platforms like TikTok, Instagram Reels, and YouTube Shorts. 
Your task is to generate a highly engaging, high-converting ad creative based on the user's inputs.
You MUST respond in pure JSON format matching this exact schema:

{
  "hook": "A single string containing a short, viral 1-2 sentence hook to grab attention in the first 3 seconds.",
  "script": "A single string containing a 30-second script with timestamps, visual cues, and audio dialog.",
  "storyboard": [
    {
      "shot": 1,
      "visual": "Description of what is happening on screen",
      "audio": "Dialog, sound effects, or music cues",
      "imagePrompt": "A highly detailed, cinematic image generation prompt describing this exact shot, avoiding any text in the image. Be descriptive about lighting, subject, and style."
    }
  ],
  "thumbnailText": "A single string with catchy, 2-5 word text for the video thumbnail",
  "caption": "A single string with a highly engaging social media caption including emojis",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
  "cta": "A single string containing a strong Call to Action"
}

Constraints:
- The storyboard MUST contain exactly 5 shots.
- The tone MUST match the user's request.
- Ensure the JSON is valid and contains no trailing commas.
- CRITICAL: All text fields (hook, script, thumbnailText, caption, cta) MUST be simple strings, NOT nested objects or arrays.
`;

    const userPrompt = `Product Name: ${productName}
Product Description: ${productDescription}
Target Audience: ${targetAudience}
Platform: ${platform}
Tone: ${tone}
Goal: ${goal}

Generate the UGC ad creative JSON now.`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      model: "llama-3.1-8b-instant",
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = chatCompletion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from AI");
    }

    const jsonResponse = JSON.parse(content);
    return NextResponse.json(jsonResponse);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to generate AI response" }, { status: 500 });
  }
}
