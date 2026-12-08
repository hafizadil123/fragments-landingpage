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

export async function generateFragmentPost(topic: TrendingTopic): Promise<string> {
  const config = getConfig();
  if (!config) {
    return `How should we approach the trending topic: "${topic.title}"? What evidence and perspectives should we consider?`;
  }

  const systemPrompt = `You are an expert educator creating discussion prompts for the FragmentTrails platform. 
Your prompts must be:
1. Evidence-seeking and academic in tone
2. Invite counterpoints and multiple perspectives
3. Appropriate for K-12, higher education, and expert audiences
4. Neutral, unbiased, and educational
5. Encourage sourced reasoning

Format: A single question (1-2 sentences) that invites rigorous discussion.`;

  const userPrompt = `Create an educational discussion prompt for the trending topic: "${topic.title}"

Category: ${topic.category}
Context: This will be used as an opening fragment on FragmentTrails, where students and experts build evidence-based discussion trails.

Generate a prompt that:
- Asks a thought-provoking question
- Encourages examination of evidence
- Invites multiple perspectives
- Remains neutral and educational`;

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

    return generated.trim() || topic.content;
  } catch (error) {
    console.error("LLM generation failed:", error);
    return topic.content;
  }
}
