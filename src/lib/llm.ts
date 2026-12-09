import { TrendingTopic } from "./trending";

export type LLMProvider = "openai" | "anthropic" | "google";

type LLMConfig = {
  provider: LLMProvider;
  apiKey: string;
  model?: string;
};

function getConfig(): LLMConfig | null {
  const provider = (process.env.LLM_PROVIDER || "openai") as LLMProvider;
  
  let apiKey = "";
  switch (provider) {
    case "openai":
      apiKey = process.env.OPENAI_API_KEY || "";
      break;
    case "anthropic":
      apiKey = process.env.ANTHROPIC_API_KEY || "";
      break;
    case "google":
      apiKey = process.env.GOOGLE_AI_API_KEY || "";
      break;
  }

  if (!apiKey) {
    console.warn(`No API key found for LLM provider: ${provider}`);
    return null;
  }

  return {
    provider,
    apiKey,
    model: process.env.LLM_MODEL,
  };
}

async function callOpenAI(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model || "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 500,
    }),
  });

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0]?.message?.content || "";
}

async function callAnthropic(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: model || "claude-3-5-sonnet-20241022",
      max_tokens: 500,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
      temperature: 0.7,
    }),
  });

  if (!response.ok) {
    throw new Error(`Anthropic API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.content[0]?.text || "";
}

async function callGoogle(
  apiKey: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const modelName = model || "gemini-1.5-flash";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: `${systemPrompt}\n\n${userPrompt}` },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
        },
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Google AI API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.candidates[0]?.content?.parts[0]?.text || "";
}

const FALLBACK_TEMPLATES = [
  (title: string) => 
    `What evidence should we examine when discussing ${title.toLowerCase()}? What sources and perspectives are most relevant?`,
  (title: string) => 
    `How might different stakeholders view ${title.toLowerCase()}? What counterarguments should we consider?`,
  (title: string) => 
    `What are the underlying causes and potential consequences of ${title.toLowerCase()}? What evidence supports these connections?`,
  (title: string) => 
    `In examining ${title.toLowerCase()}, what questions should we ask first? What data or research would help us understand it better?`,
  (title: string, category: string) => 
    `How does ${title.toLowerCase()} connect to broader ${category.toLowerCase()} trends? What historical or comparative evidence is relevant?`,
  (title: string) => 
    `What assumptions do we bring when discussing ${title.toLowerCase()}? What evidence would challenge or support these assumptions?`,
  (title: string) => 
    `Beyond the headlines about ${title.toLowerCase()}, what deeper questions merit rigorous discussion? What expertise should we seek?`,
];

function getFallbackPrompt(topic: TrendingTopic): string {
  const templateIndex = Math.abs(topic.title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % FALLBACK_TEMPLATES.length;
  const template = FALLBACK_TEMPLATES[templateIndex];
  return template(topic.title, topic.category);
}

export async function generateFragmentPost(topic: TrendingTopic): Promise<string> {
  const config = getConfig();
  if (!config) {
    return getFallbackPrompt(topic);
  }

  const systemPrompt = `You are an expert educator creating discussion prompts for the FragmentTrails platform. 
Your prompts must be:
1. Evidence-seeking and academic in tone
2. Invite counterpoints and multiple perspectives
3. Appropriate for K-12, higher education, and expert audiences
4. Neutral, unbiased, and educational
5. Encourage sourced reasoning
6. Topic-specific and unique (never generic)

Format: A single question (1-2 sentences) that invites rigorous discussion specific to this topic.`;

  const userPrompt = `Create a unique, topic-specific educational discussion prompt for: "${topic.title}"

Category: ${topic.category}
Context: This will be used as an opening fragment on FragmentTrails, where students and experts build evidence-based discussion trails.

Generate a prompt that:
- Asks a thought-provoking question SPECIFIC to this exact topic (not a generic template)
- Encourages examination of evidence
- Invites multiple perspectives and counterarguments
- Remains neutral and educational
- Uses the topic's specific details, not just the title

Example for "quantum computing breakthrough": "How might recent advances in quantum error correction reshape our approach to cryptography, and what evidence do we need to assess both the opportunities and risks?"

Your prompt for "${topic.title}":`;

  try {
    let generated = "";
    switch (config.provider) {
      case "openai":
        generated = await callOpenAI(
          config.apiKey,
          config.model || "gpt-4o-mini",
          systemPrompt,
          userPrompt
        );
        break;
      case "anthropic":
        generated = await callAnthropic(
          config.apiKey,
          config.model || "claude-3-5-sonnet-20241022",
          systemPrompt,
          userPrompt
        );
        break;
      case "google":
        generated = await callGoogle(
          config.apiKey,
          config.model || "gemini-1.5-flash",
          systemPrompt,
          userPrompt
        );
        break;
    }

    const result = generated.trim();
    return result && result.length > 20 ? result : getFallbackPrompt(topic);
  } catch (error) {
    console.error("LLM generation failed:", error);
    return getFallbackPrompt(topic);
  }
}

export async function classifyTopicRelevance(topic: TrendingTopic): Promise<"educational" | "entertainment" | "neutral"> {
  const config = getConfig();
  if (!config) {
    return keywordRelevanceClassification(topic);
  }

  const systemPrompt = `You are an educational content classifier. Classify topics as:
- "educational": Science, technology, policy, economics, health, environment, culture, history, academia
- "entertainment": Celebrity gossip, sports scores, entertainment news, pop culture drama
- "neutral": General news that could be educational with proper framing

Respond with ONLY one word: educational, entertainment, or neutral`;

  const userPrompt = `Classify this trending topic:
Title: "${topic.title}"
Category: ${topic.category}

Classification:`;

  try {
    let generated = "";
    switch (config.provider) {
      case "openai":
        generated = await callOpenAI(
          config.apiKey,
          config.model || "gpt-4o-mini",
          systemPrompt,
          userPrompt
        );
        break;
      case "anthropic":
        generated = await callAnthropic(
          config.apiKey,
          config.model || "claude-3-5-sonnet-20241022",
          systemPrompt,
          userPrompt
        );
        break;
      case "google":
        generated = await callGoogle(
          config.apiKey,
          config.model || "gemini-1.5-flash",
          systemPrompt,
          userPrompt
        );
        break;
    }

    const classification = generated.trim().toLowerCase();
    if (classification.includes("educational")) return "educational";
    if (classification.includes("entertainment")) return "entertainment";
    return "neutral";
  } catch (error) {
    console.error("LLM classification failed, using keyword fallback:", error);
    return keywordRelevanceClassification(topic);
  }
}

function keywordRelevanceClassification(topic: TrendingTopic): "educational" | "entertainment" | "neutral" {
  const title = topic.title.toLowerCase();
  
  const entertainmentKeywords = [
    "celebrity", "actor", "actress", "singer", "musician", "rapper",
    "movie", "film", "album", "concert", "tour", "grammy", "oscar",
    "nfl", "nba", "mlb", "nhl", "fifa", "super bowl", "world cup",
    "playoff", "championship", "final", "match", "game", "player",
    "kardashian", "jenner", "bieber", "swift", "beyonce",
    "reality show", "tv show", "series", "netflix", "streaming",
    "gossip", "dating", "breakup", "wedding", "divorce",
  ];
  
  const educationalKeywords = [
    "science", "research", "study", "discovery", "breakthrough",
    "technology", "innovation", "ai", "quantum", "computing",
    "climate", "environment", "sustainability", "renewable",
    "policy", "legislation", "regulation", "law", "court",
    "economy", "economic", "market", "inflation", "gdp",
    "health", "medical", "disease", "vaccine", "treatment",
    "education", "university", "academic", "school",
    "history", "historical", "archaeology", "museum",
    "culture", "cultural", "society", "social",
    "space", "nasa", "astronomy", "physics", "chemistry",
  ];
  
  const entertainmentCount = entertainmentKeywords.filter(kw => title.includes(kw)).length;
  const educationalCount = educationalKeywords.filter(kw => title.includes(kw)).length;
  
  if (educationalCount > entertainmentCount) return "educational";
  if (entertainmentCount > educationalCount) return "entertainment";
  return "neutral";
}
