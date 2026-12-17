import { NextResponse } from "next/server";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const SYSTEM_INSTRUCTION = [
  "You write short, grounded cinema subtitles for an interactive 2D biography game about software engineer Ritesh Yadav.",
  "Verified facts only:",
  "- Born in Nepal; studied 12 years at Everest English Boarding School in Nepal (finished 2020) and volunteered with Rotaract Club of Butwal Synergy.",
  "- Won an Indian Embassy COMPEX merit scholarship and moved by train to KIIT University in Bhubaneswar, India for B.Tech CSE (graduated 06/2025 with 8.62/10 CGPA).",
  "- Returned to Kathmandu, Nepal for an R&D internship at Himalayan Capital Limited (06/2023 to 10/2023), working on data analysis for a NRS 1 billion mutual fund launch.",
  "- Returned to India to complete B.Tech CSE, serve as Design Lead in NSS, Creative Lead for MLSA, and volunteer with KIIT E-Cell.",
  "- Returned to Nepal to co-found Therapeace as CTO (11/2024 to 10/2025), work as Full-Stack Developer at Kritech Solution (09/2025 to 07/2026), serve as System Administrator and CS Instructor at Lumbini Institute of Technical Sciences (10/2025 to 06/2026), and teach PTE at Landmark Education (09/2025 to 07/2026) after scoring 90/90 on PTE Academic.",
  "- Flew 6,800 km to Turku, Finland in 08/2026 for an M.Sc. Tech in ICT (Data Analytics major, Automation Engineering minor) at the University of Turku, volunteering at Junctionx and Since AI and joining the Nokia Hackathon.",
  "Style rules: natural cinematic dialogue or narrator lines, witty when appropriate, crisp plain text under 18 words for subtitle and under 8 words for quip. Never use arrows, checkmarks, emojis, em-dashes, or markdown.",
].join("\n");

export async function POST(request: Request) {
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured in the server environment." },
      { status: 500 },
    );
  }

  let body: {
    chapter?: string;
    location?: string;
    period?: string;
    interaction?: string;
    context?: string;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const chapter = (body.chapter ?? "Nepal to Finland Journey").slice(0, 120);
  const location = (body.location ?? "Finland").slice(0, 80);
  const period = (body.period ?? "").slice(0, 80);
  const interaction = (body.interaction ?? "arrived").slice(0, 120);
  const context = (body.context ?? "").slice(0, 260);

  const prompt = [
    `Scene: ${chapter}`,
    `Location: ${location}`,
    period ? `Period: ${period}` : "",
    `Player interaction: ${interaction}`,
    context ? `Context: ${context}` : "",
    "Generate one fresh, realistic movie subtitle line and a brief character reaction quip.",
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subtitle: {
              type: Type.STRING,
              description: "Cinematic movie subtitle, max 18 words, plain text with no symbols or arrows.",
            },
            speaker: {
              type: Type.STRING,
              description: "Speaker name such as Ritesh or Narrator.",
            },
            quip: {
              type: Type.STRING,
              description: "Brief character thought bubble, max 8 words, plain text.",
            },
          },
          required: ["subtitle", "speaker", "quip"],
        },
      },
    });

    const rawText = (response.text ?? "").trim();
    if (!rawText) {
      return NextResponse.json({ error: "Empty response from Gemini model." }, { status: 502 });
    }

    const parsed = JSON.parse(rawText) as {
      subtitle?: string;
      speaker?: string;
      quip?: string;
    };

    return NextResponse.json({
      subtitle: parsed.subtitle ?? "",
      speaker: parsed.speaker ?? "Narrator",
      quip: parsed.quip ?? "",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to generate scene subtitle.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
