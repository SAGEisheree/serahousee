import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import OpenAI from "openai";

export const dynamic = 'force-dynamic';

function parseJSONResponse(responseText: string): { slugs: string[], missing: any[] } {
  let cleanText = responseText.trim();
  // Strip markdown code block wrappers if any
  if (cleanText.startsWith("```")) {
    const match = cleanText.match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
    if (match) {
      cleanText = match[1].trim();
    }
  }
  try {
    const obj = JSON.parse(cleanText);
    return {
      slugs: Array.isArray(obj.slugs) ? obj.slugs : [],
      missing: Array.isArray(obj.missing) ? obj.missing : []
    };
  } catch (e) {
    console.error("JSON parse failed for response:", cleanText);
    return { slugs: [], missing: [] };
  }
}

async function getAISearchResults(q: string, itemsSummary: any[]): Promise<{ slugs: string[], missing: { name: string, link: string }[] }> {
  // 1. Try Gemini if GEMINI_API_KEY is available
  if (process.env.GEMINI_API_KEY) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are an intelligent search assistant for a marketplace. Your task is to find items that are semantically related to the user's search query, and also identify missing parts, tools, or ingredients needed to complete the project/query.
                     
Rules:
- Under "slugs": Return candidate slugs of available items semantically matching the query.
- Under "missing": Return a list of standard components, tools, or parts needed to complete the query/project but are NOT in the available items.
- For each missing item, generate a valid online search shopping URL under "link" (e.g. Google Shopping search URL formatted as https://www.google.com/search?tbm=shop&q=item+name).
- Limit "slugs" to 10 items.
- Limit "missing" to 5 items.
- Return ONLY a raw JSON object matching the format below. No markdown wrappers.

Format:
{
  "slugs": ["slug1", "slug2"],
  "missing": [
    {
      "name": "Item Name",
      "link": "https://www.google.com/search?tbm=shop&q=item+name"
    }
  ]
}

Available items:
${JSON.stringify(itemsSummary, null, 2)}

User search query: "${q}"`,
                  },
                ],
              },
            ],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.3,
            },
          }),
        }
      );
      if (response.ok) {
        const data = await response.json();
        const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text || "{}";
        return parseJSONResponse(responseText);
      } else {
        const errText = await response.text();
        console.error("Gemini API call failed with response:", errText);
      }
    } catch (e) {
      console.error("Gemini search failed:", e);
    }
  }

  // 2. Try OpenAI if OPENAI_API_KEY is available
  if (process.env.OPENAI_API_KEY) {
    try {
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are an intelligent search assistant for a marketplace. Your task is to find items that are semantically related to the user's search query, and identify missing materials needed to complete the query.
 
Rules:
- Under "slugs": Return candidate slugs of available items semantically matching the query.
- Under "missing": Return a list of standard components/parts needed to complete the query/project but are NOT in the available items.
- For each missing item, generate a valid online search shopping URL under "link" (e.g. Google Shopping search URL formatted as https://www.google.com/search?tbm=shop&q=item+name).
- Limit "slugs" to 10 items.
- Limit "missing" to 5 items.
- Return ONLY a JSON object matching the format below.

Format:
{
  "slugs": ["slug1", "slug2"],
  "missing": [
    {
      "name": "Item Name",
      "link": "https://www.google.com/search?tbm=shop&q=item+name"
    }
  ]
}`
          },
          {
            role: "user",
            content: `Search query: "${q}"\n\nAvailable items:\n${JSON.stringify(itemsSummary, null, 2)}`
          }
        ],
        temperature: 0.3,
      });
      const responseText = completion.choices[0]?.message?.content || "{}";
      return parseJSONResponse(responseText);
    } catch (e) {
      console.error("OpenAI search failed:", e);
    }
  }

  // 3. Try Grok if GROK_API_KEY is available
  if (process.env.GROK_API_KEY) {
    const openai = new OpenAI({
      apiKey: process.env.GROK_API_KEY,
      baseURL: "https://api.x.ai/v1",
    });
    try {
      const completion = await openai.chat.completions.create({
        model: "grok-2",
        messages: [
          {
            role: "system",
            content: `You are an intelligent search assistant for a marketplace. Your task is to find items that are semantically related to the user's search query, and identify missing materials needed to complete the query.
 
Rules:
- Under "slugs": Return candidate slugs of available items semantically matching the query.
- Under "missing": Return a list of standard components/parts needed to complete the query/project but are NOT in the available items.
- For each missing item, generate a valid online search shopping URL under "link" (e.g. Google Shopping search URL formatted as https://www.google.com/search?tbm=shop&q=item+name).
- Limit "slugs" to 10 items.
- Limit "missing" to 5 items.
- Return ONLY a JSON object matching the format below.

Format:
{
  "slugs": ["slug1", "slug2"],
  "missing": [
    {
      "name": "Item Name",
      "link": "https://www.google.com/search?tbm=shop&q=item+name"
    }
  ]
}`
          },
          {
            role: "user",
            content: `Search query: "${q}"\n\nAvailable items:\n${JSON.stringify(itemsSummary, null, 2)}`
          }
        ],
        temperature: 0.3,
      });
      const responseText = completion.choices[0]?.message?.content || "{}";
      return parseJSONResponse(responseText);
    } catch (e) {
      console.error("Grok search failed (grok-2):", e);
      // Fallback to grok-beta just in case
      try {
        const completion = await openai.chat.completions.create({
          model: "grok-beta",
          messages: [
            {
              role: "system",
              content: `You are an intelligent search assistant for a marketplace. Your task is to find items that are semantically related to the user's search query, and identify missing materials needed to complete the query.
 
Rules:
- Under "slugs": Return candidate slugs of available items semantically matching the query.
- Under "missing": Return a list of standard components/parts needed to complete the query/project but are NOT in the available items.
- For each missing item, generate a valid online search shopping URL under "link" (e.g. Google Shopping search URL formatted as https://www.google.com/search?tbm=shop&q=item+name).
- Limit "slugs" to 10 items.
- Limit "missing" to 5 items.
- Return ONLY a JSON object matching the format below.

Format:
{
  "slugs": ["slug1", "slug2"],
  "missing": [
    {
      "name": "Item Name",
      "link": "https://www.google.com/search?tbm=shop&q=item+name"
    }
  ]
}`
            },
            {
              role: "user",
              content: `Search query: "${q}"\n\nAvailable items:\n${JSON.stringify(itemsSummary, null, 2)}`
            }
          ],
          temperature: 0.3,
        });
        const responseText = completion.choices[0]?.message?.content || "{}";
        return parseJSONResponse(responseText);
      } catch (fallbackErr) {
        console.error("Grok search fallback failed (grok-beta):", fallbackErr);
        throw fallbackErr;
      }
    }
  }

  throw new Error("No AI API keys configured or all AI calls failed");
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams.get("q") || "";

  if (!q || q.length < 2) {
    return NextResponse.json({ sellers: [], aiFeedback: { missing: [] } });
  }

  try {
    const db = await connectToDatabase();
    const collection = db.collection("sellers");
    const allSellers = await collection.find({}).limit(100).toArray();

    const itemsSummary = allSellers.map(s => ({
      name: s.name,
      description: s.description,
      slug: s.slug,
    }));

    let searchResult: { slugs: string[], missing: { name: string, link: string }[] } = { slugs: [], missing: [] };
    try {
      searchResult = await getAISearchResults(q, itemsSummary);
    } catch (aiErr) {
      console.error("AI search failed, using regex fallback:", aiErr);
      const fallbackSlugs = allSellers
        .filter(s =>
          (s.name || "").toLowerCase().includes(q.toLowerCase()) ||
          (s.description || "").toLowerCase().includes(q.toLowerCase())
        )
        .map(s => s.slug);
      searchResult = { slugs: fallbackSlugs, missing: [] };
    }

    const relevantSellers = allSellers.filter(s => searchResult.slugs.includes(s.slug));
    return NextResponse.json({
      sellers: relevantSellers,
      aiFeedback: {
        missing: searchResult.missing || []
      }
    });
  } catch (err) {
    console.error("Endpoint execution error:", err);
    try {
      const db = await connectToDatabase();
      const collection = db.collection("sellers");
      const filter = {
        $or: [
          { name: { $regex: q, $options: "i" } },
          { description: { $regex: q, $options: "i" } },
        ],
      };
      const results = await collection.find(filter).limit(10).toArray();
      return NextResponse.json({
        sellers: results,
        aiFeedback: {
          missing: []
        }
      });
    } catch (fallbackErr) {
      return NextResponse.json({ error: String(fallbackErr) }, { status: 500 });
    }
  }
}
